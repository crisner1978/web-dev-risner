import type { ReactNode } from 'react'
import React from 'react'
import { cn } from '../../../utils/cn'

interface BlogGridProps<T> {
  blogs: T[]
  className?: string
  renderBlogCard: (blog: T) => ReactNode
}

export function BlogGrid<T>({ blogs, className, renderBlogCard }: BlogGridProps<T>) {
  return (
    <div className={cn('max-w-7xl mx-auto w-full p-6 lg:px-0 pb-16 sm:pb-20', className)}>
      <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 relative overflow-hidden gap-6')}>{blogs.map((blog) => renderBlogCard(blog))}</div>
    </div>
  )
}
