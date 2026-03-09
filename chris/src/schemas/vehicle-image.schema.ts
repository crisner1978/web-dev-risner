import { z } from 'zod'

export const VehicleImageSchema = z.object({
  uid: z.string(),
  title: z.string().nullable(),
  type: z.enum(['img', 'video']),
  path: z.string(),
  thumb: z.string(),
  category: z.array(z.string()),
  description: z.string().nullable(),
  location: z.string().nullable(),
  codes: z.string().nullable(),
  index: z.number(),
  fullUrl: z.string(),
  damage: z
    .object({
      section: z.string(),
      type: z.string(),
      severity: z.string(),
      value: z.string(),
      artCode: z
        .object({
          damageCode: z.string(),
          itemCode: z.string(),
          itemSubCode: z.string(),
          severityCode: z.string()
        })
        .optional()
    })
    .optional()
})
