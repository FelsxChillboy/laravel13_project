'use client'

import { useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import api from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth-store'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ArrowLeftIcon } from '@/components/shared/Icons'

interface ContactDetail {
  id: number
  nama: string
  email: string
  subjek: string
  pesan: string
  is_read: boolean
  created_at: string
}

export default function ContactDetailPage() {
  const { token } = useAuthStore()
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  useEffect(() => {
    if (!token) router.push('/login')
  }, [token, router])

  const { data, isLoading } = useQuery({
    queryKey: ['admin-contact', id],
    queryFn: async () => {
      const res = await api.get(`/admin/contacts/${id}`)
      return res.data.data as ContactDetail
    },
    enabled: !!token && !!id,
  })

  if (!token) return null

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon-sm" asChild>
          <Link href="/admin/contacts"><ArrowLeftIcon className="h-4 w-4" /></Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">Detail Pesan</h1>
      </div>

      {isLoading ? (
        <Card><CardContent className="p-6"><Skeleton className="h-48 w-full" /></CardContent></Card>
      ) : data ? (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{data.subjek}</CardTitle>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                data.is_read
                  ? 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                  : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
              }`}>
                {data.is_read ? 'Dibaca' : 'Baru'}
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Nama</p>
                <p>{data.nama}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Email</p>
                <p>{data.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tanggal</p>
                <p>{new Date(data.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
            <div>
              <p className="mb-1 text-sm font-medium text-muted-foreground">Pesan</p>
              <div className="rounded-lg bg-muted p-4">
                <p className="whitespace-pre-wrap">{data.pesan}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : null}
    </div>
  )
}
