import { handleCatch } from '@/lib/utils'
import type { AppRequest } from '@/types/common'
import type { RequestHandler } from 'itty-router'
import { cors, withContent } from 'itty-router'

const withMissing: RequestHandler<AppRequest> = (request) => {
  return new Response(
    JSON.stringify({
      error: 'Not Found',
      message: `The requested resource '${request.url}' was not found on this server`,
      status: 404,
      path: new URL(request.url).pathname,
      method: request.method,
      timestamp: new Date().toISOString()
    }),
    {
      status: 404,
      headers: {
        'Content-Type': 'application/json'
      }
    }
  )
}

export const middleware = {
  before: [cors().preflight, withContent],
  catch: handleCatch,
  missing: withMissing,
  finally: [cors().corsify]
}
