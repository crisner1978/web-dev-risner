import { getAiInjection } from '@/vertical-slice/container'
import {
  // flagshipAnthropicModel,
  // smallAnthropicModel,
  deepSeekR1FireworksModel,
  deepSeekV3FireworksModel,
  largeOpenAiModel,
  llamaV3FireworksModel,
  o3Mini20250131OpenAiModel,
  o3MiniOpenAiModel,
  smallOpenAiModel,
  vertexModel
} from '@/vertical-slice/infrastructure/models'
import { objectKeys } from '@/vertical-slice/infrastructure/utils'
import { ExactMatch } from 'autoevals'
import { evalite } from 'evalite'
import { reportTrace } from 'evalite/traces'
import { testCases } from './generate-mock'
import { dealSystemPrompts } from './model-version.config'

const models = [
  vertexModel,
  llamaV3FireworksModel,
  deepSeekR1FireworksModel,
  deepSeekV3FireworksModel,
  largeOpenAiModel,
  o3MiniOpenAiModel,
  o3Mini20250131OpenAiModel,
  smallOpenAiModel
]

console.log('Generating 100 random deals for testing...')

const dealReviewUseCase = getAiInjection('DEAL_REVIEW_USE_CASE')

models.forEach((model) => {
  objectKeys(dealSystemPrompts).forEach((systemVersion) => {
    const modelName = model.modelId?.includes('accounts/fireworks/models/llama-v3p1-405b-instruct')
      ? 'llama-v3p1'
      : model.modelId?.includes('accounts/fireworks/models/deepseek-v3')
      ? 'deepseek-v3'
      : model.modelId?.includes('accounts/fireworks/models/deepseek-r1')
      ? 'deepseek-r1'
      : model.modelId

    evalite(`VSD - ${modelName} | ${systemVersion}`, {
      data: async () => testCases.map(({ deal, expected }) => ({ input: { deal, systemVersion }, expected })),
      task: async (input) => {
        const start = performance.now()
        const result = await dealReviewUseCase.execute({
          input,
          modelOverride: model,
          systemVersion: input.systemVersion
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

        return result.data?.status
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
