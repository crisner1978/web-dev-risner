import { createModule } from '@evyweb/ioctopus'
import { DI_SYMBOLS } from '@/di/di-symbols'
import { fetchReviewData, fetchSpecsData, fetchVehicleData } from '@/services/base.service'

// Create and configure base services module
export const baseServicesModule = createModule()

// Bind base vehicle services
baseServicesModule.bind(DI_SYMBOLS.SPECS_SERVICE).toValue(fetchSpecsData)
baseServicesModule.bind(DI_SYMBOLS.VEHICLE_SERVICE).toValue(fetchVehicleData)
baseServicesModule.bind(DI_SYMBOLS.REVIEW_SERVICE).toValue(fetchReviewData)
