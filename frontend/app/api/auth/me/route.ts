import { getAuthUser } from '@/lib/auth'
import { createAuthResponse, createUnauthorizedResponse } from '@/lib/auth'

export async function GET() {
  const user = await getAuthUser()
  if (!user) {
    return createUnauthorizedResponse()
  }

  return createAuthResponse({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      is_admin: user.role === 'ADMIN',
    },
  })
}
