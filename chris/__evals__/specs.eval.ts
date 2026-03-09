import { getAiInjection } from '@/vertical-slice/container'
import { smallOpenAiModel } from '@/vertical-slice/infrastructure/models'
import { JSONDiff } from 'autoevals'
import 'dotenv/config'
import { evalite } from 'evalite'

const specsReviewUseCase = getAiInjection('SPECS_REVIEW_USE_CASE')
const model = smallOpenAiModel
evalite('Vehicle Specs Generation', {
  data: async () => [
    {
      input: {
        vin: '1FMUK7DHXSGA27345'
      },
      expected: {
        specs: {
          year: 2025,
          make: 'Ford',
          model: 'Explorer',
          bodyStyle: 'SUV',
          trim: 'Active 4dr SUV (2.3L 4cyl Turbo 10A)',
          engine: '2.3L 4Cyl (300 hp / 310 lb-ft) Gas',
          transmission: 'Automatic',
          drivetrain: 'RWD',
          fuelEconomy: '21 city / 28 highway / 24 combined',
          dimensions: '198.8″L × 78.9″W × 69.9″H (119.1″ wheelbase, 7.9″ clearance)',
          weight: '0 lbs curb / 0 lbs payload',
          capacity: '7 seats, 18.2 cu.ft cargo, 67.8gal fuel',
          colors: [
            {
              name: 'Blue',
              hex: '#5E89B6'
            },
            {
              name: 'Silver',
              hex: '#C7CAD0'
            },
            {
              name: 'White',
              hex: '#E4E4E4'
            },
            {
              name: 'White',
              hex: '#FDFDFB'
            },
            {
              name: 'Black',
              hex: '#303030'
            },
            {
              name: 'Gray',
              hex: '#4F453E'
            }
          ]
        }
      }
    }
  ],
  task: async (input) => {
    const result = await specsReviewUseCase.execute({
      vin: input.vin,
      modelOverride: model
    })

    return { specs: result.data?.specs }
  },
  scorers: [JSONDiff]
})
