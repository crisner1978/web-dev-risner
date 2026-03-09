import { throwError } from '@/lib/errors'
import type { AnalysisType } from '@/schemas/orchestrator.schema'
import type { LanguageModelV1 } from 'ai'
import { type Agent, type AgentResponse, Agents, type AISDK } from '../../types/ai.types'
import { agentTools } from '../tools'

interface DocumentClassifierRequest {
  file: File
}

interface DocumentClassifierDeps {
  ai: AISDK
  model: LanguageModelV1
}

export class DocumentClassifierAgent implements Agent<DocumentClassifierRequest> {
  type = Agents.DOCUMENT_CLASSIFIER
  private readonly ai: AISDK
  private readonly model: LanguageModelV1

  constructor(deps: DocumentClassifierDeps) {
    this.ai = deps.ai
    this.model = deps.model
  }

  async canHandle(request: DocumentClassifierRequest): Promise<boolean> {
    return Boolean(request.file)
  }

  async analyze(request: DocumentClassifierRequest): Promise<AgentResponse> {
    try {
      const fileName = request.file.name.toLowerCase()
      if (fileName.includes('title')) {
        return this.createResponse('title')
      }
      if (fileName.includes('registration')) {
        return this.createResponse('registration')
      }

      const { toolResults } = await this.ai.generateText({
        model: this.model,
        system:
          'You are a vehicle document classifier. You will be shown a document and must determine if it is a vehicle title or registration.',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: 'What type of vehicle document is this?' },
              { type: 'image', image: await request.file.arrayBuffer() }
            ]
          }
        ],
        tools: { classifyDocument: agentTools.documentClassificationTool },
        toolChoice: 'required'
      })

      const result = toolResults[0]?.result
      if (!result?.type) {
        throwError('DOCUMENT_CLASSIFICATION_ERROR', 'AI model failed to classify document type')
      }

      return this.createResponse(result.type as AnalysisType)
    } catch (error) {
      throwError('AI_GENERATION_ERROR', `Failed to classify document: ${(error as Error).message}`)
    }
  }

  private createResponse(type: AnalysisType): AgentResponse {
    return {
      id: crypto.randomUUID(),
      agentType: this.type,
      analysis: { type },
      confidence: 1,
      timestamp: new Date().toISOString()
    }
  }
}
