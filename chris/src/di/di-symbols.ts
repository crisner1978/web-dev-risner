import type * as ai from 'ai'
import type { DocumentClassifierAgent } from '@/agents/classifiers/document-classifier.agent'
import type { ImageClassifierAgent } from '@/agents/classifiers/image-classifier.agent'
import type { OrchestratorAgent } from '@/agents/orchestrator/orchestrator.agent'
import type { damageAnalysisService } from '@/services/analysis/damage-analysis.service'
import type { registrationAnalysisService } from '@/services/analysis/registration-analysis.service'
import type { titleAnalysisService } from '@/services/analysis/title-analysis.service'
import type { vinAnalysisService } from '@/services/analysis/vin-analysis.service'
import type { fetchReviewData, fetchSpecsData, fetchVehicleData } from '@/services/base.service'

export const DI_SYMBOLS = {
  // Core dependencies
  AI_SDK: Symbol.for('AI_SDK'),
  VIN_MODEL: Symbol.for('VIN_MODEL'),
  IMAGE_MODEL: Symbol.for('IMAGE_MODEL'),
  AI_CACHE_MIDDLEWARE: Symbol.for('AI_CACHE_MIDDLEWARE'),

  // Agents
  ORCHESTRATOR: Symbol.for('ORCHESTRATOR'),
  DOCUMENT_CLASSIFIER: Symbol.for('DOCUMENT_CLASSIFIER'),
  IMAGE_CLASSIFIER: Symbol.for('IMAGE_CLASSIFIER'),

  // Base Services
  SPECS_SERVICE: Symbol.for('SPECS_SERVICE'),
  VEHICLE_SERVICE: Symbol.for('VEHICLE_SERVICE'),
  REVIEW_SERVICE: Symbol.for('REVIEW_SERVICE'),

  // Analysis Services
  VIN_ANALYSIS_SERVICE: Symbol.for('VIN_ANALYSIS_SERVICE'),
  DAMAGE_ANALYSIS_SERVICE: Symbol.for('DAMAGE_ANALYSIS_SERVICE'),
  REGISTRATION_ANALYSIS_SERVICE: Symbol.for('REGISTRATION_ANALYSIS_SERVICE'),
  TITLE_ANALYSIS_SERVICE: Symbol.for('TITLE_ANALYSIS_SERVICE')
}

export interface DI_RETURN_TYPES {
  // Core dependencies
  AI_SDK: typeof ai
  VIN_MODEL: ai.LanguageModelV1
  IMAGE_MODEL: ai.LanguageModelV1
  AI_CACHE_MIDDLEWARE: ai.LanguageModelV1Middleware

  // Agents
  ORCHESTRATOR: InstanceType<typeof OrchestratorAgent>
  DOCUMENT_CLASSIFIER: InstanceType<typeof DocumentClassifierAgent>
  IMAGE_CLASSIFIER: InstanceType<typeof ImageClassifierAgent>

  // Base Services
  SPECS_SERVICE: typeof fetchSpecsData
  VEHICLE_SERVICE: typeof fetchVehicleData
  REVIEW_SERVICE: typeof fetchReviewData

  // Analysis Services
  VIN_ANALYSIS_SERVICE: ReturnType<typeof vinAnalysisService>
  DAMAGE_ANALYSIS_SERVICE: ReturnType<typeof damageAnalysisService>
  REGISTRATION_ANALYSIS_SERVICE: ReturnType<typeof registrationAnalysisService>
  TITLE_ANALYSIS_SERVICE: ReturnType<typeof titleAnalysisService>
}
