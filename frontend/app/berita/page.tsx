'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import api from '@/lib/api-client'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { PageHero } from '@/components/shared/PageHero'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { IMG_BASE } from '@/lib/images'

interface NewsItem {
  id: number
  judul: string
  slug: string
  gambar: string | null
  excerpt: string | null
  published_at: string
  kategori: { nama: string } | null
  penulis: string
}

interface PaginationMeta {
  page: number
  per_page: number
  total: number
  total_pages: number
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

import { fadeUpFast as fadeUp } from '@/lib/animations'

function NewsCardSkeleton() {
  return (
    <div className="space-y-3 rounded-xl border p-4">
      <Skeleton className="aspect-video w-full rounded-lg" />
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-24" />
    </div>
  )
}

export default function BeritaPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['news', page, search],
    queryFn: async () => {
      const params = new URLSearchParams()
      params.set('page', String(page))
      params.set('per_page', '12')
      if (search) params.set('cari', search)
      const res = await api.get<{ success: boolean; data: NewsItem[]; meta: PaginationMeta }>(
        `/news?${params.toString()}`
      )
      return { items: res.data.data, meta: res.data.meta }
    },
  })

  const items = data?.items ?? []
  const meta = data?.meta

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
    setSearch(searchInput)
  }

  return (
    <PublicLayout>
      <PageHero title="Berita" description="Berita dan informasi terbaru seputar organisasi" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <form onSubmit={handleSearch} className="mb-8 flex gap-3">
          <Input
            placeholder="Cari berita..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="max-w-md"
          />
          <Button type="submit">Cari</Button>
        </form>

        {isLoading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <NewsCardSkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <p className="text-destructive">Gagal memuat berita.</p>
            <Button variant="outline" onClick={() => refetch()}>Coba Lagi</Button>
          </div>
        )}

        {!isLoading && !error && items.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <svg className="size-10 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
            <p className="text-muted-foreground">Belum ada berita.</p>
          </div>
        )}

        {!isLoading && !error && items.length > 0 && (
          <>
            <motion.div
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
            >
              {items.map((item) => (
                <motion.div key={item.id} variants={fadeUp}>
                  <Link href={`/berita/${item.slug}`} className="group block">
                    <article className="rounded-xl bg-card shadow-sm ring-1 ring-border transition-shadow hover:shadow-md">
                      <div className="aspect-video overflow-hidden rounded-t-xl bg-muted">
                        {item.gambar ? (
                          <img
                            src={`${IMG_BASE}/storage/${item.gambar}`}
                            alt={item.judul}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-muted-foreground">No Image</div>
                        )}
                      </div>
                      <div className="p-4">
                        {item.kategori && (
                          <span className="inline-block rounded-full bg-primary-light/10 px-3 py-1 text-xs font-medium text-primary-light">
                            {item.kategori.nama}
                          </span>
                        )}
                        <p className="mt-1 text-xs text-muted-foreground">{formatDate(item.published_at)}</p>
                        <h3 className="mt-1 font-semibold leading-snug transition-colors group-hover:text-primary">
                          {item.judul}
                        </h3>
                        {item.excerpt && (
                          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.excerpt}</p>
                        )}
                        <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                          Baca Selengkapnya
                          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </span>
                      </div>
                    </article>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {meta && meta.total_pages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Sebelumnya
                </Button>
                <span className="text-sm text-muted-foreground">
                  Halaman {meta.page} dari {meta.total_pages}
                </span>
                <Button
                  variant="outline"
                  disabled={page >= meta.total_pages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Selanjutnya
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </PublicLayout>
  )
}
