import { getAiInjection } from '@/vertical-slice/container'
import { smallOpenAiModel } from '@/vertical-slice/infrastructure/models'
import { Factuality } from 'autoevals'
import 'dotenv/config'
import { evalite } from 'evalite'

const model = smallOpenAiModel
const specsReviewUseCase = getAiInjection('SPECS_REVIEW_USE_CASE')

evalite('Vehicle Review', {
  data: async () => [
    {
      input: 'Is the submitted review drastically different from the expert review?',
      expected: JSON.stringify({
        summary:
          'The 2025 Ford Explorer Active offers a blend of performance, comfort, and advanced safety features, making it a strong contender in the SUV market.',
        pros: [
          'Spacious interior with seating for seven',
          'Strong engine performance',
          'Advanced safety features',
          'Good fuel economy for its class'
        ],
        cons: ['Higher price point compared to some competitors', 'Limited cargo space with all seats in place'],
        newFeatures: ['Updated infotainment system', 'Enhanced safety technology'],
        sections: {
          performance:
            'The Explorer is powered by a 2.3L turbocharged engine that delivers 300 hp and 310 lb-ft of torque, paired with a smooth 10-speed automatic transmission.',
          interior:
            'The interior features high-quality materials, spacious seating, and a user-friendly infotainment system with Apple CarPlay and Android Auto.',
          exterior:
            'The exterior design is modern and aggressive, with available 20-inch wheels and a dual-panel moonroof.',
          safety:
            'Equipped with advanced safety features including lane keep assist, pre-collision warning, and rear cross-traffic alert.',
          features: 'Includes three-zone climate control, adaptive cruise control, and a rearview camera.',
          technology:
            'Offers a comprehensive infotainment system with satellite radio and mobile internet capabilities.',
          storage:
            'Cargo space is adequate, with 18.2 cu.ft. behind the third row and up to 87.8 cu.ft. with seats folded.',
          economy: 'Fuel economy is rated at 21 MPG city and 28 MPG highway, making it competitive in its class.',
          value: "While priced higher than some rivals, the Explorer's features and performance justify the investment."
        },
        competitors: [
          {
            name: 'Chevrolet Traverse',
            comparison: 'Offers similar seating capacity but may lack some of the advanced tech features.'
          },
          {
            name: 'Honda Pilot',
            comparison: 'Known for its reliability and spacious interior, but less powerful engine options.'
          }
        ],
        overallRating: 8,
        verdict:
          'The 2025 Ford Explorer Active is a well-rounded SUV that excels in performance, safety, and comfort, making it a solid choice for families.'
      })
    }
  ],
  task: async (_input) => {
    const result = await specsReviewUseCase.execute({
      vin: '1FMUK7DHXSGA27345',
      modelOverride: model
    })

    return JSON.stringify(result.data?.review)
  },
  scorers: [Factuality]
})

// const result = await specsReviewUseCase.execute({
//   type: 'specs-review',
//   input: { vin: '1FMUK7DHXSGA27345' },
//   modelOverride: smallOpenAiModel
// })

// return JSON.stringify(result.data?.review)

// paystubs have lower amount than whats on the credit application
// discrepancy between paystubs and credit application
// are there fields that are missing on the form?

// requirements for a deal are xyz
// is the deal meeting the requirements?
// if not, why not or whats missing?
