import { createContainer } from '@evyweb/ioctopus'
import { IEvaluationResultRepository } from './domain/i-evaluation-result.repository'
import { DealReviewUseCase } from './features/deal-review/deal-review-use-case'
import { DealReviewData } from './features/deal-review/types'
import { ClickhouseEvaluationResultRepository } from './infrastructure/adapters/clickhouse-evaluation-result.repository'
import { SpecsReviewUseCase } from './features/specs-review/specs-review-use-case'

export const AI_SYMBOLS = {
  IEVALUATION_RESULT_REPOSITORY: Symbol.for('IEvaluationResultRepository'),
  DEAL_REVIEW_USE_CASE: Symbol.for('DealReviewUseCase'),
  SPECS_REVIEW_USE_CASE: Symbol.for('SpecsReviewUseCase')
}

export interface AI_RETURN_TYPES {
  IEVALUATION_RESULT_REPOSITORY: IEvaluationResultRepository<DealReviewData>
  DEAL_REVIEW_USE_CASE: InstanceType<typeof DealReviewUseCase>
  SPECS_REVIEW_USE_CASE: InstanceType<typeof SpecsReviewUseCase>
}

export const AiContainer = createContainer()

try {
  AiContainer.bind(AI_SYMBOLS.IEVALUATION_RESULT_REPOSITORY).toClass(ClickhouseEvaluationResultRepository)
  AiContainer.bind(AI_SYMBOLS.DEAL_REVIEW_USE_CASE).toFactory(() => {
    return new DealReviewUseCase(AiContainer.get(AI_SYMBOLS.IEVALUATION_RESULT_REPOSITORY))
  })
  AiContainer.bind(AI_SYMBOLS.SPECS_REVIEW_USE_CASE).toFactory(() => {
    return new SpecsReviewUseCase(AiContainer.get(AI_SYMBOLS.IEVALUATION_RESULT_REPOSITORY))
  })
} catch (error) {
  console.error('Failed to bind IEvaluationResultRepository:', error)
  throw error
}

export function getAiInjection<TInjection extends keyof typeof AI_SYMBOLS>(
  token: TInjection
): AI_RETURN_TYPES[TInjection] {
  try {
    return AiContainer.get(AI_SYMBOLS[token])
  } catch (error) {
    console.error(`Failed to get injection for token ${String(token)}:`, error)
    throw error
  }
}
