'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeftIcon } from '@/components/shared/Icons'
import Link from 'next/link'

export default function CreateGalleryPage() {
  const { token } = useAuthStore()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ judul: '', deskripsi: '' })
  const [gambar, setGambar] = useState<File | null>(null)

  useEffect(() => {
    if (!token) router.push('/login')
  }, [token, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('judul', form.judul)
      fd.append('deskripsi', form.deskripsi)
      if (gambar) fd.append('gambar', gambar)
      await api.post('/admin/galleries', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      router.push('/admin/galleries')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  if (!token) return null

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon-sm" asChild>
          <Link href="/admin/galleries"><ArrowLeftIcon className="h-4 w-4" /></Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">Tambah Gallery</h1>
      </div>
      <Card>
        <CardHeader><CardTitle>Form Gallery</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
            <div className="space-y-2">
              <label className="text-sm font-medium">Judul</label>
              <Input value={form.judul} onChange={(e) => setForm({ ...form, judul: e.target.value })} placeholder="Judul gambar" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Deskripsi</label>
              <Textarea value={form.deskripsi} onChange={(e) => setForm({ ...form, deskripsi: e.target.value })} placeholder="Deskripsi gambar" rows={3} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Gambar</label>
              <Input type="file" accept="image/*" onChange={(e) => setGambar(e.target.files?.[0] ?? null)} required />
            </div>
            <div className="flex gap-3">
              <Button type="submit" disabled={loading}>{loading ? 'Menyimpan...' : 'Simpan'}</Button>
              <Button variant="outline" asChild><Link href="/admin/galleries">Batal</Link></Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
