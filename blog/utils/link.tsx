/**
 * Polymorphic Link Component
 *
 * Framework-agnostic link wrapper that accepts any component type.
 * Defaults to anchor tag if no component provided.
 */

import React from 'react'

export interface LinkProps {
  href: string
  className?: string
  children?: React.ReactNode
  [key: string]: unknown
}

/**
 * Polymorphic link component that can render as any element type.
 * Defaults to anchor tag for maximum compatibility.
 *
 * @example
 * ```tsx
 * // Default anchor tag
 * <Link href="/blog">Blog</Link>
 *
 * // Next.js Link
 * <Link as={NextLink} href="/blog">Blog</Link>
 *
 * // React Router Link
 * <Link as={RouterLink} to="/blog">Blog</Link>
 * ```
 */
export const Link = <TAs extends React.ElementType = 'a'>({
  as,
  href,
  children,
  ...rest
}: {
  as?: TAs
} & LinkProps &
  React.ComponentProps<TAs>): React.ReactElement => {
  const Component = (as || 'a') as React.ElementType

  // For anchor tags, use href. For other components, pass href as prop
  const props = Component === 'a' ? { href, ...rest } : { href, ...rest }

  return <Component {...props}>{children}</Component>
}
