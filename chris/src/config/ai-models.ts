import type { AnalysisType } from '@/schemas/orchestrator.schema'
import type { AIModelId } from '@/types/ai.types'

export interface AIModelConfig {
  id: AIModelId
  description: string
  capabilities: string[]
  bestFor: string[]
  type: AnalysisType[]
}

export const AI_MODEL_CONFIG = {
  VIN_ANALYSIS: {
    id: 'gpt-4o-mini',
    description: 'Efficient model for basic vehicle specifications review',
    capabilities: ['Extract basic vehicle specifications', 'Process structured data', 'Handle simple text analysis'],
    bestFor: ['VIN decoding', 'Basic specs extraction', 'Simple data validation'],
    type: ['specs']
  },
  IMAGE_ANALYSIS: {
    id: 'gpt-4o',
    description: 'Advanced vision model for detailed image/document analysis',
    capabilities: [
      'High-quality image analysis',
      'Detailed damage detection',
      'Paint condition assessment',
      'Interior inspection',
      'Document analysis'
    ],
    bestFor: [
      'Vehicle damage assessment',
      'Paint repair detection',
      'Interior condition evaluation',
      'Mechanical issue identification',
      'Document analysis'
    ],
    type: ['damage', 'registration', 'title']
  }
} satisfies Record<string, AIModelConfig>
