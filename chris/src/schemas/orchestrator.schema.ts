import { z } from 'zod'
import { VehicleImageSchema } from './vehicle-image.schema'

export const AnalysisTypeSchema = z.enum(['title', 'registration', 'damage', 'specs'])

export const OrchestrationRequestSchema = z.object({
  type: AnalysisTypeSchema.optional(),
  vin: z
    .string()
    .regex(/^[A-HJ-NPR-Z0-9]{17}$/, 'Invalid VIN format')
    .optional(),
  id: z.string().uuid().optional(),
  files: z.array(z.instanceof(File)).optional(),
  report: z
    .object({
      vin: z.string(),
      images: z.array(VehicleImageSchema),
      mediaAssets: z.string().optional(),
      grade: z
        .object({
          value: z.number(),
          description: z.string()
        })
        .optional()
    })
    .optional()
})

export type OrchestrationRequest = z.infer<typeof OrchestrationRequestSchema>

export type AnalysisType = z.infer<typeof AnalysisTypeSchema>
