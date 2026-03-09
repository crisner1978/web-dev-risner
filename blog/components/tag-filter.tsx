// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react' // Required for Storybook JSX transformation

/**
 * TagFilter Component
 *
 * Framework-agnostic tag filter that accepts navigation handler.
 * For Next.js, pass useRouter and usePathname hooks.
 */

interface TagFilterProps {
  tags: string[]
  selectedTag: string
  tagCounts?: Record<string, number>
  onTagChange?: (tag: string) => void
}

export function TagFilter({ tags, selectedTag, tagCounts, onTagChange }: TagFilterProps) {
  const handleTagClick = (tag: string) => {
    if (onTagChange) {
      onTagChange(tag)
    } else {
      // Fallback: update URL hash or query param via window.location
      const url = new URL(window.location.href)
      if (tag === 'All') {
        url.searchParams.delete('tag')
      } else {
        url.searchParams.set('tag', tag)
      }
      window.history.pushState({}, '', url.toString())
      // Trigger a custom event for consumers to listen to
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
  }

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {tags.map((tag) => (
        <button
          type="button"
          key={tag}
          onClick={() => handleTagClick(tag)}
          className={`h-8 flex items-center px-1 pl-3 rounded-lg cursor-pointer border text-sm transition-colors ${
            selectedTag === tag ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:bg-muted text-card-foreground'
          }`}
        >
          <span>{tag}</span>
          {tagCounts?.[tag] && (
            <span
              className={`ml-2 text-xs border rounded-md h-6 min-w-6 font-medium flex items-center justify-center isolate ${
                selectedTag === tag ? 'bg-background text-card-foreground hover:bg-background' : 'border-border dark:border-border'
              }`}
            >
              {tagCounts[tag]}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
