import { z } from 'zod'

export const ImageResponseSchema = z.object({
  title: z.string().nullable().describe('The title of the image'),
  category: z.array(z.string()).describe('The category of the image'),
  description: z.string().nullable().describe('The description of the image'),
  location: z.string().nullable().describe('The location of the image'),
  fullUrl: z.string().describe('The full URL of the image')
})
