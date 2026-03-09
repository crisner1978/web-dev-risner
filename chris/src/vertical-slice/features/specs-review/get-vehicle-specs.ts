import { ENDPOINTS } from "@/config/constants"
import { APIError } from "@/lib/errors"
import { SpecsResponse } from "@/vertical-slice/types/base-service.types"

/**
 * Fetch specs data from the specs.vin API
 * @param vin - The VIN to fetch data for
 * @returns The specs data
 */
export const getVehicleSpecs = async (vin: string) => {
  const response = await fetch(ENDPOINTS.SPECS(vin))
  if (!response.ok) throw new APIError(`Failed to fetch specs data: ${response.statusText}`, response.status)

  const data = (await response.json()) as SpecsResponse
  return { vehicle: data.vehicle, specs: data.specs }
}
