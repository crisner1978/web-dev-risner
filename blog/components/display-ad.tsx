import React from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../../utils/cn'
import { Link } from '../utils/link'

interface DisplayAdProps {
  title: string
  description: string
  ctaText: string
  ctaHref: string
  highlight?: string
  className?: string
}

export function DisplayAd({ title, description, ctaText, ctaHref, highlight, className }: DisplayAdProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-lg border border-border bg-card p-6 shadow-sm', className)}>
      {/* Subtle accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-primary/60 via-primary to-primary/60" />

      <div className="flex flex-col gap-4">
        {highlight && <span className="text-xs font-semibold uppercase tracking-wider text-primary">{highlight}</span>}

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-card-foreground leading-tight">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>

        <Link
          href={ctaHref}
          className="group inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-primary-foreground bg-primary hover:bg-primary/90 rounded-lg transition-all duration-200 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] w-full mt-2"
        >
          <span>{ctaText}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  )
}
