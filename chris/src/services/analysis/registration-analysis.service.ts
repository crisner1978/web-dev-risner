import { TITLE_REGISTRATION_REVIEW_PROMPT } from '@/agents/prompts/title-regstration-review'
import { GENERATION_CONFIG } from '@/config/constants'
import { tryCatch } from '@/lib/utils'
import { ApplicationTitleRegistrationSchema } from '@/schemas/application-title-registration.schema'
import type { AISDK } from '@/types/ai.types'
import type { LanguageModelV1 } from 'ai'

interface RegistrationAnalysisServiceDeps {
  ai: AISDK
  model: LanguageModelV1
}

export function registrationAnalysisService(deps: RegistrationAnalysisServiceDeps) {
  const { ai, model } = deps

  return async function analyzeRegistration(files: File[]) {
    if (files.length === 0) throw new Error('Must provide at least one image')

    // Convert files to image messages
    const [imageMessages, imageError] = await tryCatch(
      Promise.all(
        files.map(async (file) => ({
          type: 'image' as const,
          image: await file.arrayBuffer()
        }))
      )
    )
    if (imageError) throw imageError

    const messages = [
      {
        role: 'user' as const,
        content: [
          {
            type: 'text' as const,
            text: `Extract all registration information from these ${files.length} images into a structured format.`
          },
          ...imageMessages
        ]
      }
    ]

    // Generate analysis using AI
    const [aiResult, aiError] = await tryCatch(
      ai.generateObject({
        model,
        messages,
        seed: GENERATION_CONFIG.SEED,
        system: TITLE_REGISTRATION_REVIEW_PROMPT,
        temperature: GENERATION_CONFIG.TEMPERATURE,
        schema: ApplicationTitleRegistrationSchema
      })
    )
    if (aiError) throw aiError

    return {
      result: aiResult.object,
      imageCount: files.length,
      imageTypes: files.map((f) => f.type)
    }
  }
}
