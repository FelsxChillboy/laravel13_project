'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, LayoutDashboard } from 'lucide-react'

const labelMap: Record<string, string> = {
  dashboard: 'Dashboard',
  news: 'Berita',
  categories: 'Kategori',
  galleries: 'Gallery',
  contacts: 'Pesan Kontak',
  profile: 'Profil Organisasi',
  create: 'Tambah',
  edit: 'Edit',
}

export function Breadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)

  if (segments.length <= 1) return null

  const breadcrumbs = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/')
    const label = labelMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1)
    const isLast = index === segments.length - 1

    return { href, label, isLast }
  })

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <li>
          <Link href="/admin/dashboard" className="flex items-center gap-1 hover:text-foreground transition-colors">
            <LayoutDashboard className="size-3.5" />
            <span className="sr-only">Dashboard</span>
          </Link>
        </li>
        {breadcrumbs.slice(1).map((crumb) => (
          <li key={crumb.href} className="flex items-center gap-1.5">
            <ChevronRight className="size-3.5" />
            {crumb.isLast ? (
              <span className="font-medium text-foreground">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="hover:text-foreground transition-colors">
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
