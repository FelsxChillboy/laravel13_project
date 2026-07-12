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
    const galleryId = parseInt(id)
    if (isNaN(galleryId)) {
      return createErrorResponse('ID tidak valid')
    }

    const gallery = await prisma.gallery.findUnique({
      where: { id: galleryId },
    })

    if (!gallery) {
      return createNotFoundResponse('Galeri tidak ditemukan')
    }

    return createAuthResponse(gallery)
  } catch (error) {
    console.error('Gallery detail error:', error)
    return createErrorResponse('Gagal mengambil detail galeri', 500)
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
    const galleryId = parseInt(id)
    if (isNaN(galleryId)) {
      return createErrorResponse('ID tidak valid')
    }

    const existing = await prisma.gallery.findUnique({
      where: { id: galleryId },
    })
    if (!existing) {
      return createNotFoundResponse('Galeri tidak ditemukan')
    }

    const body = await request.json()
    const { judul, deskripsi, gambar, isFeatured } = body

    if (!judul || typeof judul !== 'string' || judul.trim().length === 0) {
      return createErrorResponse('Judul wajib diisi')
    }

    const updated = await prisma.gallery.update({
      where: { id: galleryId },
      data: {
        judul: judul.trim(),
        deskripsi: deskripsi !== undefined ? deskripsi : existing.deskripsi,
        gambar: gambar !== undefined ? gambar : existing.gambar,
        isFeatured:
          typeof isFeatured === 'boolean' ? isFeatured : existing.isFeatured,
      },
    })

    return createAuthResponse(updated)
  } catch (error) {
    console.error('Gallery update error:', error)
    return createErrorResponse('Gagal memperbarui galeri', 500)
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
    const galleryId = parseInt(id)
    if (isNaN(galleryId)) {
      return createErrorResponse('ID tidak valid')
    }

    const existing = await prisma.gallery.findUnique({
      where: { id: galleryId },
    })
    if (!existing) {
      return createNotFoundResponse('Galeri tidak ditemukan')
    }

    await prisma.gallery.update({
      where: { id: galleryId },
      data: { deletedAt: new Date() },
    })

    return createAuthResponse(null)
  } catch (error) {
    console.error('Gallery delete error:', error)
    return createErrorResponse('Gagal menghapus galeri', 500)
  }
}
