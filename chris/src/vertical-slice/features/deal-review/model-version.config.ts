import { VersionKey } from '@/vertical-slice/domain/entities'
import { o3MiniOpenAiModel } from '@/vertical-slice/infrastructure/models'
import { objectEntries } from '@/vertical-slice/infrastructure/utils'
import { LanguageModelV1 } from 'ai'
import * as prompts from './deal-system.prompts'

export const dealSystemPrompts = {
  v1: prompts.dealSystemPrompt,
  v2: prompts.dealSystemPrompt_V2,
  v3: prompts.dealSystemPrompt_V3,
  v4: prompts.dealSystemPrompt_V4
} as const

export interface ModelVersionConfig {
  systemPrompt: string
  defaultModel: LanguageModelV1
}

export const modelVersionConfigs = objectEntries(dealSystemPrompts).reduce((acc, [versionKey, prompt]) => {
  acc[versionKey] = {
    systemPrompt: prompt,
    defaultModel: o3MiniOpenAiModel
  }
  return acc
}, {} as Record<VersionKey, ModelVersionConfig>)
