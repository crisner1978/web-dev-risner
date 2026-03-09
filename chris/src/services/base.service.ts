import { ENDPOINTS } from '@/config/constants'
import { APIError } from '@/lib/errors'
import type { DataVinResponse, ReviewParams, SpecsResponse } from '@/vertical-slice/types/base-service.types'

/**
 * Fetch vehicle data from data.vin API
 * @param vin - The VIN to fetch data for
 * @returns The vehicle data
 */
export const fetchVehicleData = async (vin: string) => {
  const response = await fetch(ENDPOINTS.DATA(vin))
  if (!response.ok) throw new APIError(`Failed to fetch vehicle data: ${response.statusText}`, response.status)

  const data = (await response.json()) as DataVinResponse
  return data
}

/**
 * Fetch specs data from the specs.vin API
 * @param vin - The VIN to fetch data for
 * @returns The specs data
 */
export const fetchSpecsData = async (vin: string) => {
  const response = await fetch(ENDPOINTS.SPECS(vin))
  if (!response.ok) throw new APIError(`Failed to fetch specs data: ${response.statusText}`, response.status)

  const data = (await response.json()) as SpecsResponse
  return { vehicle: data.vehicle, specs: data.specs }
}

/**
 * Fetch review data from the Edmunds API
 * @param params - The review parameters
 * @returns The review data
 */
export const fetchReviewData = async (params: ReviewParams) => {
  const response = await fetch(ENDPOINTS.REVIEWS(params))
  if (!response.ok) throw new APIError(`Failed to fetch review data: ${response.statusText}`, response.status)

  const review = (await response.json()) as { data: { 'editorial_2.0': object } }
  return review.data['editorial_2.0']
}
