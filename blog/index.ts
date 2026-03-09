/**
 * Blog Components
 *
 * Framework-agnostic blog components for rendering blog lists and posts.
 * All components follow semantic patterns and are fully styled with Tailwind CSS.
 */

// Main components

import './styles/blog-styles.css'

export { Blog, type BlogProps } from './Blog'
export { BlogPost, type BlogPostProps } from './BlogPost'
export { BlogAuthor } from './components/blog-author'

// Sub-components (exported for advanced use cases)
export { BlogCard } from './components/blog-card'
export { BlogGrid } from './components/blog-grid'
export { BlogHeader } from './components/blog-header'
export { BlogIcon } from './components/blog-icons'
export { BlogPostHeader } from './components/blog-post-header'
export { DisplayAd } from './components/display-ad'
export { DocsBody } from './components/docs-body'
export { HashScrollHandler } from './components/hash-scroll-handler'
export { ReadMoreSection } from './components/read-more-section'
export { TableOfContents } from './components/table-of-contents'
export { TagFilter } from './components/tag-filter'
// Types
export type { BlogData, BlogPageType } from './types'

// Utilities
export { Link } from './utils/link'
