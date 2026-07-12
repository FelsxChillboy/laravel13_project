import { NextResponse } from 'next/server'
import { compare } from 'bcryptjs'
import prisma from './prisma'

const AUTH_TOKEN_COOKIE = 'auth_token'

export function createToken(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < 64; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export async function hashPassword(password: string): Promise<string> {
  const bcrypt = await import('bcryptjs')
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return compare(password, hash)
}

export async function findUserByToken(token: string | null) {
  if (!token) return null
  const user = await prisma.user.findFirst({
    where: { sessions: { some: { sessionToken: token } } },
  })
  return user
}

export async function getAuthUser() {
  const token = await getAuthTokenFromCookie()
  if (!token) return null
  return findUserByToken(token)
}

export async function getAuthTokenFromCookie(): Promise<string | null> {
  const { cookies } = await import('next/headers')
  const cookieStore = await cookies()
  return cookieStore.get(AUTH_TOKEN_COOKIE)?.value ?? null
}

export function createSessionCookie(token: string): string {
  const maxAge = 7 * 24 * 60 * 60
  return `${AUTH_TOKEN_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`
}

export function clearSessionCookie(): string {
  return `${AUTH_TOKEN_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
}

export function createAuthResponse(data: unknown, status = 200) {
  return NextResponse.json({ success: true, data }, { status })
}

export function createErrorResponse(message: string, status = 400) {
  return NextResponse.json({ success: false, error: { code: 'ERROR', message } }, { status })
}

export function createUnauthorizedResponse(message = 'Unauthenticated') {
  return NextResponse.json(
    { success: false, error: { code: 'UNAUTHENTICATED', message } },
    { status: 401 }
  )
}

export function createForbiddenResponse(message = 'Akses ditolak. Hanya untuk admin.') {
  return NextResponse.json(
    { success: false, error: { code: 'FORBIDDEN', message } },
    { status: 403 }
  )
}

export function createNotFoundResponse(message = 'Not Found') {
  return NextResponse.json(
    { success: false, error: { code: 'NOT_FOUND', message } },
    { status: 404 }
  )
}
