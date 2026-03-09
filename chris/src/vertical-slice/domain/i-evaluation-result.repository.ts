import { EvaluationResult } from './entities'

/**
 * A generic repository interface for persisting evaluation results.
 *
 * @template TData - The type of the evaluation result data.
 */
export interface IEvaluationResultRepository<TData extends Record<string, any>> {
  /**
   * Save the evaluation result and the prompt used to generate it
   *
   * @param result - The evaluation result to save
   * @returns A promise that resolves when the result is saved
   */
  save(result: EvaluationResult<TData>): Promise<void>
}
