import { getAuthTokenFromCookie, clearSessionCookie, createAuthResponse } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function POST() {
  const token = await getAuthTokenFromCookie()
  if (token) {
    await prisma.session.deleteMany({ where: { sessionToken: token } })
  }

  const response = createAuthResponse({ message: 'Logged out' })
  response.headers.append('Set-Cookie', clearSessionCookie())
  return response
}
