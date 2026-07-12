import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import {
  getAuthUser,
  createAuthResponse,
  createErrorResponse,
  createUnauthorizedResponse,
  createForbiddenResponse,
} from '@/lib/auth'

export async function GET() {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const profile = await prisma.profile.findFirst({
      orderBy: { createdAt: 'desc' },
    })

    return createAuthResponse(profile || null)
  } catch (error) {
    console.error('Profile get error:', error)
    return createErrorResponse('Gagal mengambil data profil', 500)
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const body = await request.json()
    const {
      namaOrganisasi,
      visi,
      misi,
      sejarah,
      alamat,
      email,
      telepon,
      logo,
      favicon,
    } = body

    if (!namaOrganisasi || typeof namaOrganisasi !== 'string' || namaOrganisasi.trim().length === 0) {
      return createErrorResponse('Nama organisasi wajib diisi')
    }

    const existing = await prisma.profile.findFirst()

    if (existing) {
      const updated = await prisma.profile.update({
        where: { id: existing.id },
        data: {
          namaOrganisasi: namaOrganisasi.trim(),
          visi: visi !== undefined ? visi : existing.visi,
          misi: misi !== undefined ? misi : existing.misi,
          sejarah: sejarah !== undefined ? sejarah : existing.sejarah,
          alamat: alamat !== undefined ? alamat : existing.alamat,
          email: email !== undefined ? email : existing.email,
          telepon: telepon !== undefined ? telepon : existing.telepon,
          logo: logo !== undefined ? logo : existing.logo,
          favicon: favicon !== undefined ? favicon : existing.favicon,
        },
      })
      return createAuthResponse(updated)
    }

    const profile = await prisma.profile.create({
      data: {
        namaOrganisasi: namaOrganisasi.trim(),
        visi: visi || '',
        misi: misi || '',
        sejarah: sejarah || '',
        alamat: alamat || '',
        email: email || '',
        telepon: telepon || '',
        logo: logo || null,
        favicon: favicon || null,
      },
    })

    return createAuthResponse(profile, 201)
  } catch (error) {
    console.error('Profile upsert error:', error)
    return createErrorResponse('Gagal menyimpan data profil', 500)
  }
}
