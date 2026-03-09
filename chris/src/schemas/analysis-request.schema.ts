import { z } from 'zod'

export const AnalysisRequestSchema = z.object({
  vin: z.string().optional(),
  id: z.string().optional(),
  images: z.array(z.union([z.string().url(), z.instanceof(ArrayBuffer)])).optional(),
  titleData: z.record(z.any()).optional(),
  registrationData: z.record(z.any()).optional()
})

export type AnalysisRequest = z.infer<typeof AnalysisRequestSchema>
