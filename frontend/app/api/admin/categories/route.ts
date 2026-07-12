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

export async function GET() {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const categories = await prisma.category.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { news: true },
        },
      },
    })

    return createAuthResponse(categories)
  } catch (error) {
    console.error('Categories list error:', error)
    return createErrorResponse('Gagal mengambil data kategori', 500)
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const body = await request.json()
    const { nama } = body

    if (!nama || typeof nama !== 'string' || nama.trim().length === 0) {
      return createErrorResponse('Nama kategori wajib diisi')
    }

    const existing = await prisma.category.findUnique({
      where: { nama: nama.trim() },
    })
    if (existing) {
      return createErrorResponse('Nama kategori sudah digunakan')
    }

    const slug = generateSlug(nama)

    const category = await prisma.category.create({
      data: {
        nama: nama.trim(),
        slug,
      },
    })

    return createAuthResponse(category, 201)
  } catch (error) {
    console.error('Category create error:', error)
    return createErrorResponse('Gagal membuat kategori', 500)
  }
}
