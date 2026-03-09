import type { ChatCompletionError } from './errors'

type LLMHeaders = {
  Authorization?: string
  Cookie?: string
  [key: string]: any
}

/**
 * HTTP methods supported by the API
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

/**
 * Base route definition type that all API routes extend
 *
 * @template TMethod - The HTTP method for this route
 * @template TPath - The path string for this route
 * @template TBody - The request body type, if applicable
 * @template TResponse - The response data type
 * @template TError - The possible error types that can be thrown
 */
export type BaseRoute<TMethod extends HttpMethod, TPath extends string, TBody = undefined, TResponse = undefined, TError = undefined> = {
  method: TMethod
  route: TPath
  body?: TBody
  headers: LLMHeaders
  response?: TResponse
  throws?: TError
}

/**
 * Convenience type for POST routes
 *
 * @template TPath - The path string for this route
 * @template TBody - The request body type
 * @template TResponse - The response data type
 * @template TError - The possible error types that can be thrown
 */
export type PostRoute<TPath extends string, TBody = undefined, TResponse = undefined, TError = undefined> = BaseRoute<
  'POST',
  TPath,
  TBody,
  TResponse,
  TError
>

type ToolAuthThrows = Extract<ChatCompletionError, { type: 'UNSUPPORTED_AUTH_SCHEME' | 'UNKNOWN_AUTH_SCHEME' }>
type ToolIdPath = `/tools/${string}`

export type ToolSetupRequest = PostRoute<
  ToolIdPath,
  {
    type: string
    fields: Record<string, any>
  },
  undefined,
  ToolAuthThrows
>

// Streaming ===============

export type DataUsageFrame = {
  timeToComplete: number
  cachedInputTokens: number
  inputTokens: number
  outputTokens: number
  reasoningTokens: number
  totalTokens: number
  tokensPerSecond: number
}
