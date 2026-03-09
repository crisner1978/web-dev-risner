import { generateMock, GenerateMockOptions } from '@anatine/zod-mock'
import { faker } from '@faker-js/faker/locale/en'
import { z } from 'zod'

const STATES = [
  '',
  'AK',
  'AL',
  'AZ',
  'AR',
  'CA',
  'CO',
  'CT',
  'DE',
  'DC',
  'FL',
  'GA',
  'HI',
  'ID',
  'IL',
  'IN',
  'IA',
  'KS',
  'KY',
  'LA',
  'ME',
  'MD',
  'MA',
  'MI',
  'MN',
  'MS',
  'MO',
  'MT',
  'NE',
  'NV',
  'NH',
  'NJ',
  'NM',
  'NY',
  'NC',
  'ND',
  'OH',
  'OK',
  'OR',
  'PA',
  'RI',
  'SC',
  'SD',
  'TN',
  'TX',
  'UT',
  'VT',
  'VA',
  'WA',
  'WV',
  'WI',
  'WY'
] as const

const PHONE_TYPES = ['MOBILE', 'HOME', 'WORK'] as const
const RESIDENCE_TYPES = ['1', '3', '4'] as const
const EMPLOYMENT_STATUSES = [
  'Full Time',
  'Military',
  'Contract',
  'Part Time',
  'Temporary',
  'Seasonal',
  'Self-Employed',
  'Retired',
  'Not Applicable'
] as const
const ADDRESS_YEARS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] as const
const ADDRESS_MONTHS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'] as const
const INCOME_INTERVALS = ['MO'] as const
const LIEN_INDICATORS = ['Y', 'N'] as const
const VEHICLE_CONDITIONS = ['NEW', 'USED'] as const

const primaryBuyerSchema = z.object({
  firstName: z.string().min(1).max(30),
  middleName: z.string().min(1).max(2).toUpperCase(),
  lastName: z.string().min(1).max(30),
  phone: z.string().min(10).max(14),
  phoneType: z.enum(PHONE_TYPES).default('MOBILE'),
  email: z.string().email(),
  dateOfBirth: z.literal('08/23/2005'),
  ssn: z.number().int().min(100000000).max(999999999)
})

const primaryResidenceSchema = z.object({
  residenceTypeCode: z.enum(RESIDENCE_TYPES),
  addressLine1: z.string().min(1).max(200),
  addressLine2: z.string().min(1).max(200),
  city: z.string().min(1).max(30),
  state: z.enum(STATES),
  zipCode: z.string().length(5),
  addressYears: z.enum(ADDRESS_YEARS),
  addressMonths: z.enum(ADDRESS_MONTHS),
  rentMortgagePaymentAmount: z.number().min(500).max(3000000)
})

const licenseSchema = z.object({
  fullName: z.string().min(1).max(100),
  addressStreet: z.string().min(1).max(200),
  addressCity: z.string().min(1).max(30),
  addressState: z.enum(STATES),
  addressZip: z.string().length(5),
  licenseNumber: z.string().min(1).max(30),
  licenseState: z.enum(STATES)
})

const primaryEmploymentSchema = z.object({
  employmentStatusCode: z.enum(EMPLOYMENT_STATUSES),
  employerName: z.string().min(10).max(30),
  employerPhone: z.string().min(10).max(14),
  employmentTitle: z.string().min(1).max(30),
  timeOnJobYears: z.enum(ADDRESS_YEARS),
  timeOnJobMonths: z.enum(ADDRESS_MONTHS),
  incomeAmount: z.number().min(100).max(3000000)
})

const primaryOtherIncomeSchema = z.object({
  otherIncomeSourceCode: z.enum(['OTHCSTM']),
  otherIncomeAmount: z.number().min(100).max(3000000),
  otherIncomeSourceDescription: z.string().min(1).max(30),
  otherIncomeIntervalCode: z.enum(INCOME_INTERVALS)
})

const vehicleSchema = z.object({
  vin: z.enum(['1FTFW1RG5KFC85762']).default('1FTFW1RG5KFC85762'),
  make: z.string().min(1).max(30).default('Ford'),
  model: z.string().min(1).max(30).default('F-150'),
  year: z.number().min(2000).max(2023).default(2019),
  mileage: z.number().min(100).max(200000).default(30000),
  price: z.number().min(10000).max(200000),
  condition: z.enum(VEHICLE_CONDITIONS).default('USED'),
  cashDown: z.number().min(100).max(100000)
})

