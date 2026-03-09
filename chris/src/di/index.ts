import { createContainer } from '@evyweb/ioctopus'
import { OrchestratorAgent } from '@/agents/orchestrator/orchestrator.agent'
import { type DI_RETURN_TYPES, DI_SYMBOLS } from './di-symbols'
import { bindAnalysisServices } from './modules/analysis-services.module'
import { baseServicesModule } from './modules/base-services.module'
import { bindClassifierAgentsModule } from './modules/classifier-agents.module'
import { coreModule } from './modules/core.module'

// Create and configure container
export const ApplicationContainer = createContainer()

try {
  // Load modules in dependency order
  ApplicationContainer.load('core', coreModule)
  ApplicationContainer.load('baseServices', baseServicesModule)
  ApplicationContainer.load('analysisServices', bindAnalysisServices(ApplicationContainer))
  ApplicationContainer.load('classifierAgents', bindClassifierAgentsModule(ApplicationContainer))

  // Bind orchestrator last since it depends on all other services
  ApplicationContainer.bind(DI_SYMBOLS.ORCHESTRATOR).toFactory(() => {
    try {
      return new OrchestratorAgent({
        vinAnalysisService: ApplicationContainer.get(DI_SYMBOLS.VIN_ANALYSIS_SERVICE),
        damageAnalysisService: ApplicationContainer.get(DI_SYMBOLS.DAMAGE_ANALYSIS_SERVICE),
        registrationAnalysisService: ApplicationContainer.get(DI_SYMBOLS.REGISTRATION_ANALYSIS_SERVICE),
        titleAnalysisService: ApplicationContainer.get(DI_SYMBOLS.TITLE_ANALYSIS_SERVICE),
        imageClassifier: ApplicationContainer.get(DI_SYMBOLS.IMAGE_CLASSIFIER),
        documentClassifier: ApplicationContainer.get(DI_SYMBOLS.DOCUMENT_CLASSIFIER)
      })
    } catch (error) {
      console.error('Failed to create OrchestratorAgent:', error)
      throw error
    }
  })
} catch (error) {
  console.error('Failed to initialize DI container:', error)
  throw error
}

export function getInjection<TInjection extends keyof typeof DI_SYMBOLS>(
  token: TInjection
): DI_RETURN_TYPES[TInjection] {
  try {
    return ApplicationContainer.get(DI_SYMBOLS[token])
  } catch (error) {
    console.error(`Failed to get injection for token ${String(token)}:`, error)
    throw error
  }
}

export { DI_SYMBOLS } from './di-symbols'
