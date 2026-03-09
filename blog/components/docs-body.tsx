import type React from 'react'
import { cn } from '../../../utils/cn'

export const DocsBody = ({ className, children, ...props }: React.ComponentProps<'div'>) => (
  <div className={cn('prose flex-1', className)} {...props}>
    {children}
  </div>
)
