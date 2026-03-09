import { z } from 'zod'
import { vinChecksum } from '@/lib/utils'

export const VINSchema = z
  .object({
    vin: z
      .string()
      .length(17, 'VIN must be exactly 17 characters')
      .refine((vin) => vinChecksum(vin), 'Invalid VIN checksum')
      .describe('The VIN of the vehicle')
  })
  .describe('VIN validation schema')
