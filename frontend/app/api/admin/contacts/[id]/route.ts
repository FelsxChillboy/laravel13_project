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
    const contactId = parseInt(id)
    if (isNaN(contactId)) {
      return createErrorResponse('ID tidak valid')
    }

    const contact = await prisma.contact.findUnique({
      where: { id: contactId },
    })

    if (!contact) {
      return createNotFoundResponse('Kontak tidak ditemukan')
    }

    if (!contact.isRead) {
      await prisma.contact.update({
        where: { id: contactId },
        data: { isRead: true },
      })
    }

    const updatedContact = await prisma.contact.findUnique({
      where: { id: contactId },
    })

    return createAuthResponse(updatedContact)
  } catch (error) {
    console.error('Contact detail error:', error)
    return createErrorResponse('Gagal mengambil detail kontak', 500)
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
    const contactId = parseInt(id)
    if (isNaN(contactId)) {
      return createErrorResponse('ID tidak valid')
    }

    const existing = await prisma.contact.findUnique({
      where: { id: contactId },
    })
    if (!existing) {
      return createNotFoundResponse('Kontak tidak ditemukan')
    }

    await prisma.contact.update({
      where: { id: contactId },
      data: { deletedAt: new Date() },
    })

    return createAuthResponse(null)
  } catch (error) {
    console.error('Contact delete error:', error)
    return createErrorResponse('Gagal menghapus kontak', 500)
  }
}
