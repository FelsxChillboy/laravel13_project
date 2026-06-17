export const IMG_BASE = process.env.NEXT_PUBLIC_API_URL
  ? process.env.NEXT_PUBLIC_API_URL.replace('/api', '')
  : 'http://localhost:8000'

export function imgUrl(path: string | null | undefined): string | null {
  if (!path) return null
  return `${IMG_BASE}/storage/${path}`
}
