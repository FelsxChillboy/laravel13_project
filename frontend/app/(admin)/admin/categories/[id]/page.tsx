'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import api from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth-store'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ArrowLeftIcon } from '@/components/shared/Icons'
import Link from 'next/link'

export default function EditCategoryPage() {
  const { token } = useAuthStore()
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const [nama, setNama] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!token) router.push('/login')
  }, [token, router])

  const { isLoading: catLoading } = useQuery({
    queryKey: ['admin-category-edit', id],
    queryFn: async () => {
      const res = await api.get(`/admin/categories/${id}`)
      setNama(res.data.data.nama)
      return res.data.data
    },
    enabled: !!token && !!id,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.put(`/admin/categories/${id}`, { nama })
      router.push('/admin/categories')
    } catch (err: any) {
      setError(err.response?.data?.errors?.nama?.[0] || err.response?.data?.message || 'Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  if (!token) return null

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon-sm" asChild>
          <Link href="/admin/categories"><ArrowLeftIcon className="h-4 w-4" /></Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">Edit Kategori</h1>
      </div>
      <Card>
        <CardHeader><CardTitle>Form Kategori</CardTitle></CardHeader>
        <CardContent>
          {catLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-32" />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
              <div className="space-y-2">
                <label className="text-sm font-medium">Nama Kategori</label>
                <Input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Masukkan nama kategori" required />
              </div>
              <div className="flex gap-3">
                <Button type="submit" disabled={loading}>{loading ? 'Menyimpan...' : 'Simpan'}</Button>
                <Button variant="outline" asChild><Link href="/admin/categories">Batal</Link></Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
