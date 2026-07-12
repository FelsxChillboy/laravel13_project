import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { createAuthResponse, createErrorResponse } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const pageParam = searchParams.get('page')
    const page = Math.max(parseInt(pageParam || '1', 10), 1)
    const perPage = 12
    const skip = (page - 1) * perPage

    const where = {
      status: 'published',
      deletedAt: null,
    }

    const [data, total] = await Promise.all([
      prisma.legalProduct.findMany({
        where,
        orderBy: { publishedAt: 'desc' },
        skip,
        take: perPage,
      }),
      prisma.legalProduct.count({ where }),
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
  } catch {
    return createErrorResponse('Gagal mengambil data produk hukum', 500)
  }
}
