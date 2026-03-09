import './styles/blog-styles.css'
import React from 'react'
import { formatDate, isValidSvgDataUrl, isValidUrl, parseDate } from '../../utils/blog-utils'
import { getGradientFromSeed, getTieDyeSwirlFromSeed } from '../../utils/gradients'
import { DecorativeVertical } from '../patterns/decorative-vertical'
import type { BlogPostProps } from './types'

export type { BlogPostProps }

import { DocsBody } from 'fumadocs-ui/page'
import { BlogAuthor } from './components/blog-author'
import { BlogIcon } from './components/blog-icons'
import { BlogPostHeader } from './components/blog-post-header'
import { DisplayAd } from './components/display-ad'
import { HashScrollHandler } from './components/hash-scroll-handler'
import { ReadMoreSection } from './components/read-more-section'
import { TableOfContents } from './components/table-of-contents'

export function BlogPost({ hostname, page, slug, pages }: BlogPostProps) {
  const MDX = page.data.body
  const date = parseDate(page.data.date)
  if (!date) {
    console.warn(`Invalid date for post ${slug}: ${page.data.date}, using fallback`)
  }
  const fallbackDate = new Date() // Use current date as fallback
  const displayDate = date || fallbackDate

  const formattedDate = formatDate(displayDate)
  const siteUrl = `https://${hostname.toLowerCase()}`

  // Generate unique gradient and swirl pattern based on slug
  const gradient = getGradientFromSeed(slug)
  const swirlPattern = getTieDyeSwirlFromSeed(slug)

  // Validate swirl pattern for security
  if (!isValidSvgDataUrl(swirlPattern)) {
    console.error(`Invalid swirl pattern generated for ${slug}`)
    // Continue without swirl pattern instead of failing
  }

  // Validate thumbnail URL
  const jsonLdImage = page.data.thumbnail && isValidUrl(page.data.thumbnail) ? page.data.thumbnail : `${siteUrl}/blog/${slug}/opengraph-image`

  // JSON-LD structured data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: page.data.title,
    description: page.data.description,
    image: jsonLdImage,
    datePublished: displayDate.toISOString(),
    dateModified: displayDate.toISOString(),
    author: {
      '@type': 'Organization',
      name: page.data.author || `${hostname} Team`,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: hostname,
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blog/${slug}`,
    },
    keywords: page.data.tags?.join(', '),
    articleSection: page.data.tags?.[0] || 'Tutorial',
    inLanguage: 'en-US',
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/** biome-ignore lint/security/noDangerouslySetInnerHtml: setting JSONLD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HashScrollHandler />
      <main className="flex-1 bg-background relative">
        <BlogPostHeader title={page.data.title} description={page.data.description} date={formattedDate} tags={page.data.tags} />

        <div className="flex divide-x divide-border relative max-w-7xl mx-auto px-4 md:px-0 z-10">
          <div className="absolute max-w-7xl mx-auto left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] lg:w-full h-full border-x border-border p-0 pointer-events-none" />

          <main className="w-full pl-0 lg:pl-px p-0 overflow-hidden">
            {/* ALWAYS show gradient - no images */}

            {isValidSvgDataUrl(swirlPattern) && (
              <style
                // biome-ignore lint/security/noDangerouslySetInnerHtml: we need to set the style dynamically
                dangerouslySetInnerHTML={{
                  __html: `.swirl-${slug.replace(/[^a-z0-9]/g, '-')}::after { background-image: ${swirlPattern}; }`,
                }}
              />
            )}
            <div
              className={`grainy-gradient swirl-${slug.replace(/[^a-z0-9]/g, '-')} w-full aspect-2/1 flex items-center justify-center overflow-hidden`}
              style={{ background: `${gradient}, white` }}
            >
              <div className="liquid-glass">
                <BlogIcon
                  title={page.data.title}
                  description={page.data.description}
                  tags={page.data.tags}
                  slug={slug}
                  className="w-12 h-12 text-gray-800"
                  strokeWidth={2}
                />
              </div>
            </div>

            <div className="p-6 lg:p-8 overflow-hidden">
              <div className="prose dark:prose-invert max-w-none prose-headings:scroll-mt-8 prose-headings:font-semibold prose-a:no-underline prose-headings:tracking-tight prose-headings:text-balance prose-p:tracking-tight prose-p:text-balance prose-lg prose-headings:font-hero prose-h1:hero prose-h1:hero-2 prose-h2:text-2xl prose-pre:max-w-full prose-pre:overflow-x-auto">
                <DocsBody>
                  <MDX />
                </DocsBody>
              </div>

              {/* Display ad on mobile - shown at bottom of post */}
              <div className="lg:hidden mt-8">
                <DisplayAd
                  highlight="Limited Access"
                  title="Build Your Waitlist"
                  description="Create beautiful, high-converting waitlist pages in minutes. Join thousands already on the list."
                  ctaText="Get Early Access"
                  ctaHref="/"
                  className="w-full"
                />
              </div>
            </div>
          </main>

          <aside className="hidden lg:block w-[350px] shrink-0 bg-muted/60 dark:bg-muted/20">
            <div className="sticky top-[65px] p-6 lg:p-8 space-y-6">
              <DecorativeVertical align="start" pattern="stripes-left" width="w-full" stretch className="pointer-events-none left-0 top-0 -z-10" />
              <div className="border border-border rounded-lg p-6 bg-background">
                <BlogAuthor author={page.data.author} position={page.data.position || 'Product Manager'} authorImage={page.data.thumbnail} />
                <TableOfContents />
              </div>

              <DisplayAd
                highlight="Limited Access"
                title="Build Your Waitlist"
                description="Create beautiful, high-converting waitlist pages in minutes. Join thousands already on the list."
                ctaText="Get Early Access"
                ctaHref="/"
              />
            </div>
          </aside>
        </div>

        <ReadMoreSection pages={pages} currentSlug={[slug]} currentTags={page.data.tags} />
      </main>
    </div>
  )
}
