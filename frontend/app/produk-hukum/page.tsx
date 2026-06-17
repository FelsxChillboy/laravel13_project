'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import api from '@/lib/api-client'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { PageHero } from '@/components/shared/PageHero'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { DownloadIcon } from '@/components/shared/Icons'
import { fadeUpFast as fadeUp } from '@/lib/animations'

interface LegalProductItem {
  id: number
  judul: string
  deskripsi: string | null
  link: string
  published_at: string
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

function CardSkeleton() {
  return (
    <div className="space-y-3 rounded-xl border p-5">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-9 w-32" />
    </div>
  )
}

export default function ProdukHukumPage() {
  const [page, setPage] = useState(1)

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['legal-products', page],
    queryFn: async () => {
      const params = new URLSearchParams()
      params.set('page', String(page))
      params.set('per_page', '12')
      const res = await api.get<{ success: boolean; data: LegalProductItem[]; meta: PaginationMeta }>(
        `/legal-products?${params.toString()}`
      )
      return { items: res.data.data, meta: res.data.meta }
    },
  })

  const items = data?.items ?? []
  const meta = data?.meta

  return (
    <PublicLayout>
      <PageHero title="Produk Hukum" description="Kumpulan produk hukum dan dokumen resmi organisasi" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {isLoading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <p className="text-destructive">Gagal memuat produk hukum.</p>
            <Button variant="outline" onClick={() => refetch()}>Coba Lagi</Button>
          </div>
        )}

        {!isLoading && !error && items.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <svg className="size-10 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
            <p className="text-muted-foreground">Belum ada produk hukum.</p>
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
                  <article className="flex h-full flex-col rounded-xl bg-card p-5 shadow-sm ring-1 ring-border transition-shadow hover:shadow-md">
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                      <svg className="size-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                      </svg>
                    </div>

                    <h3 className="font-semibold leading-snug">{item.judul}</h3>

                    {item.deskripsi && (
                      <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{item.deskripsi}</p>
                    )}

                    <p className="mt-2 text-xs text-muted-foreground">{formatDate(item.published_at)}</p>

                    <div className="mt-auto pt-4">
                      <Button asChild>
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2"
                        >
                          <DownloadIcon className="h-4 w-4" />
                          Download
                        </a>
                      </Button>
                    </div>
                  </article>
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
