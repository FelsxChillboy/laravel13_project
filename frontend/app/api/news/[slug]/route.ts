import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { createAuthResponse, createNotFoundResponse, createErrorResponse } from '@/lib/auth'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params

    const berita = await prisma.news.findFirst({
      where: {
        slug,
        status: 'published',
        deletedAt: null,
      },
      include: { kategori: true },
    })

    if (!berita) {
      return createNotFoundResponse('Berita tidak ditemukan')
    }

    const beritaTerkait = await prisma.news.findMany({
      where: {
        kategoriId: berita.kategoriId,
        status: 'published',
        deletedAt: null,
        id: { not: berita.id },
      },
      orderBy: { publishedAt: 'desc' },
      take: 3,
      include: { kategori: true },
    })

    return createAuthResponse({
      ...berita,
      berita_terkait: beritaTerkait,
    })
  } catch {
    return createErrorResponse('Gagal mengambil data berita', 500)
  }
}
