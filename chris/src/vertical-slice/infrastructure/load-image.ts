import fs from 'fs'
import path from 'path'
/**
 * Determines the MIME type based on the file extension.
 * @param extension - File extension (e.g., '.png', '.jpg').
 * @returns Corresponding MIME type as a string.
 */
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
  const file = new File([fs.readFileSync(image)], path.basename(image), { type: mimeType })
  return file
}
