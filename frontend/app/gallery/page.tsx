'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import api from '@/lib/api-client'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { PageHero } from '@/components/shared/PageHero'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { IMG_BASE } from '@/lib/images'

interface GalleryItem {
  id: number
  judul: string
  deskripsi: string | null
  gambar: string
}

interface PaginationMeta {
  page: number
  total_pages: number
}

import { fadeUpFast as fadeUp } from '@/lib/animations'

export default function GalleryPage() {
  const [page, setPage] = useState(1)

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['galleries', page],
    queryFn: async () => {
      const res = await api.get('/galleries', { params: { page, per_page: 12 } })
      return { items: res.data.data as GalleryItem[], meta: res.data.meta as PaginationMeta }
    },
  })

  const items = data?.items ?? []
  const meta = data?.meta

  return (
    <PublicLayout>
      <PageHero title="Gallery" description="Dokumentasi kegiatan organisasi" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {isLoading && (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square w-full rounded-xl" />
            ))}
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <p className="text-destructive">Gagal memuat gallery.</p>
            <Button variant="outline" onClick={() => refetch()}>Coba Lagi</Button>
          </div>
        )}

        {!isLoading && !error && items.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <p className="text-muted-foreground">Belum ada gallery.</p>
          </div>
        )}

        {!isLoading && !error && items.length > 0 && (
          <>
            <motion.div
              className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
            >
              {items.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`${IMG_BASE}/storage/${item.gambar}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-square overflow-hidden rounded-xl bg-muted"
                  variants={fadeUp}
                  custom={i}
                >
                  <img
                    src={`${IMG_BASE}/storage/${item.gambar}`}
                    alt={item.judul}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  {(item.judul || item.deskripsi) && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/60 p-4 text-center text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                      {item.judul && <p className="font-semibold">{item.judul}</p>}
                      {item.deskripsi && <p className="mt-1 text-sm">{item.deskripsi}</p>}
                    </div>
                  )}
                </motion.a>
              ))}
            </motion.div>

            {meta && meta.total_pages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button variant="outline" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                  Sebelumnya
                </Button>
                <span className="text-sm text-muted-foreground">Halaman {page} dari {meta.total_pages}</span>
                <Button variant="outline" disabled={page >= meta.total_pages} onClick={() => setPage((p) => p + 1)}>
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
