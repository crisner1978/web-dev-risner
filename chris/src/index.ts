import { getInjection } from '@/di'
import { NotFoundError } from '@/lib/errors'
import { buildUrl } from '@/lib/utils'
import { middleware } from '@/middleware'
import { OrchestrationRequestSchema } from '@/schemas/orchestrator.schema'
import { buildDisclosureReports } from '@/services/disclosure-reports.service'
import type { AppRequest } from '@/types/common'
import 'dotenv/config'
import { readdirSync, readFileSync } from 'fs'
import { AutoRouter } from 'itty-router'
import path from 'path'

// Create router with middleware
const router = AutoRouter(middleware)

// Health check
router
  .get('/', (request: AppRequest) => {
    const url = new URL(request.url).origin
    return { status: 'ok', message: 'Hello from Drivly AI', version: '0.0.1', ...apiLinks(url) }
  })
  .post('/analyze', async (request) => {
    try {
      const contentType = request.headers.get('content-type') || ''
      let requestData = {}

      if (contentType.includes('multipart/form-data')) {
        const formData = await request.formData()
        const files = Array.from(formData)
          .filter(([_, value]) => value instanceof File)
          .map(([_, file]) => file as File)

        requestData = {
          ...(files.length > 0 && { files })
        }
      } else {
        // Assume JSON
        requestData = await request.json()
      }

      const validatedData = OrchestrationRequestSchema.parse(requestData)
      const orchestrator = getInjection('ORCHESTRATOR')

      // Check if the orchestrator can handle this request
      const canHandle = await orchestrator.canHandle(validatedData)
      if (!canHandle) throw new NotFoundError('Request cannot be handled by the orchestrator')

      return orchestrator.analyze(validatedData)
    } catch (error) {
      throw error
    }
  })
  .get('/analyze/:identifier?', async ({ params }: { params: { identifier: string } }) => {
    try {
      const { identifier } = params
      const isVin = /^[A-HJ-NPR-Z0-9]{17}$/i.test(identifier)

      const request = {
        ...(isVin ? { vin: identifier } : { id: identifier })
      }

      const validatedData = OrchestrationRequestSchema.parse(request)
      const orchestrator = getInjection('ORCHESTRATOR')

      // Check if the orchestrator can handle this request
      const canHandle = await orchestrator.canHandle(validatedData)
      if (!canHandle) throw new NotFoundError('Pass a VIN or ID to analyze')

      return orchestrator.analyze(validatedData)
    } catch (error) {
      throw error
    }
  })

  // Process disclosure reports
  .get('/process-reports', async () => {
    try {
      const reports = await buildDisclosureReports()
      return {
        status: 'success',
        count: reports.length,
        message: 'Reports processed and saved to /data/processed-reports.json'
      }
    } catch (error) {
      console.error('Error processing reports:', error)
      throw error
    }
  })
  // Analyze a specific processed report
  .get('/analyze-report/:vin', async (request) => {
    try {
      const { vin } = request.params
      // Read the processed reports file
      const reportsPath = path.join(process.cwd(), 'public/data/processed-reports.json')
      const reportsData = readFileSync(reportsPath, 'utf-8')
      const reports = JSON.parse(reportsData)

      // Find the specific report
      const report = reports.find((r: any) => r.vin === vin)
      if (!report) throw new NotFoundError('Report not found')

      const validatedData = { type: 'damage' as const, report }
      const orchestrator = getInjection('ORCHESTRATOR')

      // Check if the orchestrator can handle this request
      const canHandle = await orchestrator.canHandle(validatedData)
      if (!canHandle) throw new NotFoundError('Request cannot be handled by the orchestrator')

      return orchestrator.analyze(validatedData)
    } catch (error) {
      throw error
    }
  })
  .get('/analyze-title', async (request) => {
    try {
      const TITLE_TEST_DIRECTORY = './public/AI-IMAGE-EVALS/'
      const files = readdirSync(TITLE_TEST_DIRECTORY)
        .filter((file) => file.endsWith('.png') || file.endsWith('.jpg'))
        .map((file) => loadImage(path.join(TITLE_TEST_DIRECTORY, file)))

      const requestData = { type: 'title' as const, files }
      const validatedData = OrchestrationRequestSchema.parse(requestData)
      const orchestrator = getInjection('ORCHESTRATOR')

      // Check if the orchestrator can handle this request
      const canHandle = await orchestrator.canHandle(validatedData)
      if (!canHandle) throw new NotFoundError('Request cannot be handled by the orchestrator')

      return orchestrator.analyze(validatedData)
    } catch (error) {
      throw error
    }
  })

function apiLinks(url: string) {
  const links = router.routes.reduce<Record<string, any>>(
    (acc, route) => {
      const [method, _match, _handlers, path] = route
      if (!path) return acc

      const basePath = path.split('/:')[0]
      const cleanPath = basePath.replace('/', '')
      const lowerMethod = method.toLowerCase()

      if (!cleanPath) return acc

      acc[cleanPath] ??= {}

      acc[cleanPath][lowerMethod] = buildUrl(url, path)

      return acc
    },
    { self: url } as Record<string, any>
  )

  return { links }
}

const idleTimeout = Number(process.env.IDLE_TIMEOUT) || 30
console.log('Idle Timeout?', idleTimeout, typeof idleTimeout)

const server = Bun.serve({
  fetch: router.fetch,
  port: 3000,
  idleTimeout
})

console.log(`Itty Server running at http://localhost:${server.port}`)

export default router

function getMimeType(extension: string): string {
  switch (extension.toLowerCase()) {
    case '.png':
      return 'image/png'
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg'
    case '.gif':
      return 'image/gif'
    default:
      return 'application/octet-stream'
  }
}

export function loadImage(image: string) {
  const extension = path.extname(image)
  const mimeType = getMimeType(extension)
  const file = new File([readFileSync(image, { encoding: 'utf-8' })], path.basename(image), { type: mimeType })
  return file
}
