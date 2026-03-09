import type { Container } from '@evyweb/ioctopus'
import { createModule } from '@evyweb/ioctopus'
import { DI_SYMBOLS } from '@/di/di-symbols'
import { damageAnalysisService } from '@/services/analysis/damage-analysis.service'
import { registrationAnalysisService } from '@/services/analysis/registration-analysis.service'
import { titleAnalysisService } from '@/services/analysis/title-analysis.service'
import { vinAnalysisService } from '@/services/analysis/vin-analysis.service'

// Create and configure analysis services module
const analysisServicesModule = createModule()

// Helper to bind analysis services with container
export function bindAnalysisServices(container: Container) {
  // Bind VIN analysis service
  analysisServicesModule.bind(DI_SYMBOLS.VIN_ANALYSIS_SERVICE).toFactory(() =>
    vinAnalysisService({
      ai: container.get(DI_SYMBOLS.AI_SDK),
      model: container.get(DI_SYMBOLS.VIN_MODEL),
      specsService: container.get(DI_SYMBOLS.SPECS_SERVICE),
      vehicleService: container.get(DI_SYMBOLS.VEHICLE_SERVICE),
      reviewService: container.get(DI_SYMBOLS.REVIEW_SERVICE)
    })
  )

  // Bind registration analysis service
  analysisServicesModule.bind(DI_SYMBOLS.REGISTRATION_ANALYSIS_SERVICE).toFactory(() =>
    registrationAnalysisService({
      ai: container.get(DI_SYMBOLS.AI_SDK),
      model: container.get(DI_SYMBOLS.IMAGE_MODEL)
    })
  )

  // Bind damage analysis service
  analysisServicesModule.bind(DI_SYMBOLS.DAMAGE_ANALYSIS_SERVICE).toFactory(() =>
    damageAnalysisService({
      ai: container.get(DI_SYMBOLS.AI_SDK),
      model: container.get(DI_SYMBOLS.IMAGE_MODEL)
    })
  )

  // Bind title analysis service
  analysisServicesModule.bind(DI_SYMBOLS.TITLE_ANALYSIS_SERVICE).toFactory(() =>
    titleAnalysisService({
      ai: container.get(DI_SYMBOLS.AI_SDK),
      model: container.get(DI_SYMBOLS.IMAGE_MODEL)
    })
  )

  return analysisServicesModule
}
