import { EvaluationParams, EvaluationResult, VersionKey } from '@/vertical-slice/domain/entities'
import { IEvaluationResultRepository } from '@/vertical-slice/domain/i-evaluation-result.repository'
import { Prettify } from '@/vertical-slice/types/helper.types'
import { classifyDeal } from './classify-deal'
import { modelVersionConfigs } from './model-version.config'
import { DealReviewData } from './types'

export class DealReviewUseCase {
  constructor(private evaluationResultRepository: IEvaluationResultRepository<DealReviewData>) {}

  async execute<TInput extends Record<string, any>>(params: Prettify<EvaluationParams<TInput>>) {
    const start = performance.now()
    const version: VersionKey = params.systemVersion ?? 'v1'
    const { defaultModel, systemPrompt } = modelVersionConfigs[version]

    const model = params.modelOverride ?? defaultModel

    const result = await classifyDeal({
      input: params.input,
      model,
      systemPrompt
    })

    const evaluationResult: Prettify<EvaluationResult<typeof result>> = {
      id: crypto.randomUUID(),
      prompt: systemPrompt,
      promptVersion: version,
      data: result,
      timestamp: new Date(),
      metrics: { latency: performance.now() - start }
    }

    // await this.evaluationResultRepository.save(evaluationResult)

    return evaluationResult
  }
}

// prompt version table
// - id
// - name?
// - description?
// - modelId (name of the model)
// - prompt version
// - prompt (MDX)
// - boolean checkbox if mdx or text
// - created at

// possibly query by id or name
// essentially need to store the prompt ID that was used in the evaluation result
