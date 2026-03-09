import { SYSTEM_SPECS_REVIEW_PROMPT } from '@/agents/prompts/system-specs-review.prompt'
import { GENERATION_CONFIG } from '@/config/constants'
import { tryCatch } from '@/lib/utils'
 
import { VINSchema } from '@/schemas/vin.schema'
import type { AISDK } from '@/types/ai.types'
import type { LanguageModelV1 } from 'ai'
import YAML from 'yaml'
import { fetchReviewData, fetchSpecsData, fetchVehicleData } from '../base.service'
import { SpecsReviewOutputSchema } from '@/vertical-slice/features/specs-review/schemas'

interface VinAnalysisServiceDeps {
  ai: AISDK
  model: LanguageModelV1
  specsService: typeof fetchSpecsData
  vehicleService: typeof fetchVehicleData
  reviewService: typeof fetchReviewData
}

export function vinAnalysisService(deps: VinAnalysisServiceDeps) {
  const { ai, model, specsService, vehicleService, reviewService } = deps

  return async function analyzeVin(vin: string) {
    // Step 1: Validate VIN
    const validVinResult = VINSchema.safeParse({ vin })
    if (!validVinResult.success) throw validVinResult.error

    const validVin = validVinResult.data.vin

    // Step 2: Fetch data in parallel
    const [fetchResult, fetchError] = await tryCatch(
      Promise.all([
        specsService(validVin),
        vehicleService(validVin).then((vehicle) =>
          reviewService({
            make: vehicle.make,
            model: vehicle.model,
            year: vehicle.vehicle?.year,
            style: vehicle.style
          })
        )
      ])
    )
    if (fetchError) throw fetchError

    const [specsData, reviewData] = fetchResult

    // Step 3: Generate analysis using AI
    const [aiResult, aiError] = await tryCatch(
      ai.generateObject({
        model,
        seed: GENERATION_CONFIG.SEED,
        system: SYSTEM_SPECS_REVIEW_PROMPT,
        temperature: GENERATION_CONFIG.TEMPERATURE,
        messages: [
          {
            role: 'user',
            content: `Here is the vehicle data you must analyze:

**SPECS DATA**:
${YAML.stringify(specsData)}

**REVIEW DATA**:
${YAML.stringify(reviewData)}

Please produce a valid JSON object following the system instructions. 
Remember: no extra commentary or HTML.`
          }
        ],
        schema: SpecsReviewOutputSchema
      })
    )
    if (aiError) throw aiError

    return {
      vin: validVin,
      analysis: aiResult.object
    }
  }
}
