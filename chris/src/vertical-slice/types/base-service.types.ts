import { Prettify, StrictOmit } from './helper.types'

export interface SpecsResponse {
  vehicle: Vehicle
  specs: Specs
}

export interface DataVinResponse {
  vin?: string
  vinValid?: boolean
  wmi?: string
  origin?: string
  squishVin?: string
  checkDigit?: string
  checksum?: boolean
  type?: string
  make?: string
  model?: string
  trim?: string
  style?: string
  vehicle?: Vehicle
}

export interface Vehicle {
  vin?: string
  year?: number
  make?: string
  model?: string
  manufacturer?: string
}

export type ReviewParams = Prettify<StrictOmit<Vehicle, 'manufacturer'> & Pick<DataVinResponse, 'style'>>

export type Specs = {
  name: string
  price: Price
  totalSeating: number
  color: Color
  features: SpecsFeatures
  orderedFeatures: OrderedFeature[]
  edmundsTypeCategories: EdmundsTypeCategories
  styleAttributes: StyleAttributes
}

export type Color = {
  exterior: ColorCodeName[]
  interior: ColorCodeName[]
}

export type ColorCodeName = {
  name: string
  rgb: string
}

export type EdmundsTypeCategories = {
  crossover: Crossover
  suv: Crossover
}

export type Crossover = {
  id: number
  name: string
}

export type SpecsFeatures = {
  powerFeature: PowerFeature
  mechanicalOptions: MechanicalOptions
  rearseats: Rearseats
  warranty: Warranty
  measurements: Measurements
  comfortConvenience: { [key: string]: boolean }
  exteriorOptions: { [key: string]: boolean }
  driveTrain: DriveTrain
  suspension: Suspension
  instrumentation: Instrumentation
  inCarEntertainment: InCarEntertainment
  frontseats: Frontseats
  packages: { [key: string]: boolean }
  fuel: Fuel
  telematics: Telematics
  safety: { [key: string]: boolean }
  tiresAndWheels: TiresAndWheels
  engine: Engine
  interiorOptions: InteriorOptions
}

export type DriveTrain = {
  driveType: string
  centerLimitedSlipDifferential: boolean
  transmission: string
}

export type Engine = {
  torque: string
  baseEngineSize: string
  horsepower: string
  valves: string
  baseEngineType: string
  directInjection: boolean
  valveTiming: string
  cylinders: string
  camType: string
}

export type Frontseats = {
  frontHeadRoom: string
  premiumCloth: boolean
  bucketFrontSeats: boolean
  the4WayManualPassengerSeatAdjustment: boolean
  heightAdjustableDriverSeat: boolean
  frontShoulderRoom: string
  driverSeatWithPowerAdjustableLumbarSupport: boolean
  the8WayPowerDriverSeat: boolean
  frontLegRoom: string
  frontHipRoom: string
}

export type Fuel = {
  epaCombinedMpg: string
  epaCityHighwayMpg: string
  rangeInMilesCityHwy: string
  fuelTankCapacity: string
  fuelType: string
}

export type InCarEntertainment = Record<string, string>

export type Instrumentation = {
  clock: boolean
  compass: boolean
  externalTemperatureDisplay: boolean
  tripComputer: boolean
  tachometer: boolean
}

export type InteriorOptions = Record<string, string>

export type Measurements = {
  maximumCargoCapacity: string
  countryOfFinalAssembly: string
  wheelbase: string
  curbWeight: string
  grossWeight: string
  cargoCapacityAllSeatsInPlace: string
  maximumPayload: string
  length: string
  maximumTowingCapacity: string
  turningCircle: string
  height: string
  overallWidthWithoutMirrors: string
}

export type MechanicalOptions = Record<string, boolean>

export type PowerFeature = Record<string, boolean>

export type Rearseats = Record<string, string | boolean>

export type Suspension = Record<string, boolean>

export type Telematics = Record<string, boolean>

export type TiresAndWheels = Record<string, boolean>

export type Warranty = {
  basic: string
  drivetrain: string
  freeMaintenance: string
  rust: string
  roadsideAssistance: string
}

export type OrderedFeature = {
  category: string
  categoryGroup: string
  features: OrderedFeatureFeatures
}

export type OrderedFeatureFeatures = Record<string, string | boolean>

export type RoadsideAssistance = boolean | string

export type Price = {
  baseMsrp: number
  baseInvoice: number
}

export type StyleAttributes = {
  truck: boolean
  electric: boolean
  pluginElectric: boolean
}
