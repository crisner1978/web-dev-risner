import { generateObject, LanguageModelV1 } from 'ai'
import YAML from 'yaml'
import { DealResultOutputSchema } from './schemas'

export type ClassifyDealOptions = {
  input: Record<string, any>
  model: LanguageModelV1
  systemPrompt: string
}

/**
 * Executes the evaluation logic by calling the AI SDK's generateObject function.
 *
 * @param options - The options containing input data, model, and system prompt.
 * @returns A promise that resolves to the evaluation output.
 */
export const classifyDeal = async ({ input, model, systemPrompt }: ClassifyDealOptions) => {
  const { object } = await generateObject({
    model,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text:
              `Analyze this deal data and classify it according to the rules. ` +
              `Deal Data: ` +
              `${YAML.stringify(input)}`
          }
        ]
      }
    ],
    schema: DealResultOutputSchema
  })

  return object
}
