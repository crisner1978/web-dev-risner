import { createCache } from '@/lib/cache'
import type { LanguageModelV1, LanguageModelV1Middleware } from 'ai'

// Cache configuration
const aiCache = createCache<Awaited<ReturnType<LanguageModelV1['doGenerate']>>>({
  ttl: 15 * 60 * 1000, // 15 minutes - reduced from 1 hour since vehicle data may change more frequently
  maxSize: 500, // Reduced from 1000 to be more conservative with memory for vehicle-specific responses
  cleanupRatio: 0.2 // Clean up 20% when full
})

export const aiCacheMiddleware: LanguageModelV1Middleware = {
  wrapGenerate: async ({ doGenerate, params }) => {
    const cacheKey = JSON.stringify(params)

    // Check cache first
    const cachedResult = aiCache.get(cacheKey)
    if (cachedResult) return cachedResult

    // Get fresh result
    const result = await doGenerate()

    // Cache the result
    aiCache.set(cacheKey, result)

    // Run cleanup periodically
    if (Math.random() < 0.1) {
      // 10% chance to run cleanup
      aiCache.cleanup()
    }

    return result
  }
}
