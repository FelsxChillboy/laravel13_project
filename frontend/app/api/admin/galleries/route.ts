import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import {
  getAuthUser,
  createAuthResponse,
  createErrorResponse,
  createUnauthorizedResponse,
  createForbiddenResponse,
} from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const { searchParams } = new URL(request.url)
    const pageParam = searchParams.get('page')
    const page = Math.max(parseInt(pageParam || '1', 10), 1)
    const perPage = 12
    const skip = (page - 1) * perPage

    const [data, total] = await Promise.all([
      prisma.gallery.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        skip,
        take: perPage,
      }),
      prisma.gallery.count({
        where: { deletedAt: null },
      }),
    ])

    const lastPage = Math.ceil(total / perPage)

    return createAuthResponse({
      data,
      meta: {
        current_page: page,
        per_page: perPage,
        total,
        last_page: lastPage,
      },
    })
  } catch (error) {
    console.error('Gallery list error:', error)
    return createErrorResponse('Gagal mengambil data galeri', 500)
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const body = await request.json()
    const { judul, deskripsi, gambar, isFeatured } = body

    if (!judul || typeof judul !== 'string' || judul.trim().length === 0) {
      return createErrorResponse('Judul wajib diisi')
    }
    if (!gambar || typeof gambar !== 'string' || gambar.trim().length === 0) {
      return createErrorResponse('Gambar wajib diisi')
    }

    const gallery = await prisma.gallery.create({
      data: {
        judul: judul.trim(),
        deskripsi: deskripsi || null,
        gambar,
        isFeatured: typeof isFeatured === 'boolean' ? isFeatured : false,
      },
    })

    return createAuthResponse(gallery, 201)
  } catch (error) {
    console.error('Gallery create error:', error)
    return createErrorResponse('Gagal membuat galeri', 500)
  }
}
