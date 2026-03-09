import { createClient } from '@clickhouse/client-web'
import 'dotenv/config'
import { z } from 'zod'
import { APIError, BaseError, ValidationError } from './errors'

/**
 * Replaces known placeholders in `path` with sample values,
 * then concatenates with the base `url`.
 */
export function buildUrl(url: string, path: string) {
  const placeholderMap: Record<string, string> = {
    ':identifier': '1FMUK7DHXSGA27345',
    ':vin': '137DA8433SE165180'
  }

  let finalPath = path
  for (const [placeholder, exampleValue] of Object.entries(placeholderMap)) {
    if (finalPath.includes(placeholder)) {
      finalPath = finalPath.replace(placeholder, exampleValue)
      // break if you only expect one placeholder per path
      break
    }
  }

  // Return the concatenated URL
  return `${url}${finalPath}`
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function clickhouseClient() {
  return createClient({
    url: process.env.CLICKHOUSE_URL,
    username: process.env.CLICKHOUSE_USERNAME,
    password: process.env.CLICKHOUSE_PASSWORD,
    request_timeout: 3600000
  })
}

/**
 * Handles different types of errors and returns a standardized error response
 */
export function handleCatch(error: unknown) {
  let baseError: BaseError

  // Handle Zod validation errors
  if (error instanceof z.ZodError) {
    baseError = new ValidationError(error.errors.map((err) => `${err.path.join('.')}: ${err.message}`).join(', '))
  } else if (error instanceof BaseError) {
    baseError = error
  } else {
    baseError = new APIError('An unknown error occurred')
  }

  return json(baseError, { status: baseError.status })
}

export function json(body: unknown, { status = 200 } = {}) {
  if (body === undefined) throw new Error('Response body is required.')

  if (body instanceof Response) return body

  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8'
    }
  })
}

export const randomUUID = () => crypto.randomUUID().replace(/-/g, '')

/**
 * Utility to handle async/await errors without try/catch
 * @returns [error, result]
 */

export const tryCatch = async <T>(promise: Promise<T>) => {
  try {
    const result = await promise
    return [result, null] as const
  } catch (error) {
    return [null, error as Error] as const
  }
}

export function vinChecksum(vin: string | undefined) {
  if (vin) vin = vin.trim().toUpperCase()
  if (!vin || vin.length !== 17 || vin[0] === '0') return false

  // prettier-ignore
  const checksumTable: Readonly<Record<string, number>> = {
    A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, I: 1,
    J: 1, K: 2, L: 3, M: 4, N: 5, O: 0, P: 7, Q: 0, R: 9,
          S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9,
  }

  const weights = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2] as const

  const checksum =
    vin
      .split('')
      .map((value, index) => (weights[index] as number) * (checksumTable[value] || parseInt(value, 10)))
      .reduce((a, b) => a + b, 0) % 11

  return checksum.toString(11).replace('a', 'X') === vin[8]
}

export const toResult = async <TData, TError extends new (message?: string) => Error>(
  promise: Promise<TData>,
  errorsToCatch: TError[]
): Promise<[undefined, TData] | [InstanceType<TError>, undefined]> => {
  try {
    const result = await promise
    return [undefined, result] as [undefined, TData]
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error))

    if (errorsToCatch.length === 0 || errorsToCatch.some((ErrorClass) => err instanceof ErrorClass)) {
      return [err as InstanceType<TError>, undefined]
    }
    throw err
  }
}
