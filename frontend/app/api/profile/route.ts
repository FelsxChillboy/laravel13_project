
import prisma from '@/lib/prisma'
import { createAuthResponse, createNotFoundResponse, createErrorResponse } from '@/lib/auth'

export async function GET() {
  try {
    const profile = await prisma.profile.findFirst()

    if (!profile) {
      return createNotFoundResponse('Profil tidak ditemukan')
    }

    return createAuthResponse(profile)
  } catch {
    return createErrorResponse('Gagal mengambil data profil', 500)
  }
}
