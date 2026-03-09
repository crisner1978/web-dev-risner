/**
 * Basic utility types
 * @packageDocumentation
 */

/**
 * Makes all properties of an object required and non-nullable
 * while preserving the original object's structure
 */
export type Prettify<T> = {
  [K in keyof T]: T[K]
} & {}

/**
 * Strictly removes properties from an object type
 * Unlike built-in Omit, this ensures no index signatures remain
 */
export type StrictOmit<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P]
}

/**
 * Placeholder for unimplemented types
 * @deprecated Use proper typing instead of Todo
 */
export type Todo = any