const primaryPrevResidenceSchema = z.object({
  prevAddressLine1: z.string().min(1).max(200),
  prevAddressLine2: z.string().min(1).max(200),
  prevCity: z.string().min(1).max(30),
  prevState: z.enum(STATES),
  prevZipCode: z
    .number()
    .min(10000)
    .max(99999)
    .transform((num) => num.toString()),
  prevAddressYears: z.enum(ADDRESS_YEARS),
  prevAddressMonths: z.enum(ADDRESS_MONTHS),
  prevRentMortgagePaymentAmount: z.number().min(500).max(3000000)
})

const primaryPrevEmploymentSchema = z.object({
  previousEmployerName: z.string().min(10).max(30),
  prevEmployerPhone: z.string().min(10).max(14),
  prevEmploymentTitle: z.string().min(1).max(30),
  prevTimeOnJobYears: z.enum(ADDRESS_YEARS),
  prevTimeOnJobMonths: z.enum(ADDRESS_MONTHS),
  prevIncomeAmount: z.number().min(100).max(3000000)
})

const tradeInSchema = z.object({
  vin: z.enum(['YV1LS5729V1356440']),
  make: z.string().min(1).max(30),
  model: z.string().min(3).max(30),
  year: z.number().min(2000).max(2023),
  tradeInValue: z.number().min(100).max(100000),
  lienIndicator: z.enum(LIEN_INDICATORS)
})

const tradeInTitleSchema = z.object({
  ownerName: z.string().min(1).max(100),
  address: z.string().min(1).max(200),
  city: z.string().min(1).max(30),
  state: z.enum(STATES),
  zipCode: z.string().length(5),
  titleNumber: z.string().min(1).max(30),
  titleState: z.enum(STATES),
  titleStatus: z.string().min(1).max(30)
})

export type MissingFieldsConfig = {
  primary?: Array<keyof z.infer<typeof primaryBuyerSchema>>
  residence?: Array<keyof z.infer<typeof primaryResidenceSchema>>
  license?: Array<keyof z.infer<typeof licenseSchema>>
  employment?: Array<keyof z.infer<typeof primaryEmploymentSchema>>
  other?: Array<keyof z.infer<typeof primaryOtherIncomeSchema>>
  car?: Array<keyof z.infer<typeof vehicleSchema>>
}

export type MismatchConfig = {
  mismatchLicenseInfo?: boolean
  mismatchAddressInfo?: boolean
  mismatchTitleName?: boolean
}

export type HistoryConfig = {
  incompleteEmploymentHistory?: boolean
  incompleteResidenceHistory?: boolean
}

export type DealVariation = {
  withTradeIn?: boolean
  missingFields?: MissingFieldsConfig
  mismatchFields?: MismatchConfig
  incompleteHistory?: HistoryConfig
}

const generatePersonInfo = () => {
  const firstName = faker.person.firstName()
  const lastName = faker.person.lastName()
  const middleName = faker.person.middleName().toUpperCase().slice(0, 1)
  return {
    firstName,
    lastName,
    middleName,
    ssn: faker.number.int({ min: 100000000, max: 999999999 }),
    phone: faker.helpers.replaceSymbols('###-###-####'),
    email: faker.internet.email({ firstName, lastName })
  }
}

const generateAddressInfo = () => {
  const state = faker.location.state({ abbreviated: true }) as (typeof STATES)[number]
  return {
    addressLine1: faker.location.streetAddress(),
    addressLine2: faker.location.secondaryAddress(),
    city: faker.location.city(),
    state,
    zipCode: faker.location.zipCode('#####')
  }
}

const dataFactory =
  <T extends z.ZodTypeAny>(schema: T) =>
  (overrides?: Partial<z.infer<T>>, options?: GenerateMockOptions): z.infer<T> => ({
    ...generateMock(schema, options),
    ...overrides
  })

const removeFields = <T extends Record<string, any>>(obj: T, fields?: Array<keyof T>): T => {
  if (!fields?.length) return obj
  const newObj = { ...obj }
  fields.forEach((field) => delete newObj[field])
  return newObj as T
}

