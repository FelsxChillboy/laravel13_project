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

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const { id } = await params
    const productId = parseInt(id)
    if (isNaN(productId)) {
      return createErrorResponse('ID tidak valid')
    }

    const legalProduct = await prisma.legalProduct.findUnique({
      where: { id: productId },
    })

    if (!legalProduct) {
      return createNotFoundResponse('Produk hukum tidak ditemukan')
    }

    return createAuthResponse(legalProduct)
  } catch (error) {
    console.error('Legal product detail error:', error)
    return createErrorResponse('Gagal mengambil detail produk hukum', 500)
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
    const productId = parseInt(id)
    if (isNaN(productId)) {
      return createErrorResponse('ID tidak valid')
    }

    const existing = await prisma.legalProduct.findUnique({
      where: { id: productId },
    })
    if (!existing) {
      return createNotFoundResponse('Produk hukum tidak ditemukan')
    }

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

    const publishedAt =
      status === 'published' && existing.publishedAt === null
        ? new Date()
        : existing.publishedAt

    const updated = await prisma.legalProduct.update({
      where: { id: productId },
      data: {
        judul: judul.trim(),
        deskripsi: deskripsi !== undefined ? deskripsi : existing.deskripsi,
        link: link.trim(),
        status,
        publishedAt,
      },
    })

    return createAuthResponse(updated)
  } catch (error) {
    console.error('Legal product update error:', error)
    return createErrorResponse('Gagal memperbarui produk hukum', 500)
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
    const productId = parseInt(id)
    if (isNaN(productId)) {
      return createErrorResponse('ID tidak valid')
    }

    const existing = await prisma.legalProduct.findUnique({
      where: { id: productId },
    })
    if (!existing) {
      return createNotFoundResponse('Produk hukum tidak ditemukan')
    }

    await prisma.legalProduct.update({
      where: { id: productId },
      data: { deletedAt: new Date() },
    })

    return createAuthResponse(null)
  } catch (error) {
    console.error('Legal product delete error:', error)
    return createErrorResponse('Gagal menghapus produk hukum', 500)
  }
}
