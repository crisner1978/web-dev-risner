/**
 * Blog Component Types
 *
 * Consolidated type definitions for blog components.
 * These types are shared across Blog and BlogPost components.
 */

import type { MDXProps } from 'mdx/types'
import type React from 'react'

/**
 * Blog post metadata
 */
export interface BlogData {
  /** Post title */
  title: string

  /** Post description/excerpt */
  description: string

  /** Publication date (ISO string) */
  date: string

  /** Tags for categorization */
  tags?: string[]

  /** Whether post is featured */
  featured?: boolean

  /** Estimated reading time */
  readTime?: string

  /** Author name */
  author?: string

  /** Thumbnail image URL */
  thumbnail?: string

  /** Author position (optional) */
  position?: string
}

/**
 * Blog page with MDX body
 */
export interface BlogPageType {
  /** Page URL path */
  url: string

  /** Blog metadata and MDX body */
  data: BlogData & {
    /** MDX component body */
    body: React.FC<MDXProps>
  }

  /** URL slugs */
  slugs: string[]
}

/**
 * Blog list component props
 */
export interface BlogProps {
  /** Site hostname */
  hostname: string

  /** Array of blog pages */
  pages: Array<BlogPageType>

  /** Selected tag filter (defaults to 'All') */
  tag?: string
}

/**
 * Blog post detail component props
 */
export interface BlogPostProps {
  /** Site hostname */
  hostname: string

  /** Current blog page */
  page: BlogPageType

  /** Post slug */
  slug: string

  /** All blog pages (for related posts) */
  pages: Array<BlogPageType>
}
