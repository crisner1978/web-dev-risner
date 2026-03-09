import { LanguageModelV1 } from 'ai'

export type EvaluationType = 'deal-review' | 'specs-review'

export type VersionKey = `v${number}`

// export interface EvaluationParams<TInput extends Record<string, any> | string> {
//   type: EvaluationType
//   input: TInput
//   modelOverride?: LanguageModelV1
//   systemVersion?: VersionKey
// }

/**
 * Represents the outcome of an evaluation.
 *
 * @template TData - The type of the evaluation result data, which may include
 * fields such as status, observations, expected values, mismatchedFields, and incompleteFields.
 */
export interface EvaluationResult<TData extends Record<string, any>> {
  id: string
  prompt: string
  promptVersion: VersionKey
  data?: TData
  timestamp: Date
  metrics?: Record<string, number>
}

type BaseParams = {
  modelOverride?: LanguageModelV1
  systemVersion?: VersionKey
}

export type EvaluationParams<TInput> = BaseParams &
  (TInput extends Record<string, any>
    ? {
        input: TInput
      }
    : TInput extends string
    ? {
        vin: TInput
      }
    : never)
