/**
 * Utility types for working with unions
 * @packageDocumentation
 */

import type { Prettify } from './basic'

/**
 * Converts an object of object types into a discriminated union
 *
 * @template T - The object containing the union variants
 * @template TDiscriminator - The key to use as the discriminator
 *
 * @example
 * ```typescript
 * type ApiResponse<T> = ToDiscoUnion<
 *   {
 *     success: { data: T }
 *     error: { code: number; message: string }
 *   },
 *   'status'
 * >
 *
 * // Equivalent to:
 * // type ApiResponse<T> =
 * //   | { status: 'success'; data: T }
 * //   | { status: 'error'; code: number; message: string }
 * ```
 */
export type ToDiscoUnion<
  T extends Record<string, object>, // The object to convert
  TDiscriminator extends PropertyKey, // The key to use as the discriminator
> = {
  [K in keyof T]: Prettify<
    {
      [P in TDiscriminator]: K
    } & T[K]
  >
}[keyof T]
