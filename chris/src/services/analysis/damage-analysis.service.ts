import { SYSTEM_DAMAGE_ANALYSIS_PROMPT } from '@/agents/prompts/system-damage-analysis.prompt'
import { GENERATION_CONFIG } from '@/config/constants'
import { AIGenerationError } from '@/lib/errors'
import { tryCatch } from '@/lib/utils'
import { DamageAnalysisSchema } from '@/schemas/damage-analysis.schema'
import { ImageResponseSchema } from '@/schemas/image-response.schema'
import type { AISDK } from '@/types/ai.types'
import type { CoreMessage, LanguageModelV1 } from 'ai'
import type { ProcessedReport, VehicleImage } from '../disclosure-reports.service'

interface DamageAnalysisServiceDeps {
  ai: AISDK
  model: LanguageModelV1
}

interface AnalyzeImage extends DamageAnalysisServiceDeps {
  image: VehicleImage
}

export function damageAnalysisService(deps: DamageAnalysisServiceDeps) {
  const { ai, model } = deps

  return async function analyzeDamageReport(report: ProcessedReport) {
    const [results, resultsError] = await tryCatch(
      Promise.all(
        report.images
          .filter((img) => img.type === 'img')
          .map((image) =>
            analyzeImage({ image, ai, model }).catch((error) => {
              console.error('Error analyzing image:', error, { image: image.title })
              return null
            })
          )
      )
    )

    if (resultsError) throw resultsError

    return {
      vin: report.vin,
      disclosureId: report.disclosureId,
      mediaAssets: report.mediaAssets,
      results: results.filter(Boolean),
      grade: report.grade
    }
  }
}

async function analyzeImage({ image, ai, model }: AnalyzeImage) {
  const systemPrompt = SYSTEM_DAMAGE_ANALYSIS_PROMPT.replace('{location}', image.title || 'Unknown')
    .replace('{category}', image.category.join(', '))
    .replace(
      '{existingDamage}',
      image.damage
        ? JSON.stringify(
            {
              type: image.damage.type,
              severity: image.damage.severity,
              value: image.damage.value
            },
            null,
            2
          )
        : 'None reported'
    )

  const messages: CoreMessage[] = [
    { role: 'system', content: systemPrompt },
    {
      role: 'user',
      content: [
        { type: 'text', text: 'Please analyze this single image for any vehicle damage or wear.' },
        { type: 'image', image: new URL(image.fullUrl) }
      ]
    }
  ]

  const [aiResult, aiError] = await tryCatch(
    ai.generateObject({
      model,
      messages,
      temperature: GENERATION_CONFIG.TEMPERATURE,
      seed: GENERATION_CONFIG.SEED,
      schema: DamageAnalysisSchema
    })
  )

  if (aiError) throw new AIGenerationError(aiError.message)

  const imageResponse = ImageResponseSchema.parse({
    title: image.title,
    category: image.category,
    description: image.description,
    location: image.location,
    fullUrl: image.fullUrl
  })

  return {
    image: imageResponse,
    reportedDamage: image.damage || null,
    analysis: aiResult.object
  }
}
