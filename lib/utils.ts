import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/* ===== String utilities ===== */

/**
 * Converts a camelCase string to a human readable format
 *
 * @example
 * camelToHumanCase('helloWorld') // 'Hello world'
 */
export function camelToHumanCase(str: string): string {
  if (!str) return ''
  const result = str.replace(/([A-Z])/g, ' $1')
  return capitalizeFirstLetter(result.toLowerCase())
}

/**
 * Capitalizes the first letter of a string
 */
export function capitalizeFirstLetter(str: string): string {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function snakeToHumanCase(str: string): string {
  if (!str) {
    return ''
  }
  return str
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

/**
 * Converts a string to title case
 *
 * @example
 * titleCase('hello-world') // 'Hello World'
 * titleCase('hello_world') // 'Hello World'
 * titleCase('hello world') // 'Hello World'
 */
export function titleCase(str: string): string {
  if (!str) return ''
  return str
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? ' ' + c.toUpperCase() : ' '))
    .replace(/^(.)/, (match) => match.toUpperCase())
    .trim()
}

/* ===== Formatter utilities ===== */

/**
 * Formats a record of key-value pairs into a string
 *
 * @example
 * formatKeyValuePairs({ name: 'John', age: 30 }) // '*name:* John\n*age:* 30'
 */
export function formatKeyValuePairs(details: Record<string, unknown>): string {
  return objectEntries(details)
    .filter(([_, value]) => value !== undefined)
    .map(([key, value]) => `*${key}:* ${formatValue(value)}`)
    .join('\n')
}

/**
 * Formats a value into a string
 *
 * @example
 * formatValue(123) // '123'
 * formatValue('hello') // 'hello'
 */
function formatValue(value: unknown): string {
  if (value === undefined || value === null) return ''
  if (typeof value === 'bigint') return value.toString()
  if (Array.isArray(value)) return value.join('\n')
  if (typeof value === 'object') return JSON.stringify(value, null, 2)
  return String(value)
}

/* ===== Object utilities ===== */

/**
 * Type-safe wrapper for Object.entries
 */
export function objectEntries<TObj extends object>(obj: TObj): [keyof TObj, TObj[keyof TObj]][] {
  return Object.entries(obj) as [keyof TObj, TObj[keyof TObj]][]
}


/**
 * Returns an array of unique objects based on a specified property key
 *
 * @example
 * const data = [{ id: 1, name: 'A' }, { id: 1, name: 'B' }]
 * uniqueArrayByObjectPropertyKey(data, 'id') // [{ id: 1, name: 'A' }]
 */
export function uniqueArrayByObjectPropertyKey<TData extends object, TKey extends keyof TData>(
  data: TData[],
  key: TKey
): TData[] {
  return Array.from(new Map(data.map((item) => [item[key], item])).values())
}
