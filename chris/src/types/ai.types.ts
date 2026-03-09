import type { AnalysisRequest } from '@/schemas/analysis-request.schema'
import type { AnalysisType } from '@/schemas/orchestrator.schema'
import { openai } from '@ai-sdk/openai'
import * as ai from 'ai'
import { Prettify } from '@/vertical-slice/types/helper.types'

export type AISDK = typeof ai
export type AIMiddleware = ai.LanguageModelV1Middleware
export type AIModelId = Parameters<typeof openai>[0]
export type Messages = Parameters<typeof ai.generateObject>[0]['messages']
export type AILanguageModelV1 = ai.LanguageModelV1
export type AIGenerateObject = typeof ai.generateObject
export type AIGenerateObjectResult<T> = Awaited<ReturnType<AIGenerateObject>>['object'] & { object: T }

export const Agents = {
  ORCHESTRATOR: 'ORCHESTRATOR',
  DOCUMENT_CLASSIFIER: 'DOCUMENT_CLASSIFIER',
  IMAGE_CLASSIFIER: 'IMAGE_CLASSIFIER'
} as const

export const Services = {
  IMAGE_ANALYSIS: 'IMAGE_ANALYSIS',
  SPECS_REVIEW: 'SPECS_REVIEW',
  REGISTRATION_REVIEW: 'REGISTRATION_REVIEW',
  TITLE_REVIEW: 'TITLE_REVIEW'
} as const

export type AgentType = (typeof Agents)[keyof typeof Agents]
export type ServiceType = (typeof Services)[keyof typeof Services]

export const analysisTypeToServiceType: Record<AnalysisType, ServiceType> = {
  damage: Services.IMAGE_ANALYSIS,
  specs: Services.SPECS_REVIEW,
  registration: Services.REGISTRATION_REVIEW,
  title: Services.TITLE_REVIEW
}

export type ResponseType = Prettify<AgentType | ServiceType>

export interface AgentResponse {
  id: string
  agentType: ResponseType
  analysis: Record<string, any>
  confidence: number
  subAgentResponses?: AgentResponse[]
  timestamp: string
}

export interface Agent<T = AnalysisRequest> {
  type: AgentType
  analyze: (request: T) => Promise<AgentResponse>
  canHandle: (request: T) => Promise<boolean>
}
