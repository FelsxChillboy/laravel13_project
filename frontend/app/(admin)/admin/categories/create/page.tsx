'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeftIcon } from '@/components/shared/Icons'
import Link from 'next/link'

export default function CreateCategoryPage() {
  const { token } = useAuthStore()
  const router = useRouter()
  const [nama, setNama] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!token) router.push('/login')
  }, [token, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.post('/admin/categories', { nama })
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
        <h1 className="text-2xl font-bold tracking-tight">Tambah Kategori</h1>
      </div>
      <Card>
        <CardHeader><CardTitle>Form Kategori</CardTitle></CardHeader>
        <CardContent>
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
        </CardContent>
      </Card>
    </div>
  )
}
