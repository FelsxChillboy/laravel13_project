'use client'

import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import api from '@/lib/api-client'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { PageHero } from '@/components/shared/PageHero'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { fadeUp } from '@/lib/animations'

interface ProfileData {
  nama_organisasi: string
  visi: string
  misi: string
  sejarah: string
  alamat: string
  email: string
  telepon: string
  logo: string | null
  favicon: string | null
}

function ProfileSkeleton() {
  return (
    <div className="space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-6 md:grid-cols-2">
        <Skeleton className="h-40 rounded-xl" />
        <Skeleton className="h-40 rounded-xl" />
      </div>
      <Skeleton className="h-64 rounded-xl" />
      <div className="grid gap-6 md:grid-cols-3">
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
      </div>
    </div>
  )
}

export default function ProfilPage() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const res = await api.get<{ success: boolean; data: ProfileData }>('/profile')
      return res.data.data
    },
  })

  return (
    <PublicLayout>
      <PageHero title="Profil" description="Profil dan sejarah organisasi" />

      {isLoading && (
        <div className="mx-auto max-w-5xl">
          <ProfileSkeleton />
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center gap-4 px-4 py-20 text-center">
          <p className="text-destructive">Gagal memuat data profil.</p>
          <Button variant="outline" onClick={() => refetch()}>Coba Lagi</Button>
        </div>
      )}

      {data && (
        <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
          <motion.div
            className="grid gap-6 md:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              className="rounded-xl border bg-card p-6 shadow-sm"
              variants={fadeUp}
            >
              <div className="mb-3 flex items-center gap-3">
                <svg className="size-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <h3 className="text-h3 font-semibold">Visi</h3>
              </div>
              <p className="text-muted-foreground">{data.visi}</p>
            </motion.div>

            <motion.div
              className="rounded-xl border bg-card p-6 shadow-sm"
              variants={fadeUp}
              custom={1}
            >
              <div className="mb-3 flex items-center gap-3">
                <svg className="size-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                <h3 className="text-h3 font-semibold">Misi</h3>
              </div>
              <div className="space-y-3">
                {(data.misi || '').split('\n').filter(Boolean).map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      {i + 1}
                    </span>
                    <p className="pt-1 text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {data.sejarah && (
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <h2 className="mb-4 text-h2 font-semibold">Sejarah</h2>
              <div className="prose prose-gray max-w-none rounded-xl border bg-card p-6 shadow-sm">
                <p>{data.sejarah}</p>
              </div>
            </motion.section>
          )}

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-h2 font-semibold">Kontak</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { label: 'Alamat', value: data.alamat, icon: 'M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z' },
                { label: 'Email', value: data.email, icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
                { label: 'Telepon', value: data.telepon, icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  className="rounded-xl border bg-card p-6 shadow-sm"
                  variants={fadeUp}
                  custom={i}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <svg className="size-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                    </svg>
                    <h3 className="font-semibold">{item.label}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>
      )}
    </PublicLayout>
  )
}
