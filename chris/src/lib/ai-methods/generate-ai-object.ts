import { AIGenerationError } from '@/lib/errors'
import { randomUUID, tryCatch } from '@/lib/utils'
import { aiCacheMiddleware } from '@/middleware/ai-cache.middleware'
import { openai } from '@ai-sdk/openai'
import { generateObject } from 'ai'
import { GenerateAIObjectParams } from './ai.params.types'
import { wrapAIModel } from './wrap-ai-model'

const DEFAULT_SEED = 1
const DEFAULT_TEMPERATURE = 0.1

export const DEFAULT_STYLE_PROMPT = `
# Extract the data **AS IS** from the image.

## Instructions

1. **Do not modify the data**.
2. **Do not correct the data**.
3. **Do not add any additional information**.

**Do not add any additional information**.
`

export async function generateAIObject<T>({
  model,
  messages,
  schema,
  cache,
  seed = DEFAULT_SEED,
  system = DEFAULT_STYLE_PROMPT,
  temperature = DEFAULT_TEMPERATURE
}: GenerateAIObjectParams<T>) {
  const id = randomUUID()

  const [result, aiError] = await tryCatch(
    generateObject<T>({
      model: wrapAIModel(openai(model, { structuredOutputs: true }), aiCacheMiddleware),
      seed,
      temperature,
      system,
      messages,
      schema
    })
  )

  if (aiError) {
    console.error('AI Generation Error:', aiError)
    throw new AIGenerationError('Failed to generate title review')
  }

  if (cache) {
    cache.set(id, { id, status: 'completed', ...result.object })
  }

  return { id, result }
}
