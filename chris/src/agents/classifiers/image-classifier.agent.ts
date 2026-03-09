import { throwError } from '@/lib/errors'
import type { AnalysisType } from '@/schemas/orchestrator.schema'
import type { LanguageModelV1 } from 'ai'
import { type Agent, type AgentResponse, Agents, type AISDK } from '../../types/ai.types'
import { agentTools } from '../tools'

interface ImageClassifierRequest {
  file: File
}

interface ImageClassifierDeps {
  ai: AISDK
  model: LanguageModelV1
}

const imageTypeToAnalysisType: Record<string, AnalysisType> = {
  vehicle_image: 'damage',
  title_image: 'title',
  application_image: 'registration'
}

export class ImageClassifierAgent implements Agent<ImageClassifierRequest> {
  type = Agents.IMAGE_CLASSIFIER
  private readonly ai: AISDK
  private readonly model: LanguageModelV1

  constructor(deps: ImageClassifierDeps) {
    this.ai = deps.ai
    this.model = deps.model
  }

  async canHandle(request: ImageClassifierRequest): Promise<boolean> {
    return Boolean(request.file?.type.startsWith('image/'))
  }

  async analyze(request: ImageClassifierRequest): Promise<AgentResponse> {
    try {
      const { toolResults } = await this.ai.generateText({
        model: this.model,
        system:
          'You are a vehicle document classifier. You will be shown an image and must determine what type of image it is: a vehicle image, a title image, or an application image.',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: 'What type of vehicle document or image is this?' },
              { type: 'image', image: await request.file.arrayBuffer() }
            ]
          }
        ],
        tools: { classifyImage: agentTools.imageClassificationTool },
        toolChoice: 'required'
      })

      const result = toolResults[0]?.result
      if (!result?.type) {
        throwError('DOCUMENT_CLASSIFICATION_ERROR', 'AI model failed to classify image type')
      }

      const analysisType = imageTypeToAnalysisType[result.type]
      if (!analysisType) {
        throwError('DOCUMENT_CLASSIFICATION_ERROR', `Unknown image type: ${result.type}`)
      }

      return {
        id: crypto.randomUUID(),
        agentType: this.type,
        analysis: { type: analysisType },
        confidence: 1,
        timestamp: new Date().toISOString()
      }
    } catch (error) {
      throwError('AI_GENERATION_ERROR', `Failed to classify image: ${(error as Error).message}`)
    }
  }
}
