import { clickhouseClient, tryCatch } from '@/lib/utils'
import * as fs from 'fs/promises'
import * as path from 'path'

// Core interfaces
export interface VehicleImage {
  uid: string
  title: string | null
  type: 'img' | 'video'
  path: string
  thumb: string
  category: string[]
  description: string | null
  location: string | null
  codes: string | null
  index: number
  fullUrl: string
  damage?: DamageInfo
}

interface DamageInfo {
  section: string
  type: string
  severity: string
  value: string
  artCode?: {
    damageCode: string
    itemCode: string
    itemSubCode: string
    severityCode: string
  }
}

export interface ProcessedReport {
  vin: string
  images: VehicleImage[]
  mediaAssets?: string
  disclosureId?: string
  grade?: {
    value: number
    description: string
  }
}

// Fetch data from ClickHouse
async function queryDisclosureReportUrlsFromClickHouse(limit: number) {
  const client = clickhouseClient()
  try {
    const result = await client
      .query({
        query: `SELECT * FROM sources.conditionReports WHERE domain = 'inspectionreport.manheim.com' LIMIT { limit: UInt64 }`,
        query_params: { limit },
        format: 'JSONEachRow'
      })
      .then((rows) => rows.json())

    return result.map((row: any) => ({
      reportUrl: row.reportUrl,
      vin: row.vin,
      domain: row.domain
    }))
  } catch (error) {
    console.error('Error fetching from ClickHouse:', error)
    return []
  } finally {
    client.close()
  }
}

// Fetch image data from media assets
async function fetchImageData(mediaAssets: string) {
  const [result] = await tryCatch(
    fetch(`https://src.do/fyusion/images/${mediaAssets}`, {
      headers: { Authorization: `${process.env.SRC_DO_SECRET}` }
    }).then((res) => res.json().then((data) => data.data.data))
  )
  return result
}

// Fetch disclosure report data
async function fetchDisclosureReport(disclosureId: string) {
  const [result] = await tryCatch(
    fetch(`https://src.vin/manheim/disclosureReport/${disclosureId}`, {
      headers: { Authorization: `${process.env.SRC_DO_SECRET}` }
    }).then((res) => res.json())
  )

  if (!result?.data) return null

  const { data } = result
  return {
    grade: data.grade,
    inspectionSections: data.inspectionSections,
    mediaAssetsId: data.mediaAssets,
    vehicleDetails: data.vehicleDetails
  }
}

// Map damage info to images
function mapDamageToImages(images: VehicleImage[], inspectionSections: any[]): VehicleImage[] {
  // Define mapping between image codes and question IDs
  const codeToQuestionId: Record<string, string> = {
    '10': '330', // Driver's Front 3/4 -> Driver Fender
    '7': '370', // Back Left 3/4 -> Driver Quarter Panel
    '8': '570', // Passenger Back 3/4 -> Passenger Quarter
    '11': '590', // Passenger Side Profile -> Passenger Front Door
    '32': '430', // Roof -> Roof - Painted Roof Panel
    '34': '210', // Front Driver Undercarriage -> Active Visible Leaks
    '37': '210', // Rear Undercarriage -> Active Visible Leaks
    '40': '210', // Rear Passenger Undercarriage -> Active Visible Leaks
    '41': '210' // Front Engine Undercarriage -> Active Visible Leaks
  }

  // Build damage map from inspection sections using question IDs
  const damageMap: Record<string, DamageInfo> = {}

  // First, collect all damage info
  for (const section of inspectionSections) {
    for (const response of section.responses) {
      const questionId = response.question.id

      // Each response can have multiple answers
      for (const ans of response.answers || []) {
        const answer = ans.answer
        // Only consider answers with negative connotation
        if (answer.connotation !== undefined && answer.connotation < 0) {
          damageMap[questionId] = {
            section: section.name,
            type: response.question.buyerTranslation,
            severity: answer.value,
            value: answer.value,
            artCode: answer.metaData?.artCode
          }
        }
      }
    }
  }

  // Map damage to images using codes and mapping
  return images.map((img) => {
    if (img.codes) {
      const questionId = codeToQuestionId[img.codes]
      if (questionId && damageMap[questionId]) {
        img.damage = damageMap[questionId]
        // Add damages to category if not present
        if (!img.category.includes('damages')) {
          img.category.push('damages')
        }
      }
    }
    return img
  })
}

// Main processing function
export async function buildDisclosureReports() {
  const reports = await queryDisclosureReportUrlsFromClickHouse(100)
  const processedReports: ProcessedReport[] = []

  for (const report of reports) {
    // Get disclosure ID from URL
    const disclosureId = new URL(report.reportUrl).searchParams.get('disclosureid')
    if (!disclosureId) continue

    // Fetch report data
    const disclosureData = await fetchDisclosureReport(disclosureId)

    if (!disclosureData) continue

    // Fetch image data
    const mediaAssets = await fetchImageData(disclosureData.mediaAssetsId)

    if (!mediaAssets) continue

    // Process images
    const images: VehicleImage[] = mediaAssets.list.map((img: any) => ({
      uid: img.uid,
      title: img.title,
      type: img.type as 'img' | 'video',
      path: img.path,
      thumb: img.thumb,
      category: img.category,
      description: img.description,
      location: img.location,
      codes: img.codes,
      index: img.index,
      fullUrl: `${mediaAssets.path.replace(/\/$/, '')}/${img.path}`
    }))

    // Map damage to images
    const imagesWithDamage = mapDamageToImages(images, disclosureData.inspectionSections)

    // Create processed report
    const processedReport: ProcessedReport = {
      vin: disclosureData.vehicleDetails.vin,
      mediaAssets: disclosureData.mediaAssetsId,
      disclosureId,
      images: imagesWithDamage,
      grade: disclosureData.grade
    }

    processedReports.push(processedReport)
  }

  // Write to file
  try {
    const outputPath = path.join(process.cwd(), 'public', 'data', 'processed-reports.json')
    await fs.mkdir(path.dirname(outputPath), { recursive: true })
    await fs.writeFile(outputPath, JSON.stringify(processedReports, null, 2))
  } catch (error) {
    throw new Error('Error writing processed reports')
  }

  return processedReports
}
