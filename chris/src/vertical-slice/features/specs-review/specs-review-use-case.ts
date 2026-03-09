// src/features/specs-review/specsReviewUseCase.ts
import { SYSTEM_SPECS_REVIEW_PROMPT } from '@/agents/prompts/system-specs-review.prompt'
import { GENERATION_CONFIG } from '@/config/constants'
import { EvaluationParams, EvaluationResult, VersionKey } from '@/vertical-slice/domain/entities'
import { IEvaluationResultRepository } from '@/vertical-slice/domain/i-evaluation-result.repository'
import { o3MiniOpenAiModel } from '@/vertical-slice/infrastructure/models'
import { Prettify } from '@/vertical-slice/types/helper.types'
import { generateObject } from 'ai'
import YAML from 'yaml'
import { getVehicleSpecs } from './get-vehicle-specs' // Implement this to fetch specs by VIN
import { SpecsReviewOutput, SpecsReviewOutputSchema } from './schemas'

/**
 * The use case for processing a specs review.
 * It fetches the vehicle specs, generates a review, and combines both into a structured output.
 */
export class SpecsReviewUseCase {
  constructor(private evaluationResultRepository: IEvaluationResultRepository<SpecsReviewOutput>) {}

  async execute(params: EvaluationParams<string>) {
    const start = performance.now()
    const version: VersionKey = params.systemVersion ?? 'v1'

    // 1. Fetch vehicle specifications for the provided VIN.
    const data = await getVehicleSpecs(params.vin)

    const { object } = await generateObject({
      model: params.modelOverride ?? o3MiniOpenAiModel,
      system: SYSTEM_SPECS_REVIEW_PROMPT,
      seed: GENERATION_CONFIG.SEED,
      temperature: GENERATION_CONFIG.TEMPERATURE,
      messages: [
        {
          role: 'user',
          content: `Here is the vehicle data you must analyze:

**SPECS DATA**:
${YAML.stringify(data)}

Please produce a valid JSON object following the system instructions. 
Remember: no extra commentary or HTML.`
        }
      ],
      schema: SpecsReviewOutputSchema
    })

    const evaluationResult: Prettify<EvaluationResult<typeof object>> = {
      id: crypto.randomUUID(),
      prompt: SYSTEM_SPECS_REVIEW_PROMPT,
      promptVersion: version,
      data: object,
      timestamp: new Date(),
      metrics: { latency: performance.now() - start }
    }

    // await this.evaluationResultRepository.save(evaluationResult)

    return evaluationResult
  }
}
