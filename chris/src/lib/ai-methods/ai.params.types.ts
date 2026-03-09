import { Cache } from '@/lib/cache'
import { AIGenerateObjectResult, AIModelId, Messages } from '@/types/ai.types'
import { Schema } from 'zod'

export interface GenerateAIObjectParams<T> {
  model: AIModelId
  messages: Messages
  schema: Schema<T>
  cache?: Cache<AIGenerateObjectResult<T>['object']>
  seed?: number
  system?: string
  temperature?: number
}
