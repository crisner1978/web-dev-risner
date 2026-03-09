export const ERROR_CONFIG = {
  AI_GENERATION_ERROR: 'AI_GENERATION_ERROR',
  API_ERROR: 'API_ERROR',
  NOT_FOUND_ERROR: 'NOT_FOUND_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  ZSA_ERROR: 'ZSA_ERROR',
} as const

export abstract class BaseError extends Error {
  constructor(message: string, public status: number = 500, public code: string = 'UNKNOWN_ERROR') {
    super(message)
    Object.setPrototypeOf(this, new.target.prototype)
    this.name = this.constructor.name
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor)
    }
  }

  toJSON() {
    return {
      message: this.message,
      status: this.status,
      code: this.code,
      name: this.name,
    }
  }
}

export class AIGenerationError extends BaseError {
  constructor(message: string) {
    super(message, 500, 'AI_GENERATION_ERROR')
  }
}

export class APIError extends BaseError {
  constructor(message: string, status: number = 503) {
    super(message, status, 'API_ERROR')
  }
}

export class ValidationError extends BaseError {
  constructor(message: string) {
    super(message, 400, 'VALIDATION_ERROR')
  }
}

export class NotFoundError extends BaseError {
  constructor(resource: string) {
    super(`${resource} not found`, 404, 'NOT_FOUND_ERROR')
  }
}

export class ZSAError extends BaseError {
  constructor(message: string) {
    super(message, 500, 'ZSA_ERROR')
  }
}

type ErrorConstructor = new (...args: any[]) => BaseError

export const errorClassMap: Record<keyof typeof ERROR_CONFIG, ErrorConstructor> = {
  [ERROR_CONFIG.API_ERROR]: APIError,
  [ERROR_CONFIG.VALIDATION_ERROR]: ValidationError,
  [ERROR_CONFIG.AI_GENERATION_ERROR]: AIGenerationError,
  [ERROR_CONFIG.NOT_FOUND_ERROR]: NotFoundError,
  [ERROR_CONFIG.ZSA_ERROR]: ZSAError,
}

/**
 * Throws a custom error based on the provided ErrorType.
 *
 * @param type - The type of error to throw.
 * @param args - Arguments to pass to the error constructor.
 * @throws {BaseError} - Throws an instance of a class extending BaseError.
 */
export function throwError<T extends keyof typeof ERROR_CONFIG>(
  type: T,
  ...args: ConstructorParameters<(typeof errorClassMap)[T]>
): never {
  const ErrorClass = errorClassMap[type] || BaseError
  throw new ErrorClass(...args)
}
