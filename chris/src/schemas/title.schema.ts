import { z } from 'zod'

export const TitleOutputSchema = z.object({
  titleNumber: z.string().describe('The title number of the vehicle'),
  titleIssueDate: z.string().describe('The issue date of the title'),
  titlingStateCode: z.string().describe('The state code of the titling'),
  issuingCounty: z.string().describe('The county of the issuing title office'),
  issuingTitleOffice: z.number().describe('The issuing title office'),
  residentCounty: z.string().describe('The county of the resident'),
  vin: z.string().describe('The VIN of the vehicle'),
  year: z.number().describe('The year of the vehicle'),
  make: z.string().describe('The make of the vehicle'),
  model: z.string().describe('The model of the vehicle'),
  bodyStyle: z.string().describe('The body style of the vehicle'),
  mileage: z.number().describe('The mileage of the vehicle'),
  purchasePrice: z.string().describe('The purchase price of the vehicle'),
  exempt: z.string().describe('The exempt status of the vehicle'),
  evidence: z.string().describe('The evidence of the vehicle'),
  owners: z
    .array(
      z
        .object(
          {
            name: z.string().describe('The name of the owner'),
            address: z.string().describe('The address of the owner'),
            city: z.string().describe('The city of the owner'),
            state: z.string().describe('The state of the owner'),
            zip: z.string().describe('The zip code of the owner'),
            dealerOrLicenseNumber: z.string().describe('The dealer or license number of the owner')
          },
          { description: 'The owner of the vehicle' }
        )
        .nullable()
    )
    .nullable(),
  previousOwners: z
    .array(
      z
        .object(
          {
            name: z.string().describe('The name of the previous owner'),
            address: z.string().describe('The address of the previous owner'),
            city: z.string().describe('The city of the previous owner'),
            state: z.string().describe('The state of the previous owner'),
            zip: z.string().describe('The zip code of the previous owner'),
            dealerOrLicenseNumber: z.string().describe('The dealer or license number of the previous owner')
          },
          { description: 'The previous owner of the vehicle' }
        )
        .nullable()
    )
    .nullable(),
  buyer: z
    .object({
      name: z.string().describe('The name of the buyer'),
      address: z.string().describe('The address of the buyer'),
      city: z.string().describe('The city of the buyer'),
      state: z.string().describe('The state of the buyer'),
      zip: z.string().describe('The zip code of the buyer'),
      dealerOrLicenseNumber: z.string().describe('The dealer or license number of the buyer'),
      dateOfPurchase: z.string().describe('The date of purchase'),
      purchasePrice: z.string().describe('The purchase price of the vehicle'),
      odometerReading: z.number().describe('The odometer reading of the vehicle'),
      odometerReadingDescription: z.string().describe('The odometer reading description of the vehicle')
    })
    .nullable(),
  seller: z
    .object({
      name: z.string().describe('The name of the seller'),
      address: z.string().describe('The address of the seller'),
      city: z.string().describe('The city of the seller'),
      state: z.string().describe('The state of the seller'),
      zip: z.string().describe('The zip code of the seller'),
      dealerOrLicenseNumber: z.string().describe('The dealer or license number of the seller')
    })
    .nullable()
})

export type TitleOutput = z.infer<typeof TitleOutputSchema>
