import type { IRequest } from 'itty-router'

export interface AppRequest extends IRequest {
  params: { vin?: string; id?: string }
  seed?: number
}
