import React from 'react'
import { formatDate } from '../../../utils/blog-utils'
import { getGradientFromSeed, getTieDyeSwirlFromSeed } from '../../../utils/gradients'
import type { BlogPageType } from '../types'
import { Link } from '../utils/link'
import { BlogIcon } from './blog-icons'

interface ReadMoreSectionProps {
  pages: Array<BlogPageType>
  currentSlug: string[]
  currentTags?: string[]
}

export function ReadMoreSection({ pages, currentSlug, currentTags = [] }: ReadMoreSectionProps) {
  const currentUrl = `/blog/${currentSlug.join('/')}`

  const otherPosts = pages
    .filter((page) => page.url !== currentUrl)
    .map((page) => {
      const tagOverlap = currentTags.filter((tag) => page.data.tags?.includes(tag)).length

      return {
        ...page,
        relevanceScore: tagOverlap,
        date: new Date(page.data.date),
      }
    })
    .sort((a, b) => {
      if (a.relevanceScore !== b.relevanceScore) {
        return b.relevanceScore - a.relevanceScore
      }
      return b.date.getTime() - a.date.getTime()
    })
    .slice(0, 3)

  if (otherPosts.length === 0) {
    return null
  }

  return (
    <section className="border-t border-border p-0">
      <div className="max-w-7xl mx-auto p-6 lg:p-10">
        <h2 className="text-2xl font-medium mb-8">Read more</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {otherPosts.map((post) => {
            const formattedDate = formatDate(post.date)
            // Extract slug from URL (e.g., "/blog/my-post" -> "my-post")
            const slug = post.url.split('/').pop() || post.url
            const gradient = getGradientFromSeed(slug)
            const swirlPattern = getTieDyeSwirlFromSeed(slug)

            return (
              <Link key={post.url} href={post.url} className="group flex flex-col gap-4 cursor-pointer">
                {/* ALWAYS show gradient - no images */}
                <div className="shrink-0">
                  <style
                    // biome-ignore lint/security/noDangerouslySetInnerHtml: we need to set the html dynamically
                    dangerouslySetInnerHTML={{
                      __html: `.swirl-${slug.replace(/[^a-z0-9]/g, '-')}::after { background-image: ${swirlPattern}; }`,
                    }}
                  />
                  <div
                    className={`grainy-gradient swirl-${slug.replace(/[^a-z0-9]/g, '-')} relative w-full h-32 rounded-lg flex items-center justify-center overflow-hidden`}
                    style={{ background: `${gradient}, white` }}
                  >
                    <div className="liquid-glass scale-50">
                      <BlogIcon
                        title={post.data.title}
                        description={post.data.description}
                        tags={post.data.tags}
                        slug={slug}
                        className="w-12 h-12 text-gray-800"
                        strokeWidth={2}
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="text-lg group-hover:underline underline-offset-4 font-semibold text-card-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {post.data.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3">{post.data.description}</p>
                  <time className="block text-xs font-medium text-muted-foreground">{formattedDate}</time>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
