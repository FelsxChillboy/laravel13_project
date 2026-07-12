import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import {
  getAuthUser,
  createAuthResponse,
  createErrorResponse,
  createUnauthorizedResponse,
  createForbiddenResponse,
} from '@/lib/auth'

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

async function ensureUniqueSlug(baseSlug: string, excludeId?: number): Promise<string> {
  let slug = baseSlug
  let counter = 0

  while (true) {
    const existing = await prisma.news.findFirst({
      where: {
        slug,
        ...(excludeId ? { NOT: { id: excludeId } } : {}),
      },
    })
    if (!existing) return slug
    counter++
    slug = `${baseSlug}-${counter}`
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const { searchParams } = new URL(request.url)
    const pageParam = searchParams.get('page')
    const page = Math.max(parseInt(pageParam || '1', 10), 1)
    const perPage = 10
    const skip = (page - 1) * perPage

    const [data, total] = await Promise.all([
      prisma.news.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        skip,
        take: perPage,
        include: { kategori: true },
      }),
      prisma.news.count({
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
    console.error('News list error:', error)
    return createErrorResponse('Gagal mengambil data berita', 500)
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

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

    const baseSlug = generateSlug(judul)
    const slug = await ensureUniqueSlug(baseSlug)

    const news = await prisma.news.create({
      data: {
        judul: judul.trim(),
        slug,
        konten,
        excerpt: excerpt || null,
        gambar: gambar || null,
        kategoriId: kategoriId ? parseInt(kategoriId) : null,
        penulis: penulis || null,
        status,
        publishedAt: status === 'published' ? new Date() : null,
      },
      include: { kategori: true },
    })

    return createAuthResponse(news, 201)
  } catch (error) {
    console.error('News create error:', error)
    return createErrorResponse('Gagal membuat berita', 500)
  }
}
