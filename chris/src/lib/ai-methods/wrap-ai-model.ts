import { experimental_wrapLanguageModel } from 'ai'
import { AILanguageModelV1, AIMiddleware } from '@/types/ai.types'

export function wrapAIModel(model: AILanguageModelV1, middleware: AIMiddleware) {
  return experimental_wrapLanguageModel({ model, middleware })
}
