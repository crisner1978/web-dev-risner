export interface CacheOptions {
  ttl?: number
  maxSize?: number
  cleanupRatio?: number
}

export interface CacheEntry<T> {
  value: T
  timestamp: number
}

export interface Cache<T> {
  get: (key: string) => T | null
  set: (key: string, value: T) => void
  delete: (key: string) => void
  cleanup: () => void
  clear: () => void
  size: () => number
}

export const createCache = <T>(options: CacheOptions = {}): Cache<T> => {
  const {
    ttl = 1000 * 60 * 5, // Default 5 minutes
    maxSize = 100, // Default 100 items
    cleanupRatio = 0.2 // Default 20% of the cache is cleaned up
  } = options

  if (maxSize <= 0 || cleanupRatio <= 0 || cleanupRatio >= 1) {
    throw new Error('Invalid cache configuration: maxSize and cleanupRatio must be positive.')
  }

  const cache = new Map<string, CacheEntry<T>>()
  const isExpired = (timestamp: number) => Date.now() - timestamp > ttl

  return {
    get: (key) => {
      const entry = cache.get(key)
      if (!entry || isExpired(entry.timestamp)) {
        cache.delete(key)
        return null
      }
      return entry.value
    },
    set: (key, value) => {
      for (const [key, entry] of cache.entries()) {
        if (isExpired(entry.timestamp)) {
          cache.delete(key)
        }
      }

      // If the cache is still too large, clean up further
      if (cache.size >= maxSize) {
        const entries = Array.from(cache.entries())
        entries.sort(([, a], [, b]) => a.timestamp - b.timestamp)

        const deleteCount = Math.ceil(cache.size * cleanupRatio)
        entries.slice(0, deleteCount).forEach(([key]) => cache.delete(key))
      }
      cache.set(key, { value, timestamp: Date.now() })
    },
    delete: (key) => {
      cache.delete(key)
    },
    cleanup: () => {
      for (const [key, entry] of cache.entries()) {
        if (isExpired(entry.timestamp)) {
          cache.delete(key)
        }
      }
    },
    clear: () => cache.clear(),
    size: () => cache.size
  }
}
