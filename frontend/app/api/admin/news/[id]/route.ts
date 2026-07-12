import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import {
  getAuthUser,
  createAuthResponse,
  createErrorResponse,
  createUnauthorizedResponse,
  createForbiddenResponse,
  createNotFoundResponse,
} from '@/lib/auth'

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

async function ensureUniqueSlug(baseSlug: string, excludeId: number): Promise<string> {
  let slug = baseSlug
  let counter = 0

  while (true) {
    const existing = await prisma.news.findFirst({
      where: {
        slug,
        NOT: { id: excludeId },
      },
    })
    if (!existing) return slug
    counter++
    slug = `${baseSlug}-${counter}`
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const { id } = await params
    const newsId = parseInt(id)
    if (isNaN(newsId)) {
      return createErrorResponse('ID tidak valid')
    }

    const news = await prisma.news.findUnique({
      where: { id: newsId },
      include: { kategori: true },
    })

    if (!news) {
      return createNotFoundResponse('Berita tidak ditemukan')
    }

    return createAuthResponse(news)
  } catch (error) {
    console.error('News detail error:', error)
    return createErrorResponse('Gagal mengambil detail berita', 500)
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const { id } = await params
    const newsId = parseInt(id)
    if (isNaN(newsId)) {
      return createErrorResponse('ID tidak valid')
    }

    const existing = await prisma.news.findUnique({
      where: { id: newsId },
    })
    if (!existing) {
      return createNotFoundResponse('Berita tidak ditemukan')
    }

    const body = await request.json()
    const { judul, konten, excerpt, kategoriId, penulis, status, gambar } = body

    if (!judul || typeof judul !== 'string' || judul.trim().length === 0) {
      return createErrorResponse('Judul wajib diisi')
    }
    if (judul.length > 255) {
      return createErrorResponse('Judul maksimal 255 karakter')
    }
    if (!konten || typeof konten !== 'string' || konten.trim().length === 0) {
      return createErrorResponse('Konten wajib diisi')
    }
    if (!status || !['draft', 'published'].includes(status)) {
      return createErrorResponse('Status harus draft atau published')
    }
    if (kategoriId !== null && kategoriId !== undefined) {
      const kategori = await prisma.category.findUnique({
        where: { id: parseInt(kategoriId) },
      })
      if (!kategori) {
        return createErrorResponse('Kategori tidak ditemukan')
      }
    }

    let slug = existing.slug
    if (judul.trim() !== existing.judul) {
      const baseSlug = generateSlug(judul)
      slug = await ensureUniqueSlug(baseSlug, newsId)
    }

    const publishedAt =
      status === 'published' && existing.publishedAt === null
        ? new Date()
        : existing.publishedAt

    const updated = await prisma.news.update({
      where: { id: newsId },
      data: {
        judul: judul.trim(),
        slug,
        konten,
        excerpt: excerpt || null,
        gambar: gambar !== undefined ? gambar : existing.gambar,
        kategoriId: kategoriId ? parseInt(kategoriId) : null,
        penulis: penulis || null,
        status,
        publishedAt,
      },
      include: { kategori: true },
    })

    return createAuthResponse(updated)
  } catch (error) {
    console.error('News update error:', error)
    return createErrorResponse('Gagal memperbarui berita', 500)
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const { id } = await params
    const newsId = parseInt(id)
    if (isNaN(newsId)) {
      return createErrorResponse('ID tidak valid')
    }

    const existing = await prisma.news.findUnique({
      where: { id: newsId },
    })
    if (!existing) {
      return createNotFoundResponse('Berita tidak ditemukan')
    }

    await prisma.news.update({
      where: { id: newsId },
      data: { deletedAt: new Date() },
    })

    return createAuthResponse(null)
  } catch (error) {
    console.error('News delete error:', error)
    return createErrorResponse('Gagal menghapus berita', 500)
  }
}
