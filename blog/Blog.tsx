import './styles/blog-styles.css'

import React from 'react'
import { areBlogPages, formatDate, parseDate } from '../../utils/blog-utils'
import { BlogCard } from './components/blog-card'
import { BlogGrid } from './components/blog-grid'
import { BlogHeader } from './components/blog-header'
import { TagFilter } from './components/tag-filter'
import type { BlogProps } from './types'

export type { BlogProps }

export function Blog({ hostname, pages, tag = 'All' }: BlogProps) {
  // Validate that pages are BlogPages using type guard
  if (!Array.isArray(pages) || !areBlogPages(pages)) {
    throw new Error('Invalid blog pages data')
  }

  // Sort blogs by date with safe date parsing
  const sortedBlogs = pages.sort((a, b) => {
    const dateA = parseDate(a.data.date)?.getTime() || 0
    const dateB = parseDate(b.data.date)?.getTime() || 0
    return dateB - dateA
  })

  const allTags = ['All', ...Array.from(new Set(sortedBlogs.flatMap((blog) => blog.data.tags || []))).sort()].slice(0, 8)

  const filteredBlogs = tag === 'All' ? sortedBlogs : sortedBlogs.filter((blog) => blog.data.tags?.includes(tag))

  const tagCounts = allTags.reduce(
    (acc, tag) => {
      if (tag === 'All') {
        acc[tag] = sortedBlogs.length
      } else {
        acc[tag] = sortedBlogs.filter((blog) => blog.data.tags?.includes(tag)).length
      }
      return acc
    },
    {} as Record<string, number>
  )

  const siteUrl = `https://${hostname.toLowerCase()}`

  // JSON-LD structured data for blog listing
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${hostname} Blog`,
    description: `Latest news and updates from ${hostname}`,
    url: `${siteUrl}/blog`,
    publisher: {
      '@type': 'Organization',
      name: hostname,
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    blogPost: sortedBlogs.map((blog) => {
      const slug = blog.url.split('/').pop() || blog.url
      const date = parseDate(blog.data.date)
      return {
        '@type': 'BlogPosting',
        headline: blog.data.title,
        description: blog.data.description,
        image: blog.data.thumbnail || `${siteUrl}/og-image.png`,
        datePublished: date?.toISOString() || new Date().toISOString(),
        author: {
          '@type': 'Organization',
          name: blog.data.author || `${hostname} Team`,
        },
        url: `${siteUrl}/blog/${slug}`,
      }
    }),
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/** biome-ignore lint/security/noDangerouslySetInnerHtml: setting JSONLD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="flex-1 bg-background relative">
        <BlogHeader title="Blog" description="Latest news and updates from Waitlist.do.">
          {allTags.length > 0 && (
            <div className="max-w-7xl mx-auto w-full">
              <TagFilter tags={allTags} selectedTag={tag} tagCounts={tagCounts} />
            </div>
          )}
        </BlogHeader>

        <React.Suspense fallback={<div className="max-w-7xl mx-auto w-full px-6 py-12">Loading articles...</div>}>
          <BlogGrid
            blogs={filteredBlogs}
            renderBlogCard={(blog) => {
              const date = parseDate(blog.data.date) || new Date()
              const formattedDate = formatDate(date)
              const slug = blog.url.split('/').pop() || blog.url

              return <BlogCard key={blog.url} url={blog.url} title={blog.data.title} description={blog.data.description} date={formattedDate} slug={slug} />
            }}
          />
        </React.Suspense>
      </main>
    </div>
  )
}
