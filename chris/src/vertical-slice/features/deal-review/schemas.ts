import { z } from 'zod'

export const DealResultOutputSchema = z.object({
  status: z.enum(['complete', 'incomplete', 'mismatched']).describe('The status of the deal'),
  observations: z.string().describe('Observations about the deal'),
  mismatchedFields: z.array(z.string()).describe('The fields that are mismatched'),
  incompleteFields: z.array(z.string()).describe('The fields that are incomplete')
})

export type DealResultOutput = z.infer<typeof DealResultOutputSchema>
