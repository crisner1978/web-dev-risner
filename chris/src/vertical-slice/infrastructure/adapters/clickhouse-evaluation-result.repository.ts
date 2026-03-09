import { EvaluationResult } from '@/vertical-slice/domain/entities'
import { IEvaluationResultRepository } from '@/vertical-slice/domain/i-evaluation-result.repository'
import { DealReviewData } from '@/vertical-slice/features/deal-review/types'
import { ClickHouseClient, createClient } from '@clickhouse/client-web'

export class ClickhouseEvaluationResultRepository implements IEvaluationResultRepository<DealReviewData> {
  private clickhouse: ClickHouseClient

  constructor() {
    this.clickhouse = createClient({
      url: process.env.CLICKHOUSE_URL,
      username: process.env.CLICKHOUSE_USERNAME || 'default',
      password: process.env.CLICKHOUSE_PASSWORD,
      request_timeout: 3600000
    })
  }

  async save(result: EvaluationResult<DealReviewData>) {
    const record = {
      requestId: result.id,
      prompt: result.prompt,
      promptVersion: result.promptVersion,
      details: JSON.stringify(result.data),
      timestamp: result.timestamp.toISOString(),
      metrics: JSON.stringify(result.metrics)
    }

    try {
      await this.clickhouse.insert({
        table: 'sources.evalResults',
        format: 'JSONEachRow',
        values: [record]
      })
    } catch (error) {
      console.error('Error saving evaluation result:', error)
      throw error
    }
  }
}
