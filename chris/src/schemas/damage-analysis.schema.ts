import { z } from 'zod'

export const DamageAnalysisSchema = z.object({
  damageType: z.string().describe('Specific damage type, "No damage", or "Interior wear" for normal wear'),
  severity: z
    .enum(['NONE', 'MINOR', 'MODERATE', 'SEVERE'])
    .describe('NONE=no damage, MINOR=cosmetic, MODERATE=functional, SEVERE=structural/safety'),
  description: z.string().describe('Details of damage or condition, including size and characteristics'),
  estimatedRepairCost: z.string().describe('Cost range (e.g. "$100-$300") or "$0" if no repairs needed'),
  recommendations: z.array(z.string()).describe('Repair steps or empty array if no repairs needed'),
  confidence: z.number().describe('Assessment confidence (0-1)'),
  impactOnValue: z.object({
    percentage: z.number().describe('Value reduction percentage (0 if no impact)'),
    explanation: z.string().describe('How damage affects vehicle value')
  }),
  repairTimeEstimate: z.string().describe('Repair time (e.g. "2-4 hours") or "0 hours" if none needed'),
  potentialComplications: z.array(z.string()).describe('Potential repair issues or empty array if none')
})
