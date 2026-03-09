import { ERROR_CONFIG } from '@/config/constants'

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
      name: this.name
    }
  }
}

export class AIGenerationError extends BaseError {
  constructor(message: string, status: number = 500) {
    super(message, status, 'AI_GENERATION_ERROR')
  }
}

export class APIError extends BaseError {
  constructor(message: string, status: number = 503) {
    super(message, status, 'API_ERROR')
  }
}

export class DocumentClassificationError extends BaseError {
  constructor(message: string, status: number = 400) {
    super(message, status, 'DOCUMENT_CLASSIFICATION_ERROR')
  }
}
export class NotFoundError extends BaseError {
  constructor(resource: string, status: number = 404) {
    super(`${resource} not found`, status, 'NOT_FOUND_ERROR')
  }
}

export class ValidationError extends BaseError {
  constructor(message: string, status: number = 400) {
    super(message, status, 'VALIDATION_ERROR')
  }
}

type ErrorConstructor = new (...args: any[]) => BaseError

export const errorClassMap: Record<keyof typeof ERROR_CONFIG, ErrorConstructor> = {
  [ERROR_CONFIG.API_ERROR]: APIError,
  [ERROR_CONFIG.DOCUMENT_CLASSIFICATION_ERROR]: DocumentClassificationError,
  [ERROR_CONFIG.VALIDATION_ERROR]: ValidationError,
  [ERROR_CONFIG.AI_GENERATION_ERROR]: AIGenerationError,
  [ERROR_CONFIG.NOT_FOUND_ERROR]: NotFoundError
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
