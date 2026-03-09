
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATA_VIN_API_URL: string
      EDMUNDS_API_URL: string
      OPENAI_API_KEY: string
      SPECS_VIN_API_URL: string
    }
  }
}

export {}
