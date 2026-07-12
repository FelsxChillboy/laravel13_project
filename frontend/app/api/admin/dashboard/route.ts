
import prisma from '@/lib/prisma'
import {
  getAuthUser,
  createAuthResponse,
  createErrorResponse,
  createUnauthorizedResponse,
  createForbiddenResponse,
} from '@/lib/auth'

export async function GET() {
  try {
    const user = await getAuthUser()
    if (!user) return createUnauthorizedResponse()
    if (user.role !== 'ADMIN') return createForbiddenResponse()

    const [
      totalNews,
      totalGalleries,
      totalContacts,
      unreadContacts,
      recentNews,
      recentContacts,
    ] = await Promise.all([
      prisma.news.count({
        where: { deletedAt: null },
      }),
      prisma.gallery.count({
        where: { deletedAt: null },
      }),
      prisma.contact.count({
        where: { deletedAt: null },
      }),
      prisma.contact.count({
        where: { isRead: false, deletedAt: null },
      }),
      prisma.news.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        take: 5,
        include: { kategori: true },
      }),
      prisma.contact.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ])

    return createAuthResponse({
      total_news: totalNews,
      total_galleries: totalGalleries,
      total_contacts: totalContacts,
      unread_contacts: unreadContacts,
      recent_news: recentNews,
      recent_contacts: recentContacts,
    })
  } catch (error) {
    console.error('Dashboard error:', error)
    return createErrorResponse('Gagal mengambil data dashboard', 500)
  }
}
