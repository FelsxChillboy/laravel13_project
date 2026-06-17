'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth-store'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  NewFileIcon,
  ImageIcon,
  MessageIcon,
  BellIcon,
} from '@/components/shared/Icons'

interface DashboardData {
  total_berita: number
  total_gallery: number
  pesan_belum_dibaca: number
  total_pesan: number
  berita_terbaru: Array<{
    id: number
    judul: string
    created_at: string
  }>
  pesan_terbaru: Array<{
    id: number
    nama: string
    email: string
    subjek: string
    created_at: string
  }>
}

export default function DashboardPage() {
  const { user, token } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!token) router.push('/login')
  }, [token, router])

  const { data, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: async () => {
      const res = await api.get('/admin/dashboard')
      return res.data.data as DashboardData
    },
    enabled: !!token,
  })

  if (!token) return null

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    )
  }

  const stats = [
    {
      title: 'Total Berita',
      value: data?.total_berita ?? 0,
      icon: NewFileIcon,
    },
    {
      title: 'Total Gallery',
      value: data?.total_gallery ?? 0,
      icon: ImageIcon,
    },
    {
      title: 'Pesan Belum Dibaca',
      value: data?.pesan_belum_dibaca ?? 0,
      icon: BellIcon,
      danger: (data?.pesan_belum_dibaca ?? 0) > 0,
    },
    {
      title: 'Total Pesan',
      value: data?.total_pesan ?? 0,
      icon: MessageIcon,
    },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">
        Selamat datang, {user?.name ?? 'Admin'}
      </h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon
                className={`h-4 w-4 ${stat.danger ? 'text-destructive' : 'text-muted-foreground'}`}
              />
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${stat.danger ? 'text-destructive' : ''}`}
              >
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Berita Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            {data?.berita_terbaru && data.berita_terbaru.length > 0 ? (
              <ul className="space-y-3">
                {data.berita_terbaru.map((berita) => (
                  <li
                    key={berita.id}
                    className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0"
                  >
                    <span className="text-sm font-medium">{berita.judul}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(berita.created_at).toLocaleDateString('id-ID')}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                Belum ada berita.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pesan Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            {data?.pesan_terbaru && data.pesan_terbaru.length > 0 ? (
              <ul className="space-y-3">
                {data.pesan_terbaru.map((pesan) => (
                  <li
                    key={pesan.id}
                    className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0"
                  >
                    <div>
                      <span className="text-sm font-medium">{pesan.nama}</span>
                      <p className="text-xs text-muted-foreground">
                        {pesan.subjek}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(pesan.created_at).toLocaleDateString('id-ID')}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                Belum ada pesan.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
