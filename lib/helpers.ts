/**
 * Utility to delay a promise by a minimum amount of time
 * @param promise - The promise to delay
 * @param ms - The minimum amount of time to delay the promise
 * @returns The promise
 */
export async function minDelay<T>(promise: Promise<T>, ms: number) {
  const delay = new Promise((resolve) => setTimeout(resolve, ms))
  const [p] = await Promise.all([promise, delay])

  return p
}

/**
 * Utility to handle async/await errors without try/catch
 * @returns [result, error]
 */
export const tryCatch = async <T>(
  promise: Promise<T>,
  customErrorMessage?: string
): Promise<[T | null, Error | null]> => {
  try {
    const result = await promise
    return [result, null]
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error))
    if (customErrorMessage) {
      err.message = `${customErrorMessage}: ${err.message}`
    }
    return [null, err]
  }
}
