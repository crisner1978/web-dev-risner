import React from 'react'
import { ArrowLeft } from 'lucide-react'
import { cn } from '../../../utils/cn'
import { Link } from '../utils/link'

interface BlogPostHeaderProps {
  title: string
  description?: string
  date: string
  tags?: string[]
  backHref?: string
  backLabel?: string
  className?: string
}

export function BlogPostHeader({ title, description, date, tags, backHref = '/blog', backLabel = 'Back', className }: BlogPostHeaderProps) {
  return (
    <div className={cn('pt-24 pb-8 border-b border-border relative z-10', className)}>
      <div className="max-w-7xl mx-auto flex flex-col gap-6 px-6">
        <Link href={backHref} className="flex items-center gap-1.5 text-sm hover:text-card-foreground text-muted-foreground">
          <ArrowLeft className="w-4 h-4" />
          {backLabel}
        </Link>

        <h1 className="hero hero-2 text-card-foreground">{title}</h1>

        {description && <p className="text-muted-foreground max-w-4xl md:text-lg md:text-balance">{description}</p>}

        <div className="flex flex-wrap items-center gap-3 gap-y-5 text-sm text-muted-foreground">
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-3 text-muted-foreground">
              {tags.map((tag: string) => (
                <span
                  key={tag}
                  className="h-6 w-fit px-3 text-sm font-medium bg-muted text-muted-foreground rounded-md border flex items-center justify-center"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <time className="font-medium text-muted-foreground">{date}</time>
        </div>
      </div>
    </div>
  )
}
