import { openai } from '@ai-sdk/openai'
import { createModule } from '@evyweb/ioctopus'
import * as ai from 'ai'
import { AI_MODEL_CONFIG } from '../../config/ai-models'
import { wrapAIModel } from '../../lib/ai-methods/wrap-ai-model'
import { aiCacheMiddleware } from '../../middleware/ai-cache.middleware'
import { DI_SYMBOLS } from '../di-symbols'

// Create and configure core module
export const coreModule = createModule()

// Bind core AI dependencies
coreModule.bind(DI_SYMBOLS.AI_SDK).toValue(ai)
coreModule.bind(DI_SYMBOLS.AI_CACHE_MIDDLEWARE).toValue(aiCacheMiddleware)

// Bind AI models
coreModule.bind(DI_SYMBOLS.VIN_MODEL).toFactory(() => {
  const model = openai(AI_MODEL_CONFIG.VIN_ANALYSIS.id, { structuredOutputs: true })
  return wrapAIModel(model, aiCacheMiddleware)
})

coreModule.bind(DI_SYMBOLS.IMAGE_MODEL).toFactory(() => {
  const model = openai(AI_MODEL_CONFIG.IMAGE_ANALYSIS.id, { structuredOutputs: true })
  return wrapAIModel(model, aiCacheMiddleware)
})
