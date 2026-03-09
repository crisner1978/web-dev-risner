import React from 'react'

interface BlogAuthorProps {
  author?: string
  position?: string
  authorImage?: string
}

export function BlogAuthor({ author, position = 'Product Manager', authorImage }: BlogAuthorProps) {
  const authorName = author || 'Team'

  const imageSrc = authorImage || '/Priya.png'

  return (
    <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
      <img src={imageSrc} alt={`${authorName} - ${position}`} width={48} height={48} className="rounded-full" />
      <div>
        <p className="text-sm font-semibold text-card-foreground">{authorName}</p>
        <p className="text-xs text-muted-foreground">{position}</p>
      </div>
    </div>
  )
}
