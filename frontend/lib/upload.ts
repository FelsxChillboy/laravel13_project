import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

export async function saveFileLocally(
  file: File,
  subfolder: string
): Promise<string> {
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const ext = file.name.split('.').pop() || 'jpg'
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const folderPath = path.join(process.cwd(), 'public', 'uploads', subfolder)

  await mkdir(folderPath, { recursive: true })
  await writeFile(path.join(folderPath, filename), buffer)

  return `${subfolder}/${filename}`
}

export async function deleteFileLocally(filepath: string): Promise<void> {
  const { unlink } = await import('fs/promises')
  const fullPath = path.join(process.cwd(), 'public', 'uploads', filepath)
  try {
    await unlink(fullPath)
  } catch {
    // file not found, ignore
  }
}
