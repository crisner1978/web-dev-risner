import { z } from 'zod'

export const ApplicationTitleRegistrationSchema = z.object({
  titlingStateCode: z.string().describe('The state code for titling the vehicle'),
  vehicle: z.object({
    vin: z.string().describe('The vehicle identification number'),
    make: z.string().describe('The manufacturer of the vehicle'),
    model: z.string().describe('The model of the vehicle'),
    year: z.string().describe('The year of the vehicle'),
    bodyStyle: z.string().describe('The body style of the vehicle'),
    color: z.string().describe('The color of the vehicle'),
    weight: z.string().describe('The weight of the vehicle'),
    type: z.enum(['NEW', 'USED']).describe('The type of the vehicle'),
    use: z.string().describe('The use of the vehicle'),
    odometer: z.string().describe('The odometer reading of the vehicle')
  }),
  owner: z.object({
    name: z.string().describe('The name of the owner'),
    address: z.string().describe('The address of the owner'),
    city: z.string().describe('The city of the owner'),
    state: z.string().describe('The state of the owner'),
    zip: z.string().describe('The zip code of the owner'),
    driversLicense: z.string().describe("The driver's license number of the owner"),
    email: z.string().describe('The email address of the owner')
  }),
  insurance: z.object({
    company: z.string().describe('The insurance company name'),
    policyNumber: z.string().describe('The insurance policy number'),
    expirationDate: z.string().describe('The policy expiration date')
  }),
  lienInfo: z.object({
    lender: z.string().describe('The lender of the lien'),
    address: z.string().describe('The address of the lien'),
    city: z.string().describe('The city of the lien'),
    state: z.string().describe('The state of the lien'),
    zip: z.string().describe('The zip code of the lien'),
    dateOfLoan: z.string().describe('The date of the loan')
  }),
  saleInfo: z.object({
    purchaseDate: z.string().describe('The date of purchase'),
    purchasePrice: z.string().describe('The purchase price of the vehicle'),
    salesTax: z.string().describe('The sales tax of the vehicle'),
    dealer: z.string().describe('The dealer that sold the vehicle'),
    dealerLicense: z.string().describe('The license of the dealer that sold the vehicle'),
    dealerAddress: z.object({
      street: z.string().describe('The street address of the dealer'),
      city: z.string().describe('The city of the dealer'),
      state: z.string().describe('The state of the dealer'),
      zip: z.string().describe('The zip code of the dealer')
    })
  })
})

export type ApplicationTitleRegistrationOutput = z.infer<typeof ApplicationTitleRegistrationSchema>
