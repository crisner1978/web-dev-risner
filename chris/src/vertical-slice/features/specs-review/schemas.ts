import { z } from 'zod'
import { capitalize } from '@/lib/utils'

export const SpecsSchema = z.object({
  year: z.number().describe('The year of the vehicle'),
  make: z.string().describe('The manufacturer of the vehicle'),
  model: z.string().describe('The model of the vehicle'),
  bodyStyle: z.string().describe('The body style of the vehicle'),
  trim: z.string().describe('The trim level of the vehicle'),
  engine: z
    .object({
      displacement: z.string().describe('The displacement of the engine'),
      cylinders: z.number().describe('The number of cylinders in the engine'),
      horsepower: z.number().describe('The horsepower of the engine'),
      torque: z.number().describe('The torque of the engine'),
      type: z.string().describe('The type of engine')
    })
    .transform(
      ({ displacement, cylinders, horsepower, torque, type }) =>
        `${displacement.replace(' ', '')} ${cylinders}Cyl (${horsepower} hp / ${torque} lb-ft) ${capitalize(type)}`
    )
    .describe('The engine specifications of the vehicle'),
  transmission: z.enum(['Manual', 'Automatic']).describe('The transmission type of the vehicle'),
  drivetrain: z.enum(['2WD', '4WD', 'AWD', 'FWD', 'RWD']).describe('The drivetrain configuration of the vehicle'),
  fuelEconomy: z
    .object({
      city: z.number().describe('The city fuel economy of the vehicle'),
      highway: z.number().describe('The highway fuel economy of the vehicle'),
      combined: z.number().describe('The combined fuel economy of the vehicle')
    })
    .transform(
      ({ city, highway, combined }) =>
        `${String(city)} city / ${String(highway)} highway / ${String(combined)} combined`
    )
    .describe('The fuel economy of the vehicle'),
  dimensions: z
    .object({
      length: z.number().describe('The length of the vehicle'),
      width: z.number().describe('The width of the vehicle'),
      height: z.number().describe('The height of the vehicle'),
      wheelbase: z.number().describe('The wheelbase of the vehicle'),
      groundClearance: z.number().describe('The ground clearance of the vehicle')
    })
    .transform(
      ({ length, width, height, wheelbase, groundClearance }) =>
        `${length}″L × ${width}″W × ${height}″H (${wheelbase}″ wheelbase${
          groundClearance ? `, ${groundClearance}″ clearance` : ''
        })`
    )
    .describe('The dimensions of the vehicle'),
  weight: z
    .object({
      curb: z.number().describe('The curb weight of the vehicle'),
      payload: z.number().describe('The payload capacity of the vehicle')
    })
    .transform(({ curb, payload }) => `${curb} lbs curb / ${payload} lbs payload`)
    .describe('The weight of the vehicle'),
  capacity: z
    .object({
      seating: z.number().describe('The seating capacity of the vehicle'),
      cargo: z.number().describe('All seats in place, cargo volume'),
      fuel: z.number().describe('The fuel capacity of the vehicle')
    })
    .transform(({ seating, cargo, fuel }) => `${seating} seats, ${cargo} cu.ft cargo, ${fuel}gal fuel`),
  colors: z.array(z.object({ name: z.string(), hex: z.string() })).describe('The colors available for the vehicle')
})

export const ReviewSchema = z.object({
  summary: z.string().describe('Overall review summary'),
  pros: z.array(z.string().describe('List of positive aspects of the vehicle')),
  cons: z.array(z.string().describe('List of negative aspects of the vehicle')),
  newFeatures: z.array(z.string().describe('New features introduced in the latest model year')),
  sections: z.object({
    performance: z.string().describe('Detailed information on vehicle performance characteristics'),
    interior: z.string().describe('Interior features and design details'),
    exterior: z.string().describe('Exterior design and styling information'),
    safety: z.string().describe('Safety features and ratings'),
    features: z.string().describe('Technology and convenience features'),
    technology: z.string().describe('Advanced technology integration details'),
    storage: z.string().describe('Storage capacity and compartment information'),
    economy: z.string().describe('Fuel economy and running costs'),
    value: z.string().describe('Value proposition and long-term benefits')
  }),
  competitors: z.array(
    z.object({
      name: z.string().describe('Competitor vehicle name'),
      comparison: z.string().describe('Comparison with the reviewed vehicle')
    })
  ),
  overallRating: z.number().describe('Overall rating from 1 to 10'),
  verdict: z.string().describe('Final verdict')
})

export const SpecsReviewOutputSchema = z
  .object({
    specs: SpecsSchema,
    review: ReviewSchema
  })
  .describe('Specs review output schema')

export type SpecsReviewOutput = z.infer<typeof SpecsReviewOutputSchema>
