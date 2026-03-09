import { anthropic } from '@ai-sdk/anthropic'
import { fireworks } from '@ai-sdk/fireworks'
import { vertex } from '@ai-sdk/google-vertex'
import { createOpenAI, openai } from '@ai-sdk/openai'
import { createOpenAICompatible } from '@ai-sdk/openai-compatible'
import { cacheModelInFs } from './cache-model-fs'
import { google } from '@ai-sdk/google'

const openaiGateway = createOpenAI({
  baseURL: 'https://gateway.ai.cloudflare.com/v1/b6641681fe423910342b9ffa1364c76d/ai-experiments/openai',
  apiKey: process.env.OPENAI_API_KEY
})

export const smallOpenAiModel = cacheModelInFs(openaiGateway('gpt-4o-mini', { structuredOutputs: true }))
export const largeOpenAiModel = cacheModelInFs(openaiGateway('gpt-4o', { structuredOutputs: true }))

export const o3MiniOpenAiModel = cacheModelInFs(openaiGateway('o3-mini', { structuredOutputs: true }))
export const o3Mini20250131OpenAiModel = cacheModelInFs(
  openaiGateway('o3-mini-2025-01-31', { structuredOutputs: true })
)

export const o1PreviewOpenAiModel = cacheModelInFs(openaiGateway('o1-preview', { structuredOutputs: true }))
export const o1Preview20240912OpenAiModel = cacheModelInFs(
  openaiGateway('o1-preview-2024-09-12', { structuredOutputs: true })
)

export const flagshipAnthropicModel = cacheModelInFs(anthropic('claude-3-5-sonnet-latest'))
export const smallAnthropicModel = cacheModelInFs(anthropic('claude-3-5-haiku-latest'))

export const llamaV3FireworksModel = cacheModelInFs(fireworks('accounts/fireworks/models/llama-v3p1-405b-instruct'))
export const deepSeekV3FireworksModel = cacheModelInFs(fireworks('accounts/fireworks/models/deepseek-v3'))
export const deepSeekR1FireworksModel = cacheModelInFs(fireworks('accounts/fireworks/models/deepseek-r1'))

const geminiLargeModel = google('gemini-1.5-pro', { structuredOutputs: true })
const geminiFlash2Model = google('gemini-2.0-flash-exp', { structuredOutputs: true })

export const vertexModel = cacheModelInFs(vertex('gemini-1.5-pro', { structuredOutputs: true }))

/**
 * 1. We use `@ai-sdk/openai-compatible` to create a model
 * that is compatible with OpenAI's API.
 *
 * {@link https://lmstudio.ai/ LM Studio} is an app that can
 * run on Windows, Mac, and Linux. It serves an API which is
 * compatible with OpenAI's API - so we can use it here.
 */
export const lmstudio = createOpenAICompatible({
  name: 'lmstudio',
  baseURL: `http://localhost:1234/v1`
})

export const pdfModel = cacheModelInFs(anthropic('claude-3-5-sonnet-latest'))
export const smallToolCallingModel = smallAnthropicModel

/**
 * 1. We use `@ai-sdk/openai-compatible` to create a model
 * that is compatible with OpenAI's API.
 *
 * {@link https://api-docs.deepseek.com/ DeepSeek} is an app that can
 * run on Windows, Mac, and Linux. It serves an API which is
 * compatible with OpenAI's API - so we can use it here.
 */
// export const deepseek = createOpenAICompatible({
//   name: 'deepseek',
//   baseURL: `https://api.deepseek.com`,
//   apiKey: process.env.DEEPSEEK_API_KEY
// })

// export const deepseekModel = cacheModelInFs(deepseek.languageModel('deepseek-v3'))

/**
 * 2. This localModel is just another model, so can be passed
 * to `generateText`, `streamText`, etc.
 */
export const localModel = cacheModelInFs(
  // Passing an empty string will use the model
  // you currently have loaded
  lmstudio('')
)

export const smallModel = process.env.USE_LOCAL_MODEL ? localModel : smallAnthropicModel

export const smallEmbeddingModel = process.env.USE_LOCAL_MODEL
  ? lmstudio.textEmbeddingModel('')
  : openai.embedding('text-embedding-3-small')
