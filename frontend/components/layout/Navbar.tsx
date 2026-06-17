'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'
import { useProfile, logoUrl } from '@/lib/use-profile'
import { Menu, X, Sun, Moon } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/profil', label: 'Profil' },
  { href: '/berita', label: 'Berita' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/produk-hukum', label: 'Produk Hukum' },
  { href: '/kontak', label: 'Kontak' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const { data: profile } = useProfile()
  const logoSrc = logoUrl(profile?.logo)

  return (
    <nav className="sticky top-0 z-50 bg-primary shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-white">
          {logoSrc ? (
            <Image
              src={logoSrc}
              alt={profile?.nama_organisasi || 'Logo'}
              width={36}
              height={36}
              className="size-9 rounded object-contain"
            />
          ) : null}
          <span className="font-display text-xl font-normal tracking-tight">
            {profile?.nama_organisasi || 'PMII'}
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-accent',
                pathname === link.href && 'bg-white/20 text-white hover:text-white',
              )}
            >
              {link.label}
            </Link>
          ))}

          <div className="ml-4 flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-md p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>

            <Link
              href="/kontak"
              className="rounded-md border border-white/40 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-md p-2 text-white/80 transition-colors hover:bg-white/10"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>

          <button
            className="inline-flex items-center justify-center rounded-md p-2 text-white/80 hover:bg-white/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 md:hidden">
          <div className="space-y-1 bg-primary px-4 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'block rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-accent',
                  pathname === link.href && 'bg-white/20 text-white hover:text-white',
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/kontak"
              onClick={() => setMobileOpen(false)}
              className="mt-2 block rounded-md border border-white/40 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
