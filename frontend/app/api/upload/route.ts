import { NextRequest } from 'next/server'
import { getAuthUser, createAuthResponse, createErrorResponse, createForbiddenResponse, createUnauthorizedResponse } from '@/lib/auth'
import { saveFileLocally } from '@/lib/upload'

export async function POST(request: NextRequest) {
  const user = await getAuthUser()
  if (!user) return createUnauthorizedResponse()
  if (user.role !== 'ADMIN') return createForbiddenResponse()

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const folder = (formData.get('folder') as string) || 'misc'

    if (!file) {
      return createErrorResponse('File tidak ditemukan')
    }

    if (file.size > 2 * 1024 * 1024) {
      return createErrorResponse('File maksimal 2MB')
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (!allowedTypes.includes(file.type)) {
      return createErrorResponse('Tipe file harus JPG, PNG, WebP, atau GIF')
    }

    const filepath = await saveFileLocally(file, folder)

    return createAuthResponse({ url: `/uploads/${filepath}`, path: filepath }, 201)
  } catch (error) {
    console.error('Upload error:', error)
    return createErrorResponse('Gagal upload file', 500)
  }
}