const factories = {
  primary: dataFactory(primaryBuyerSchema),
  residence: dataFactory(primaryResidenceSchema),
  license: dataFactory(licenseSchema),
  employment: dataFactory(primaryEmploymentSchema),
  other: dataFactory(primaryOtherIncomeSchema),
  vehicle: dataFactory(vehicleSchema),
  prevResidence: dataFactory(primaryPrevResidenceSchema),
  prevEmployment: dataFactory(primaryPrevEmploymentSchema),
  tradeIn: dataFactory(tradeInSchema),
  tradeInTitle: dataFactory(tradeInTitleSchema)
}

export const getPrimaryDeal = (opts: DealVariation = {}) => {
  const personInfo = generatePersonInfo()
  const addressInfo = generateAddressInfo()
  const titlePersonInfo = opts.mismatchFields?.mismatchTitleName ? generatePersonInfo() : personInfo

  let primary = factories.primary(
    {
      ...personInfo,
      phoneType: 'MOBILE',
      dateOfBirth: '08/23/2005'
    },
    { seed: 1 }
  )

  const shouldHaveShortResidenceHistory = opts.incompleteHistory?.incompleteResidenceHistory
  let residence = factories.residence(
    {
      ...addressInfo,
      residenceTypeCode: '1',
      addressYears: shouldHaveShortResidenceHistory ? '1' : '5',
      addressMonths: '0',
      rentMortgagePaymentAmount: faker.number.int({ min: 1000, max: 5000 })
    },
    { seed: 1 }
  )

  const mismatchedInfo = opts.mismatchFields?.mismatchLicenseInfo ? generatePersonInfo() : personInfo
  const mismatchedAddress = opts.mismatchFields?.mismatchAddressInfo ? generateAddressInfo() : addressInfo

  let license = factories.license(
    {
      fullName: `${mismatchedInfo.firstName} ${mismatchedInfo.middleName} ${mismatchedInfo.lastName}`,
      addressStreet: mismatchedAddress.addressLine1,
      addressCity: mismatchedAddress.city,
      addressState: mismatchedAddress.state,
      addressZip: mismatchedAddress.zipCode,
      licenseNumber: faker.helpers.replaceSymbols('?#####-####').toUpperCase(),
      licenseState: mismatchedAddress.state
    },
    { seed: 1 }
  )

  const shouldHaveShortEmploymentHistory = opts.incompleteHistory?.incompleteEmploymentHistory
  let employment = factories.employment(
    {
      employmentStatusCode: 'Full Time',
      employerName: faker.company.name().substring(0, 29),
      employerPhone: faker.helpers.replaceSymbols('###-###-####'),
      employmentTitle: faker.person.jobTitle().substring(0, 29),
      timeOnJobYears: shouldHaveShortEmploymentHistory ? '1' : '3',
      timeOnJobMonths: '6',
      incomeAmount: faker.number.int({ min: 50000, max: 150000 })
    },
    { seed: 1 }
  )

  let other = factories.other(
    {
      otherIncomeSourceCode: 'OTHCSTM',
      otherIncomeAmount: faker.number.int({ min: 12000, max: 36000 }),
      otherIncomeSourceDescription: 'Investment Income',
      otherIncomeIntervalCode: 'MO'
    },
    { seed: 1 }
  )

  let car = factories.vehicle(
    {
      price: faker.number.int({ min: 10000, max: 200000 }),
      cashDown: faker.number.int({ min: 100, max: 100000 })
    },
    { seed: 1 }
  )

  if (opts.missingFields) {
    primary = removeFields(primary, opts.missingFields.primary)
    residence = removeFields(residence, opts.missingFields.residence)
    license = removeFields(license, opts.missingFields.license)
    employment = removeFields(employment, opts.missingFields.employment)
    other = removeFields(other, opts.missingFields.other)
    car = removeFields(car, opts.missingFields.car)
  }

  const prevResidence =
    Number(residence.addressYears) < 2 && !shouldHaveShortResidenceHistory
      ? factories.prevResidence(
          {
            prevAddressLine1: faker.location.streetAddress(),
            prevAddressLine2: faker.location.secondaryAddress(),
            prevCity: faker.location.city(),
            prevState: faker.location.state({ abbreviated: true }) as (typeof STATES)[number],
            prevZipCode: faker.location.zipCode('#####'),
            prevAddressYears: '3' as const,
            prevAddressMonths: '0' as const,
            prevRentMortgagePaymentAmount: faker.number.int({ min: 1000, max: 5000 })
          },
          { seed: 1 }
        )
      : undefined

  const prevEmployment =
    Number(employment.timeOnJobYears) < 2 && !shouldHaveShortEmploymentHistory
      ? factories.prevEmployment(
          {
            previousEmployerName: faker.company.name().substring(0, 29),
            prevEmploymentTitle: faker.person.jobTitle().substring(0, 29),
            prevEmployerPhone: faker.helpers.replaceSymbols('###-###-####'),
            prevTimeOnJobYears: '2',
            prevTimeOnJobMonths: '0',
            prevIncomeAmount: faker.number.int({ min: 40000, max: 120000 })
          },
          { seed: 1 }
        )
      : undefined

  let [tradeIn, tradeInTitle] = opts.withTradeIn
    ? [
        factories.tradeIn(
          {
            make: faker.vehicle.manufacturer(),
            model: faker.vehicle.model(),
            year: faker.number.int({ min: 2015, max: 2022 }),
            tradeInValue: faker.number.int({ min: 5000, max: 30000 }),
            lienIndicator: 'N'
          },
          { seed: 1 }
        ),
        factories.tradeInTitle(
          {
            ownerName: `${titlePersonInfo.firstName} ${titlePersonInfo.middleName} ${titlePersonInfo.lastName}`,
            address: addressInfo.addressLine1,
            city: addressInfo.city,
            state: addressInfo.state,
            zipCode: addressInfo.zipCode,
            titleNumber: faker.helpers.replaceSymbols('?#####-####').toUpperCase(),
            titleState: addressInfo.state,
            titleStatus: 'CLEAN'
          },
          { seed: 1 }
        )
      ]
    : [undefined, undefined]

  // If we have missing fields for the trade-in car, apply them to both primary car and trade-in
  if (opts.withTradeIn && opts.missingFields?.car) {
    car = removeFields(car, opts.missingFields.car)
    // Only remove fields that exist in the trade-in schema
    const tradeInFields = opts.missingFields.car.filter((field) =>
      ['make', 'model', 'year'].includes(field as string)
    ) as Array<keyof z.infer<typeof tradeInSchema>>
    if (tradeInFields.length > 0) {
      tradeIn = removeFields(tradeIn!, tradeInFields)
    }
  }

  return {
    primary,
    residence,
    license,
    employment,
    other,
    car,
    prevResidence,
    prevEmployment,
    tradeIn,
    tradeInTitle
  }
}

