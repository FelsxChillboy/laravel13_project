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

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const { id } = await params
    const categoryId = parseInt(id)
    if (isNaN(categoryId)) {
      return createErrorResponse('ID tidak valid')
    }

    const category = await prisma.category.findUnique({
      where: { id: categoryId },
      include: {
        _count: {
          select: { news: true },
        },
      },
    })

    if (!category) {
      return createNotFoundResponse('Kategori tidak ditemukan')
    }

    return createAuthResponse(category)
  } catch (error) {
    console.error('Category detail error:', error)
    return createErrorResponse('Gagal mengambil detail kategori', 500)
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
    const categoryId = parseInt(id)
    if (isNaN(categoryId)) {
      return createErrorResponse('ID tidak valid')
    }

    const existing = await prisma.category.findUnique({
      where: { id: categoryId },
    })
    if (!existing) {
      return createNotFoundResponse('Kategori tidak ditemukan')
    }

    const body = await request.json()
    const { nama } = body

    if (!nama || typeof nama !== 'string' || nama.trim().length === 0) {
      return createErrorResponse('Nama kategori wajib diisi')
    }

    if (nama.trim() !== existing.nama) {
      const duplicate = await prisma.category.findFirst({
        where: {
          nama: nama.trim(),
          NOT: { id: categoryId },
        },
      })
      if (duplicate) {
        return createErrorResponse('Nama kategori sudah digunakan')
      }
    }

    const slug = generateSlug(nama)

    const updated = await prisma.category.update({
      where: { id: categoryId },
      data: {
        nama: nama.trim(),
        slug,
      },
    })

    return createAuthResponse(updated)
  } catch (error) {
    console.error('Category update error:', error)
    return createErrorResponse('Gagal memperbarui kategori', 500)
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
    const categoryId = parseInt(id)
    if (isNaN(categoryId)) {
      return createErrorResponse('ID tidak valid')
    }

    const existing = await prisma.category.findUnique({
      where: { id: categoryId },
    })
    if (!existing) {
      return createNotFoundResponse('Kategori tidak ditemukan')
    }

    await prisma.category.delete({
      where: { id: categoryId },
    })

    return createAuthResponse(null)
  } catch (error) {
    console.error('Category delete error:', error)
    return createErrorResponse('Gagal menghapus kategori', 500)
  }
}
