
import prisma from '@/lib/prisma'
import { createAuthResponse, createErrorResponse } from '@/lib/auth'

export async function GET() {
  try {
    const [beritaTerbaru, galeriTerbaru] = await Promise.all([
      prisma.news.findMany({
        where: { status: 'published', deletedAt: null },
        orderBy: { publishedAt: 'desc' },
        take: 3,
        include: { kategori: true },
      }),
      prisma.gallery.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        take: 4,
      }),
    ])

    return createAuthResponse({
      berita_terbaru: beritaTerbaru,
      galeri_terbaru: galeriTerbaru,
    })
  } catch {
    return createErrorResponse('Gagal mengambil data beranda', 500)
  }
}
