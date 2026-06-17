'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import api from '@/lib/api-client'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { IMG_BASE } from '@/lib/images'
import { fadeUp } from '@/lib/animations'

interface NewsDetail {
  id: number
  judul: string
  slug: string
  konten: string
  excerpt: string | null
  gambar: string | null
  penulis: string
  published_at: string
  kategori: { id: number; nama: string } | null
}

interface RelatedNews {
  id: number
  judul: string
  slug: string
  gambar: string | null
  published_at: string
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function BeritaDetailPage() {
  const params = useParams()
  const slug = params.slug as string

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['news-detail', slug],
    queryFn: async () => {
      const res = await api.get(`/news/${slug}`)
      return res.data.data as { news: NewsDetail; related: RelatedNews[] }
    },
  })

  const news = data?.news
  const related = data?.related ?? []

  return (
    <PublicLayout>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/berita" className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7-7l-7 7 7 7" />
          </svg>
          Kembali ke Berita
        </Link>

        {isLoading && (
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-5 w-48" />
            <Skeleton className="aspect-video w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <p className="text-destructive">Gagal memuat berita.</p>
            <Button variant="outline" onClick={() => refetch()}>Coba Lagi</Button>
          </div>
        )}

        {news && (
          <motion.article
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            {news.kategori && (
              <span className="inline-block rounded-full bg-primary-light/10 px-3 py-1 text-xs font-medium text-primary-light">
                {news.kategori.nama}
              </span>
            )}
            <h1 className="mt-2 font-display text-h1 font-normal text-primary">
              {news.judul}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              {news.penulis && <span>Oleh: {news.penulis}</span>}
              <span>{formatDate(news.published_at)}</span>
            </div>

            {news.gambar && (
              <div className="mt-6 overflow-hidden rounded-xl">
                <img
                  src={`${IMG_BASE}/storage/${news.gambar}`}
                  alt={news.judul}
                  className="w-full object-cover"
                />
              </div>
            )}

            <div className="prose prose-gray mt-8 max-w-none">
              <p>{news.konten}</p>
            </div>
          </motion.article>
        )}

        {related.length > 0 && (
          <section className="mt-16 border-t pt-10">
            <h2 className="mb-6 text-h2 font-semibold">Berita Terkait</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link key={item.id} href={`/berita/${item.slug}`} className="group block">
                  <div className="aspect-video overflow-hidden rounded-lg bg-muted">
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
                  <p className="mt-2 text-xs text-muted-foreground">{formatDate(item.published_at)}</p>
                  <h3 className="mt-1 font-semibold leading-snug transition-colors group-hover:text-primary">{item.judul}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </PublicLayout>
  )
}
