import { NextRequest } from 'next/server'
import { compare } from 'bcryptjs'
import prisma from '@/lib/prisma'
import {
  createToken,
  createAuthResponse,
  createErrorResponse,
  createUnauthorizedResponse,
  createSessionCookie,
} from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return createErrorResponse('Email dan password wajib diisi')
    }

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return createUnauthorizedResponse('Email atau password salah')
    }

    const isValid = await compare(password, user.password)
    if (!isValid) {
      return createUnauthorizedResponse('Email atau password salah')
    }

    const token = createToken()

    await prisma.session.create({
      data: {
        sessionToken: token,
        userId: user.id,
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    })

    const response = createAuthResponse({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        is_admin: user.role === 'ADMIN',
      },
      token,
    })

    response.headers.append('Set-Cookie', createSessionCookie(token))

    return response
  } catch (error) {
    console.error('Login error:', error)
    return createErrorResponse('Terjadi kesalahan server', 500)
  }
}
