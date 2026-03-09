import { BaseError, throwError } from '@/lib/errors'
import { randomUUID } from '@/lib/utils'
import type { AnalysisRequest } from '@/schemas/analysis-request.schema'
import type { AnalysisType, OrchestrationRequest } from '@/schemas/orchestrator.schema'
import {
  type Agent,
  type AgentResponse,
  Agents,
  analysisTypeToServiceType,
  type ResponseType,
  Services
} from '@/types/ai.types'
import type { damageAnalysisService } from '../../services/analysis/damage-analysis.service'
import type { registrationAnalysisService } from '../../services/analysis/registration-analysis.service'
import type { titleAnalysisService } from '../../services/analysis/title-analysis.service'
import type { vinAnalysisService } from '../../services/analysis/vin-analysis.service'
import type { DocumentClassifierAgent } from '../classifiers/document-classifier.agent'
import type { ImageClassifierAgent } from '../classifiers/image-classifier.agent'

interface OrchestratorDeps {
  vinAnalysisService: ReturnType<typeof vinAnalysisService>
  registrationAnalysisService: ReturnType<typeof registrationAnalysisService>
  titleAnalysisService: ReturnType<typeof titleAnalysisService>
  damageAnalysisService: ReturnType<typeof damageAnalysisService>
  imageClassifier: ImageClassifierAgent
  documentClassifier: DocumentClassifierAgent
}

export class OrchestratorAgent implements Agent<OrchestrationRequest> {
  type = Agents.ORCHESTRATOR
  private readonly vinAnalysisService: ReturnType<typeof vinAnalysisService>
  private readonly registrationAnalysisService: ReturnType<typeof registrationAnalysisService>
  private readonly titleAnalysisService: ReturnType<typeof titleAnalysisService>
  private readonly damageAnalysisService: ReturnType<typeof damageAnalysisService>
  private readonly agents: Map<AnalysisType, Agent<AnalysisRequest>> = new Map()
  private readonly imageClassifier: ImageClassifierAgent
  private readonly documentClassifier: DocumentClassifierAgent

  constructor(deps: OrchestratorDeps, agents: Partial<Record<AnalysisType, Agent<AnalysisRequest>>> = {}) {
    this.vinAnalysisService = deps.vinAnalysisService
    this.registrationAnalysisService = deps.registrationAnalysisService
    this.titleAnalysisService = deps.titleAnalysisService
    this.damageAnalysisService = deps.damageAnalysisService
    this.imageClassifier = deps.imageClassifier
    this.documentClassifier = deps.documentClassifier

    Object.entries(agents).forEach(([type, agent]) => {
      if (agent) this.agents.set(type as AnalysisType, agent)
    })
  }

  async canHandle(request: OrchestrationRequest): Promise<boolean> {
    return Boolean(request.report || request.vin || request.files?.length || request.id)
  }

  async analyze(request: OrchestrationRequest): Promise<AgentResponse> {
    const analysisId = randomUUID()
    const timestamp = new Date().toISOString()

    try {
      if (request.report) {
        return this.createResponse(
          analysisId,
          Services.IMAGE_ANALYSIS,
          await this.damageAnalysisService(request.report),
          timestamp
        )
      }

      if (request.vin) {
        return this.createResponse(
          analysisId,
          Services.SPECS_REVIEW,
          await this.vinAnalysisService(request.vin),
          timestamp
        )
      }

      if (request.files?.length) {
        const documentType = request.type || (await this.determineDocumentType(request.files))
        return this.handleFileAnalysis(documentType, request.files, analysisId, timestamp)
      }

      if (request.id) throwError('VALIDATION_ERROR', 'Analysis lookup not implemented')

      throwError('VALIDATION_ERROR', 'Invalid request format: must provide report, vin, or files')
    } catch (error) {
      if (error instanceof BaseError) {
        throw error
      }
      throwError('VALIDATION_ERROR', (error as Error).message)
    }
  }

  private async determineDocumentType(files: File[]): Promise<AnalysisType> {
    if (files.length > 1) {
      const result = await this.imageClassifier.analyze({ file: files[0] })
      return result.analysis.type
    }

    const file = files[0]
    if (file.type.startsWith('image/')) {
      const result = await this.imageClassifier.analyze({ file })
      return result.analysis.type
    }

    const result = await this.documentClassifier.analyze({ file })
    return result.analysis.type
  }

  private async handleFileAnalysis(
    type: AnalysisType,
    files: File[],
    analysisId: string,
    timestamp: string
  ): Promise<AgentResponse> {
    if (!files.length) {
      throwError('VALIDATION_ERROR', 'No files provided for analysis')
    }

    const serviceType = analysisTypeToServiceType[type]
    if (!serviceType) {
      throwError('NOT_FOUND_ERROR', `No service type found for analysis type: ${type}`)
    }

    if (type === 'registration') {
      return this.createResponse(analysisId, serviceType, await this.registrationAnalysisService(files), timestamp)
    }

    if (type === 'title') {
      return this.createResponse(analysisId, serviceType, await this.titleAnalysisService(files), timestamp)
    }

    if (type === 'damage') {
      throwError(
        'VALIDATION_ERROR',
        'Damage analysis requires a processed report. Use /analyze-report endpoint instead.'
      )
    }

    const agent = this.agents.get(type)
    if (!agent) {
      throwError('NOT_FOUND_ERROR', `No agent registered for type: ${type}`)
    }

    try {
      const imageBuffers = await Promise.all(files.map((file) => file.arrayBuffer()))
      const result = await agent.analyze({
        id: analysisId,
        images: imageBuffers
      })
      return this.createResponse(analysisId, agent.type, result, timestamp)
    } catch (error) {
      if (error instanceof BaseError) throw error
      throwError('AI_GENERATION_ERROR', `Agent analysis failed: ${(error as Error).message}`)
    }
  }

  private createResponse(
    id: string,
    agentType: ResponseType,
    analysis: Record<string, any>,
    timestamp: string
  ): AgentResponse {
    return {
      id,
      agentType,
      analysis,
      confidence: 1,
      timestamp
    }
  }
}
