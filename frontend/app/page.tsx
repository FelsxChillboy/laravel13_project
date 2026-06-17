'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import api from '@/lib/api-client'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { IMG_BASE } from '@/lib/images'

interface NewsItem {
  id: number
  judul: string
  slug: string
  gambar: string | null
  excerpt: string | null
  published_at: string
  kategori: { nama: string } | null
}

interface GalleryItem {
  id: number
  gambar: string
  judul: string | null
  deskripsi: string | null
}

interface HomeData {
  berita_terbaru: NewsItem[]
  gallery_terbaru: GalleryItem[]
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

import { fadeUp, stagger } from '@/lib/animations'

function HomeSkeleton() {
  return (
    <div className="space-y-16">
      <div className="space-y-4 px-4 py-20 text-center sm:py-28">
        <Skeleton className="mx-auto h-10 w-96" />
        <Skeleton className="mx-auto h-6 w-160" />
        <div className="flex justify-center gap-4 pt-4">
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-video w-full rounded-xl" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="aspect-square w-full rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const galleryRef = useRef<HTMLDivElement>(null)

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['home'],
    queryFn: async () => {
      const res = await api.get<{ success: boolean; data: HomeData }>('/')
      return res.data.data
    },
  })

  const loadLightbox = async () => {
    if (!galleryRef.current) return
    try {
      const SimpleLightbox = (await import('simplelightbox')).default
      new SimpleLightbox(galleryRef.current.querySelectorAll('a'))
    } catch {
      // simplelightbox not available
    }
  }

  if (isLoading) {
    return (
      <PublicLayout>
        <HomeSkeleton />
      </PublicLayout>
    )
  }

  if (error) {
    return (
      <PublicLayout>
        <div className="flex flex-col items-center gap-4 px-4 py-20 text-center">
          <p className="text-destructive">Gagal memuat data. Silakan coba lagi.</p>
          <Button variant="outline" onClick={() => refetch()}>Coba Lagi</Button>
        </div>
      </PublicLayout>
    )
  }

  const berita = data?.berita_terbaru ?? []
  const galleries = data?.gallery_terbaru ?? []

  return (
    <PublicLayout>
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-surface">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -right-32 -top-32 size-96 rounded-full bg-primary/5" />
          <div className="absolute -bottom-32 -left-32 size-80 rounded-full bg-accent/10" />
          <div className="absolute right-1/4 top-1/2 size-48 rounded-full bg-primary/[0.03]" />
        </div>

        <motion.div
          className="relative mx-auto max-w-7xl px-4 py-24 sm:py-32 lg:px-8"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="font-display text-hero font-normal leading-tight text-primary"
            variants={fadeUp}
          >
            Taqwa,<br />
            Intelektual,<br />
            <span className="text-accent">Profesional</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-2xl text-lg text-muted-foreground"
            variants={fadeUp}
          >
            Wadah kaderisasi mahasiswa Islam yang melahirkan pemimpin intelektual
            dan berakhlak mulia untuk Indonesia.
          </motion.p>
          <motion.div className="mt-8 flex flex-wrap gap-4" variants={fadeUp}>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/tentang">Mulai Perjalanan</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
              <Link href="/profil">Tentang PMII</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Nilai Inti ── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          className="grid gap-8 sm:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
        >
          {[
            {
              icon: (
                <svg className="size-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: 'Islami',
              desc: 'Berlandaskan nilai Ahlussunnah wal Jamaah, rahmatan lil alamin.',
            },
            {
              icon: (
                <svg className="size-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
              ),
              title: 'Intelektual',
              desc: 'Mengembangkan nalar kritis dan ilmu pengetahuan untuk kemajuan bangsa.',
            },
            {
              icon: (
                <svg className="size-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              ),
              title: 'Taqwa',
              desc: 'Menjalankan hidup sesuai dengan nilai-nilai keislaman dan moral yang tinggi.',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="rounded-xl bg-surface p-8 text-center shadow-sm ring-1 ring-border"
              variants={fadeUp}
              custom={i}
            >
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-accent/10">
                {item.icon}
              </div>
              <h3 className="text-h3 font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Berita Terbaru ── */}
      {berita.length > 0 && (
        <section className="bg-surface-alt px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            className="mx-auto max-w-7xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
          >
            <motion.div className="mb-8 flex items-center justify-between" variants={fadeUp}>
              <h2 className="text-h2 font-semibold text-foreground">Berita Terbaru</h2>
              <Button asChild variant="link" className="text-primary">
                <Link href="/berita">Lihat Semua →</Link>
              </Button>
            </motion.div>

            <motion.div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" variants={stagger}>
              {berita.map((item, i) => (
                <motion.div key={item.id} variants={fadeUp} custom={i}>
                  <Link href={`/berita/${item.slug}`} className="group block">
                    <div className="overflow-hidden rounded-xl bg-background shadow-sm ring-1 ring-border transition-shadow duration-300 group-hover:shadow-md">
                      <div className="aspect-video overflow-hidden bg-muted">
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
                        <p className="mt-2 text-xs text-muted-foreground">{formatDate(item.published_at)}</p>
                        <h3 className="mt-1 font-semibold leading-snug transition-colors group-hover:text-primary">
                          {item.judul}
                        </h3>
                        {item.excerpt && (
                          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.excerpt}</p>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>
      )}

      {/* ── Gallery ── */}
      {galleries.length > 0 && (
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            className="mx-auto max-w-7xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
          >
            <motion.div className="mb-8 flex items-center justify-between" variants={fadeUp}>
              <h2 className="text-h2 font-semibold text-foreground">Dokumentasi Kegiatan</h2>
              <Button asChild variant="link" className="text-primary">
                <Link href="/gallery">Lihat Semua →</Link>
              </Button>
            </motion.div>

            <motion.div
              ref={galleryRef}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              variants={stagger}
            >
              {galleries.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`${IMG_BASE}/storage/${item.gambar}`}
                  className="group relative block aspect-square overflow-hidden rounded-xl bg-muted"
                  variants={fadeUp}
                  custom={i}
                  onClick={(e) => {
                    e.preventDefault()
                    loadLightbox()
                  }}
                >
                  <img
                    src={`${IMG_BASE}/storage/${item.gambar}`}
                    alt={item.judul ?? ''}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/60 p-4 text-center text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {item.judul && <p className="font-semibold">{item.judul}</p>}
                    {item.deskripsi && <p className="mt-1 text-sm">{item.deskripsi}</p>}
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="bg-gradient-to-r from-primary to-primary-dark px-4 py-20 text-center">
        <motion.div
          className="mx-auto max-w-2xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.h2
            className="font-display text-h1 font-normal text-primary-foreground"
            variants={fadeUp}
          >
            Jadilah Bagian dari Perubahan
          </motion.h2>
          <motion.p
            className="mt-4 text-primary-foreground/80"
            variants={fadeUp}
          >
            Bergabunglah bersama ribuan kader PMII di seluruh Indonesia.
          </motion.p>
          <motion.div className="mt-8" variants={fadeUp}>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/kontak">Hubungi Kami</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>
    </PublicLayout>
  )
}