export type PrimaryDeal = Awaited<ReturnType<typeof getPrimaryDeal>>

export type DealType = 'COMPLETE' | 'MISSING_FIELDS' | 'MISMATCHED_FIELDS' | 'INCOMPLETE_HISTORY' | 'WITH_TRADE_IN'

const DEAL_WEIGHTS: Record<DealType, number> = {
  COMPLETE: 0.3,
  MISSING_FIELDS: 0.3,
  MISMATCHED_FIELDS: 0.2,
  INCOMPLETE_HISTORY: 0.1,
  WITH_TRADE_IN: 0.1
}

export type SectionKeys = keyof MissingFieldsConfig

const POSSIBLE_MISSING_FIELDS = {
  primary: ['firstName', 'lastName', 'middleName', 'phone', 'phoneType', 'email', 'dateOfBirth', 'ssn'] as const,
  residence: [
    'addressLine1',
    'city',
    'state',
    'zipCode',
    'residenceTypeCode',
    'addressYears',
    'addressMonths',
    'rentMortgagePaymentAmount'
  ] as const,
  license: [
    'fullName',
    'addressStreet',
    'addressCity',
    'addressState',
    'addressZip',
    'licenseNumber',
    'licenseState'
  ] as const,
  employment: [
    'employmentStatusCode',
    'employerName',
    'employerPhone',
    'employmentTitle',
    'timeOnJobYears',
    'timeOnJobMonths',
    'incomeAmount'
  ] as const,
  car: ['vin', 'make', 'model', 'year', 'mileage', 'price', 'condition', 'cashDown'] as const
} as const

// Type-safe functions for each section
function getRandomPrimaryField(): keyof z.infer<typeof primaryBuyerSchema> {
  return faker.helpers.arrayElement(POSSIBLE_MISSING_FIELDS.primary)
}

function getRandomResidenceField(): keyof z.infer<typeof primaryResidenceSchema> {
  return faker.helpers.arrayElement(POSSIBLE_MISSING_FIELDS.residence)
}

function getRandomLicenseField(): keyof z.infer<typeof licenseSchema> {
  return faker.helpers.arrayElement(POSSIBLE_MISSING_FIELDS.license)
}

