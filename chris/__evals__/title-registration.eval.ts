import { getInjection } from '@/di'
import { JSONDiff } from 'autoevals'
import 'dotenv/config'
import { evalite } from 'evalite'
import { readdirSync } from 'fs'
import { loadImage } from '@/vertical-slice/infrastructure/load-image'

evalite('Title Registration Application Review', {
  data: async () => {
    const files = readdirSync('./public/APP_TITLE_REG/')
    const images: File[] = files.map((file) => loadImage(`./public/APP_TITLE_REG/${file}`))

    return [
      {
        input: {
          content: {
            images: images
          }
        },
        expected: {
          titlingStateCode: 'MN',
          vehicle: {
            vin: '3GCUDEHL3NG668709',
            make: 'Chevrolet',
            model: 'Silverado 1500',
            year: '2022',
            bodyStyle: '4x4 4dr Crew Cab',
            color: 'Black',
            weight: '7100 lbs.',
            type: 'USED',
            use: 'PERSONAL',
            odometer: '12720'
          },
          owner: {
            name: 'Chris Warren Risner',
            address: '1726 Tejas Trl Unit B',
            city: 'Harker Heights',
            state: 'TX',
            zip: '76548',
            driversLicense: 'R256-78-110-0',
            email: 'crisner1978@gmail.com'
          },
          insurance: {
            company: 'USAA',
            policyNumber: '123456789',
            expirationDate: '06/01/2025'
          },
          lienInfo: {
            lender: 'Bank of America',
            address: '123 Bank of America St',
            city: 'Harker Heights',
            state: 'TX',
            zip: '76548',
            dateOfLoan: '01/13/2025'
          },
          saleInfo: {
            purchaseDate: '01/13/2025',
            purchasePrice: '40000',
            salesTax: '2600',
            dealer: 'Cloud Motors',
            dealerLicense: 'DT39808',
            dealerAddress: {
              street: '31467 125 1/2 St Ste 7',
              city: 'Princeton',
              state: 'MN',
              zip: '55371'
            }
          }
        }
      }
    ]
  },
  task: async (input) => {
    const registrationAnalysis = getInjection('REGISTRATION_ANALYSIS_SERVICE')
    const { result } = await registrationAnalysis(input.content.images)

    return result
  },
  scorers: [JSONDiff]
})
