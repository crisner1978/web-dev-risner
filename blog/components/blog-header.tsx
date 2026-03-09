import type { ReactNode } from 'react'
import React from 'react'
import { cn } from '../../../utils/cn'

interface BlogHeaderProps {
  title: string
  description?: string
  children?: ReactNode
  className?: string
}

export function BlogHeader({ title, description, children, className }: BlogHeaderProps) {
  return (
    <div className={cn('pt-32 pb-12 px-6 flex flex-col gap-6 relative z-10', className)}>
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-2 text-center items-center">
          <h1 className="hero hero-1 text-card-foreground text-balance">{title}</h1>
          {description && <p className="text-muted-foreground text-sm md:text-base lg:text-lg">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  )
}
