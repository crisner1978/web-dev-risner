import { z } from 'zod'

const envSchema = z.object({
  CLICKHOUSE_URL: z.string(),
  CLICKHOUSE_USERNAME: z.string().default('default'),
  CLICKHOUSE_PASSWORD: z.string(),
  DATA_VIN_API_URL: z.string().default('https://data.vin'),
  EDMUNDS_API_URL: z.string().default('https://fetch.do/www.edmunds.com/mobilerest/mobile-rest-reviews'),
  OPENAI_API_KEY: z.string(),
  SPECS_VIN_API_URL: z.string().default('https://specs.vin'),
  SRC_DO_SECRET: z.string()
})

export const env = envSchema.parse(process.env)
