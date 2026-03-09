import { ExactMatch } from 'autoevals'
import { evalite } from 'evalite'
import { reportTrace } from 'evalite/traces'
import { classifyDeal } from '@/vertical-slice/features/deal-review/classify-deal'
import { dealSystemPrompts } from '@/vertical-slice/features/deal-review/model-version.config'
import {
  // flagshipAnthropicModel,
  // smallAnthropicModel,
  deepSeekR1FireworksModel,
  deepSeekV3FireworksModel,
  largeOpenAiModel,
  llamaV3FireworksModel,
  o3MiniOpenAiModel,
  smallOpenAiModel,
  vertexModel
} from '@/vertical-slice/infrastructure/models'
import { testCases } from '@/vertical-slice/features/deal-review/generate-mock'

const models = [
  vertexModel,
  llamaV3FireworksModel,
  deepSeekR1FireworksModel,
  deepSeekV3FireworksModel,
  largeOpenAiModel,
  o3MiniOpenAiModel,
  smallOpenAiModel
]

console.log('Generating 100 random deals for testing...')

const systemVersions = ['v1', 'v2'] as const

models.forEach((model) => {
  systemVersions.forEach((systemVersion) => {
    const modelName = model.modelId?.includes('accounts/fireworks/models/llama-v3p1-405b-instruct')
      ? 'llama-v3p1'
      : model.modelId?.includes('accounts/fireworks/models/deepseek-v3')
      ? 'deepseek-v3'
      : model.modelId?.includes('accounts/fireworks/models/deepseek-r1')
      ? 'deepseek-r1'
      : model.modelId

    evalite(`Deal | ${modelName} | ${systemVersion}`, {
      data: async () => testCases.map(({ deal, expected }) => ({ input: { deal, systemVersion }, expected })),
      task: async (input) => {
        const start = performance.now()
        const result = await classifyDeal({
          input: input.deal,
          model,
          systemPrompt: dealSystemPrompts[input.systemVersion]
        })
        const end = performance.now()

        reportTrace({
          start,
          end,
          output: { modelName, result },
          input: [
            {
              role: 'user',
              content: input
            }
          ]
        })

        return result.status
      },
      scorers: [ExactMatch],
      experimental_customColumns: (result) => [
        {
          label: 'System Prompt',
          value: dealSystemPrompts[result.input.systemVersion]
        },
        {
          label: 'Deal',
          value: result.input.deal
        },
        {
          label: 'Status',
          value: result.output
        },
        {
          label: 'Expected',
          value: result.expected
        }
      ]
    })
  })
})
