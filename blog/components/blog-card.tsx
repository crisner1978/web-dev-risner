import React from 'react'
import { getGradientFromSeed, getTieDyeSwirlFromSeed } from '../../../utils/gradients'
import { Link } from '../utils/link'
import { BlogIcon } from './blog-icons'

interface BlogCardProps {
  url: string
  title: string
  description: string
  date: string
  slug: string // Required for gradient generation
  tags?: string[]
}

export function BlogCard({ url, title, description, date, slug, tags }: BlogCardProps) {
  // Generate unique gradient and swirl pattern based on slug
  const gradient = getGradientFromSeed(slug)
  const swirlPattern = getTieDyeSwirlFromSeed(slug)

  return (
    <Link href={url} className="group block relative">
      <div className="flex flex-col h-full">
        {/* ALWAYS show gradient - no images */}

        <style
          // biome-ignore lint/security/noDangerouslySetInnerHtml: we need to set the style dynamically
          dangerouslySetInnerHTML={{
            __html: `.swirl-${slug.replace(/[^a-z0-9]/g, '-')}::after { background-image: ${swirlPattern}; }`,
          }}
        />
        <div
          className={`grainy-gradient swirl-${slug.replace(/[^a-z0-9]/g, '-')} w-full aspect-square flex items-center justify-center rounded-lg`}
          style={{ background: `${gradient}, white` }}
        >
          <div className="liquid-glass">
            <BlogIcon title={title} description={description} tags={tags} slug={slug} className="w-10 h-10 text-gray-800" strokeWidth={2} />
          </div>
        </div>

        <div className="py-6 px-2 flex flex-col gap-2 flex-1">
          <h3 className="text-xl font-semibold text-card-foreground group-hover:underline underline-offset-4">{title}</h3>
          <p className="text-card-foreground/80 text-base line-clamp-2">{description}</p>
          <time className="block text-sm font-mono font-medium text-muted-foreground mt-auto">{date}</time>
        </div>
      </div>
    </Link>
  )
}
