export const IMG_BASE = process.env.NEXT_PUBLIC_IMG_BASE || process.env.NEXT_PUBLIC_VERCEL_URL
  ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
  : 'http://localhost:3000'

export function imgUrl(path: string | null | undefined): string | null {
  if (!path) return null
  return `${IMG_BASE}/uploads/${path}`
}
