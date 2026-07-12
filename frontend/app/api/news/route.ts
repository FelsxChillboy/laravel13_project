import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { createAuthResponse, createErrorResponse } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const kategori = searchParams.get('kategori')
    const cari = searchParams.get('cari')
    const perPageParam = searchParams.get('per_page')
    const perPage = Math.min(Math.max(parseInt(perPageParam || '9', 10), 1), 50)
    const pageParam = searchParams.get('page')
    const page = Math.max(parseInt(pageParam || '1', 10), 1)
    const skip = (page - 1) * perPage

    const where: Record<string, unknown> = {
      status: 'published',
      deletedAt: null,
    }

    if (kategori) {
      where.kategori = { slug: kategori }
    }

    if (cari) {
      where.OR = [
        { judul: { contains: cari, mode: 'insensitive' } },
        { konten: { contains: cari, mode: 'insensitive' } },
      ]
    }

    const [data, total] = await Promise.all([
      prisma.news.findMany({
        where,
        orderBy: { publishedAt: 'desc' },
        skip,
        take: perPage,
        include: { kategori: true },
      }),
      prisma.news.count({ where }),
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
    return createErrorResponse('Gagal mengambil data berita', 500)
  }
}
