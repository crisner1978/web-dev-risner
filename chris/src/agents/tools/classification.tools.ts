import { tool } from 'ai'
import { z } from 'zod'

const imageClassificationSchema = z.object({
  type: z.enum(['vehicle_image', 'title_image', 'application_image']),
  confidence: z.number(),
  reasoning: z.string()
})

const documentClassificationSchema = z.object({
  type: z.enum(['title', 'registration']),
  confidence: z.number(),
  reasoning: z.string()
})

export const imageClassificationTool = tool({
  description:
    'Classify the type of vehicle-related image. Options are: vehicle image (showing the vehicle itself), title image (showing a vehicle title), or application image (showing title/registration application).',
  parameters: imageClassificationSchema,
  execute: async (params: z.infer<typeof imageClassificationSchema>) => params
})

export const documentClassificationTool = tool({
  description: 'Classify the type of vehicle document. Options are: title or registration.',
  parameters: documentClassificationSchema,
  execute: async (params: z.infer<typeof documentClassificationSchema>) => params
})

export const agentTools = {
  imageClassificationTool,
  documentClassificationTool
}
