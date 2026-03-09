import { classifyDeal } from '@/vertical-slice/features/deal-review/classify-deal'
import { DealType, DealVariation, getPrimaryDeal } from '@/vertical-slice/features/deal-review/generate-mock'
import { dealSystemPrompts } from '@/vertical-slice/features/deal-review/model-version.config'
import { o3MiniOpenAiModel } from '@/vertical-slice/infrastructure/models'
import { ExactMatch } from 'autoevals'
import { evalite } from 'evalite'
import { reportTrace } from 'evalite/traces'

const model = o3MiniOpenAiModel
// Test case type definition
type TestCase = {
  name: string
  type: DealType
  variation: DealVariation
  expected: 'complete' | 'incomplete' | 'mismatched'
}

// Organize test cases by DealType
const testCases: Record<DealType, TestCase[]> = {
  COMPLETE: [
    {
      name: 'Complete Deal',
      type: 'COMPLETE',
      variation: {},
      expected: 'complete'
    },
    {
      name: 'Complete Deal with Trade-In',
      type: 'COMPLETE',
      variation: {
        withTradeIn: true
      },
      expected: 'complete'
    }
  ],
  MISSING_FIELDS: [
    {
      name: 'Missing Primary Fields',
      type: 'MISSING_FIELDS',
      variation: {
        missingFields: {
          primary: ['email', 'phone']
        }
      },
      expected: 'incomplete'
    },
    {
      name: 'Missing Employment Fields',
      type: 'MISSING_FIELDS',
      variation: {
        missingFields: {
          employment: ['employerPhone', 'incomeAmount']
        }
      },
      expected: 'incomplete'
    },
    {
      name: 'Multiple Issues',
      type: 'MISSING_FIELDS',
      variation: {
        missingFields: {
          primary: ['email'],
          car: ['price']
        },
        mismatchFields: {
          mismatchAddressInfo: true
        }
      },
      expected: 'incomplete' // Missing fields take precedence over mismatches
    },
    {
      name: 'Missing Trade-In Fields',
      type: 'MISSING_FIELDS',
      variation: {
        withTradeIn: true,
        missingFields: {
          car: ['make', 'model', 'year']
        }
      },
      expected: 'incomplete'
    },
    {
      name: 'Complex Missing Fields',
      type: 'MISSING_FIELDS',
      variation: {
        withTradeIn: true,
        missingFields: {
          primary: ['email'],
          employment: ['employerPhone'],
          car: ['price', 'make']
        },
        incompleteHistory: {
          incompleteEmploymentHistory: true
        }
      },
      expected: 'incomplete'
    }
  ],
  MISMATCHED_FIELDS: [
    {
      name: 'Mismatched License Info',
      type: 'MISMATCHED_FIELDS',
      variation: {
        mismatchFields: {
          mismatchLicenseInfo: true
        }
      },
      expected: 'mismatched'
    },
    {
      name: 'Mismatched Address',
      type: 'MISMATCHED_FIELDS',
      variation: {
        mismatchFields: {
          mismatchAddressInfo: true
        }
      },
      expected: 'mismatched'
    },
    {
      name: 'Multiple Mismatches',
      type: 'MISMATCHED_FIELDS',
      variation: {
        mismatchFields: {
          mismatchLicenseInfo: true,
          mismatchAddressInfo: true
        }
      },
      expected: 'mismatched'
    },
    {
      name: 'Mismatched with Trade-In',
      type: 'MISMATCHED_FIELDS',
      variation: {
        withTradeIn: true,
        mismatchFields: {
          mismatchLicenseInfo: true,
          mismatchTitleName: true
        }
      },
      expected: 'mismatched'
    }
  ],
  INCOMPLETE_HISTORY: [
    {
      name: 'Missing Employment History',
      type: 'INCOMPLETE_HISTORY',
      variation: {
        incompleteHistory: {
          incompleteEmploymentHistory: true
        }
      },
      expected: 'incomplete'
    },
    {
      name: 'Missing Residence History',
      type: 'INCOMPLETE_HISTORY',
      variation: {
        incompleteHistory: {
          incompleteResidenceHistory: true
        }
      },
      expected: 'incomplete'
    },
    {
      name: 'Missing Both Histories',
      type: 'INCOMPLETE_HISTORY',
      variation: {
        incompleteHistory: {
          incompleteEmploymentHistory: true,
          incompleteResidenceHistory: true
        }
      },
      expected: 'incomplete'
    },
    {
      name: 'Incomplete History with Mismatches',
      type: 'INCOMPLETE_HISTORY',
      variation: {
        incompleteHistory: {
          incompleteEmploymentHistory: true
        },
        mismatchFields: {
          mismatchAddressInfo: true
        }
      },
      expected: 'incomplete' // History incompleteness takes precedence
    }
  ],
  WITH_TRADE_IN: [
    {
      name: 'Mismatched Title Name',
      type: 'WITH_TRADE_IN',
      variation: {
        withTradeIn: true,
        mismatchFields: {
          mismatchTitleName: true
        }
      },
      expected: 'mismatched'
    },
    {
      name: 'Trade-In with Multiple Issues',
      type: 'WITH_TRADE_IN',
      variation: {
        withTradeIn: true,
        mismatchFields: {
          mismatchTitleName: true,
          mismatchAddressInfo: true
        },
        missingFields: {
          car: ['price']
        }
      },
      expected: 'incomplete' // Missing fields take precedence over mismatches
    },
    {
      name: 'Trade-In with History Issues',
      type: 'WITH_TRADE_IN',
      variation: {
        withTradeIn: true,
        mismatchFields: {
          mismatchTitleName: true
        },
        incompleteHistory: {
          incompleteResidenceHistory: true,
          incompleteEmploymentHistory: true
        }
      },
      expected: 'incomplete' // Incomplete history takes precedence over mismatches
    }
  ]
}

evalite(`Deal Review ${model.modelId}`, {
  data: async () =>
    Object.entries(testCases).flatMap(([type, cases]) =>
      cases.map((testCase) => ({ input: getPrimaryDeal(testCase.variation), expected: testCase.expected }))
    ),
  task: async (input) => {
    const start = performance.now()
    const result = await classifyDeal({ input, model, systemPrompt: dealSystemPrompts.v1 })
    const end = performance.now()

    reportTrace({
      start,
      end,
      output: result,
      input: [
        {
          role: 'user',
          content: input
        }
      ]
    })

    return result.status
  },
  scorers: [ExactMatch]
})
