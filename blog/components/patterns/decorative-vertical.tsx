// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react' // Required for Storybook JSX transformation
import { cn } from '../../utils/cn'
import { StripedPattern } from '../magicui/striped-pattern'

type DecorativeVerticalProps = {
  pattern?: 'stripes-left' | 'stripes-right' | 'dashed' | 'dashed-right'
  width?: string
  height?: string
  className?: string
  side?: 'left' | 'right'
  align?: 'start' | 'middle' | 'end'
  stretch?: boolean
}

export function DecorativeVertical({
  pattern = 'stripes-left',
  width = 'w-16',
  height = 'h-96',
  className,
  side = 'left',
  align = 'start',
  stretch = false,
}: DecorativeVerticalProps) {
  const isDashed = pattern === 'dashed' || pattern === 'dashed-right'
  const direction = pattern === 'stripes-right' || pattern === 'dashed-right' ? 'right' : 'left'
  const sideClass = side === 'right' ? '-right-16' : '-left-16'
  const alignClasses = {
    start: 'top-0',
    middle: 'top-1/2 -translate-y-1/2',
    end: 'bottom-0',
  }

  return (
    <div
      className={cn(
        'absolute overflow-hidden text-border',
        width,
        stretch ? 'inset-y-0 h-full' : height,
        sideClass,
        stretch ? '' : alignClasses[align],
        className
      )}
    >
      <StripedPattern direction={direction} width={10} height={10} className={cn('stroke-[0.5]', isDashed && '[stroke-dasharray:8,4]')} />
    </div>
  )
}