function getRandomEmploymentField(): keyof z.infer<typeof primaryEmploymentSchema> {
  return faker.helpers.arrayElement(POSSIBLE_MISSING_FIELDS.employment)
}

function getRandomCarField(): keyof z.infer<typeof vehicleSchema> {
  return faker.helpers.arrayElement(POSSIBLE_MISSING_FIELDS.car)
}

export type GeneratedDeal = {
  config: DealVariation
  deal: PrimaryDeal
  expected: 'complete' | 'incomplete' | 'mismatched'
}

type DealGenerator = {
  config: DealVariation
  expected: 'complete' | 'incomplete' | 'mismatched'
}

function generateCompleteDeal(): DealGenerator {
  return {
    config: {},
    expected: 'complete'
  }
}

function generateMissingFieldsDeal(): DealGenerator {
  // Ensure at least one field is missing
  const sections = ['primary', 'residence', 'license', 'employment', 'car'] as const
  const selectedSection = faker.helpers.arrayElement(sections)

  // Get multiple fields for the selected section
  const getFieldsForSection = (section: (typeof sections)[number]) => {
    const numFields = faker.number.int({ min: 1, max: 3 }) // Get 1-3 fields
    const fields = new Set<string>()

    // Special handling for employment and residence to avoid removing years if we want to test history
    const shouldTestHistory = Math.random() > 0.7 // 30% chance to test history requirements

    while (fields.size < numFields) {
      switch (section) {
        case 'primary':
          fields.add(getRandomPrimaryField())
          break
        case 'residence': {
          const field = getRandomResidenceField()
          // Don't remove addressYears if we want to test history
          if (shouldTestHistory && field === 'addressYears') {
            continue
          }
          fields.add(field)
          break
        }
        case 'employment': {
          const field = getRandomEmploymentField()
          // Don't remove timeOnJobYears if we want to test history
          if (shouldTestHistory && field === 'timeOnJobYears') {
            continue
          }
          fields.add(field)
          break
        }
        case 'license':
          fields.add(getRandomLicenseField())
          break
        case 'car':
          fields.add(getRandomCarField())
          break
      }
    }
    return Array.from(fields) as Array<
      | keyof z.infer<typeof primaryBuyerSchema>
      | keyof z.infer<typeof primaryResidenceSchema>
      | keyof z.infer<typeof licenseSchema>
      | keyof z.infer<typeof primaryEmploymentSchema>
      | keyof z.infer<typeof vehicleSchema>
    >
  }

  const config: DealVariation = {
    missingFields: {
      primary:
        selectedSection === 'primary'
          ? (getFieldsForSection('primary') as Array<keyof z.infer<typeof primaryBuyerSchema>>)
          : undefined,
      residence:
        selectedSection === 'residence'
          ? (getFieldsForSection('residence') as Array<keyof z.infer<typeof primaryResidenceSchema>>)
          : undefined,
      license:
        selectedSection === 'license'
          ? (getFieldsForSection('license') as Array<keyof z.infer<typeof licenseSchema>>)
          : undefined,
      employment:
        selectedSection === 'employment'
          ? (getFieldsForSection('employment') as Array<keyof z.infer<typeof primaryEmploymentSchema>>)
          : undefined,
      car:
        selectedSection === 'car'
          ? (getFieldsForSection('car') as Array<keyof z.infer<typeof vehicleSchema>>)
          : undefined
    }
  }

  // Optionally add more missing fields with 50% chance for each remaining section
  sections.forEach((section) => {
    if (section !== selectedSection && Math.random() > 0.5) {
      switch (section) {
        case 'primary':
          config.missingFields!.primary = getFieldsForSection('primary') as Array<
            keyof z.infer<typeof primaryBuyerSchema>
          >
          break
        case 'residence':
          config.missingFields!.residence = getFieldsForSection('residence') as Array<
            keyof z.infer<typeof primaryResidenceSchema>
          >
          break
        case 'license':
          config.missingFields!.license = getFieldsForSection('license') as Array<keyof z.infer<typeof licenseSchema>>
          break
        case 'employment':
          config.missingFields!.employment = getFieldsForSection('employment') as Array<
            keyof z.infer<typeof primaryEmploymentSchema>
          >
          break
        case 'car':
          config.missingFields!.car = getFieldsForSection('car') as Array<keyof z.infer<typeof vehicleSchema>>
          break
      }
    }
  })

  // Special case: Sometimes test missing history requirements
  if (Math.random() > 0.7) {
    config.incompleteHistory = {
      incompleteEmploymentHistory: Math.random() > 0.5,
      incompleteResidenceHistory: Math.random() > 0.5
    }
  }

  return { config, expected: 'incomplete' }
}

