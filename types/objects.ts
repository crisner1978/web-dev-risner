/**
 * Utility types for working with objects
 * @packageDocumentation
 */

/**
 * Makes all properties in an object optional and nullable
 */
export type DeepPartial<T> =
  T extends object ?
    {
      [P in keyof T]?: DeepPartial<T[P]>
    }
  : T

/**
 * Makes all properties in an object required and non-nullable
 */
export type DeepRequired<T> =
  T extends object ?
    {
      [P in keyof T]-?: DeepRequired<T[P]>
    }
  : T

/**
 * Extracts the keys of an object whose values are of a specific type
 *
 * @example
 * ```typescript
 * type User = { id: number; name: string; isActive: boolean }
 * type StringKeys = KeysOfType<User, string> // 'name'
 * ```
 */
export type KeysOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never
}[keyof T]

/**
 * Pick properties from an object based on their value type
 *
 * @example
 * ```typescript
 * type User = { id: number; name: string; isActive: boolean }
 * type StringProps = PickByType<User, string> // { name: string }
 * ```
 */
export type PickByType<T, U> = {
  [P in KeysOfType<T, U>]: T[P]
}
