import type { ReviewParams } from '@/vertical-slice/types/base-service.types'
import { env } from './env.schema'

export const ENDPOINTS = {
  DATA: (vin: string) => `${env.DATA_VIN_API_URL}/${vin}`,
  SPECS: (vin: string) => `${env.SPECS_VIN_API_URL}/${vin}`,
  REVIEWS: ({ make, model, year, style }: ReviewParams) =>
    `${env.EDMUNDS_API_URL}/${make}/${model}/${year}/${style}/editorial`
} as const

export const ERROR_CONFIG = {
  AI_GENERATION_ERROR: 'AI_GENERATION_ERROR',
  API_ERROR: 'API_ERROR',
  DOCUMENT_CLASSIFICATION_ERROR: 'DOCUMENT_CLASSIFICATION_ERROR',
  NOT_FOUND_ERROR: 'NOT_FOUND_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR'
} as const

export const GENERATION_CONFIG = {
  SEED: 1,
  TEMPERATURE: 0
} as const
