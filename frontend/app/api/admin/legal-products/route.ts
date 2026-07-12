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
      prisma.legalProduct.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        skip,
        take: perPage,
      }),
      prisma.legalProduct.count({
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
    console.error('Legal products list error:', error)
    return createErrorResponse('Gagal mengambil data produk hukum', 500)
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const body = await request.json()
    const { judul, deskripsi, link, status } = body

    if (!judul || typeof judul !== 'string' || judul.trim().length === 0) {
      return createErrorResponse('Judul wajib diisi')
    }
    if (!link || typeof link !== 'string' || link.trim().length === 0) {
      return createErrorResponse('Link wajib diisi')
    }
    if (!status || !['draft', 'published'].includes(status)) {
      return createErrorResponse('Status harus draft atau published')
    }

    const legalProduct = await prisma.legalProduct.create({
      data: {
        judul: judul.trim(),
        deskripsi: deskripsi || null,
        link: link.trim(),
        status,
        publishedAt: status === 'published' ? new Date() : null,
      },
    })

    return createAuthResponse(legalProduct, 201)
  } catch (error) {
    console.error('Legal product create error:', error)
    return createErrorResponse('Gagal membuat produk hukum', 500)
  }
}