function generateMismatchedFieldsDeal(): DealGenerator {
  const mismatchType = faker.helpers.arrayElement(['license', 'address', 'title']) as 'license' | 'address' | 'title'

  const config: DealVariation = {
    mismatchFields: {
      mismatchLicenseInfo: mismatchType === 'license',
      mismatchAddressInfo: mismatchType === 'address',
      mismatchTitleName: mismatchType === 'title'
    }
  }

  // If we're testing title mismatch, we need trade-in
  if (mismatchType === 'title') {
    config.withTradeIn = true
  }

  // Optionally add more mismatches with 30% chance
  if (mismatchType !== 'license' && Math.random() > 0.7) config.mismatchFields!.mismatchLicenseInfo = true
  if (mismatchType !== 'address' && Math.random() > 0.7) config.mismatchFields!.mismatchAddressInfo = true
  if (mismatchType !== 'title' && Math.random() > 0.7) {
    config.mismatchFields!.mismatchTitleName = true
    config.withTradeIn = true
  }

  return { config, expected: 'mismatched' }
}

function generateIncompleteHistoryDeal(): DealGenerator {
  const historyType = faker.helpers.arrayElement(['employment', 'residence']) as 'employment' | 'residence'

  const config: DealVariation = {
    incompleteHistory: {
      incompleteEmploymentHistory: historyType === 'employment',
      incompleteResidenceHistory: historyType === 'residence'
    }
  }

  // Optionally make the other history incomplete with 30% chance
  if (historyType === 'employment' && Math.random() > 0.7) {
    config.incompleteHistory!.incompleteResidenceHistory = true
  } else if (historyType === 'residence' && Math.random() > 0.7) {
    config.incompleteHistory!.incompleteEmploymentHistory = true
  }

  return { config, expected: 'incomplete' }
}

function generateTradeInDeal(): DealGenerator {
  const config: DealVariation = { withTradeIn: true }
  let expected: 'complete' | 'incomplete' | 'mismatched' = 'complete'

  // 70% chance of having some issue with the trade-in
  if (Math.random() > 0.3) {
    if (Math.random() > 0.5) {
      // Mismatched title name
      config.mismatchFields = {
        mismatchTitleName: true
      }
      expected = 'mismatched'
    } else {
      // Missing trade-in fields
      const tradeInFields: Array<keyof z.infer<typeof vehicleSchema>> = ['vin', 'make', 'model']
      config.missingFields = {
        car: tradeInFields
      }
      expected = 'incomplete'
    }
  }

  return { config, expected }
}

export const generateRandomDeals = (count: number = 100): GeneratedDeal[] => {
  const deals: GeneratedDeal[] = []

  for (let i = 0; i < count; i++) {
    const rand = Math.random()
    let dealGenerator: DealGenerator

    if (rand < DEAL_WEIGHTS.COMPLETE) {
      dealGenerator = generateCompleteDeal()
    } else if (rand < DEAL_WEIGHTS.COMPLETE + DEAL_WEIGHTS.MISSING_FIELDS) {
      dealGenerator = generateMissingFieldsDeal()
    } else if (rand < DEAL_WEIGHTS.COMPLETE + DEAL_WEIGHTS.MISSING_FIELDS + DEAL_WEIGHTS.MISMATCHED_FIELDS) {
      dealGenerator = generateMismatchedFieldsDeal()
    } else if (
      rand <
      DEAL_WEIGHTS.COMPLETE +
        DEAL_WEIGHTS.MISSING_FIELDS +
        DEAL_WEIGHTS.MISMATCHED_FIELDS +
        DEAL_WEIGHTS.INCOMPLETE_HISTORY
    ) {
      dealGenerator = generateIncompleteHistoryDeal()
    } else {
      dealGenerator = generateTradeInDeal()
    }

    const deal = getPrimaryDeal(dealGenerator.config)
    deals.push({ config: dealGenerator.config, deal, expected: dealGenerator.expected })
  }

  return deals
}

// Export the function for use in tests
export { generateRandomDeals as generateDeals }
export const testCases = generateRandomDeals(100)
