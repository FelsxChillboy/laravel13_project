import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const adminPaths = ['/admin']
const publicPaths = ['/login']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('auth_token')?.value

  const isAdminPath = adminPaths.some(p => pathname.startsWith(p))
  const isPublicPath = publicPaths.some(p => pathname.startsWith(p))

  if (isAdminPath && !token) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  if (isPublicPath && token) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
}
