'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth-store'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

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

export default function ProfilePage() {
  const { token } = useAuthStore()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    nama_organisasi: '', visi: '', misi: '', sejarah: '', alamat: '', email: '', telepon: '',
  })
  const [currentLogo, setCurrentLogo] = useState<string | null>(null)
  const [currentFavicon, setCurrentFavicon] = useState<string | null>(null)
  const [logo, setLogo] = useState<File | null>(null)
  const [favicon, setFavicon] = useState<File | null>(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (!token) router.push('/login')
  }, [token, router])

  const { isLoading: profileLoading } = useQuery({
    queryKey: ['admin-profile'],
    queryFn: async () => {
      const res = await api.get('/admin/profile')
      const p = res.data.data as ProfileData
      setForm({
        nama_organisasi: p.nama_organisasi,
        visi: p.visi || '',
        misi: p.misi || '',
        sejarah: p.sejarah || '',
        alamat: p.alamat || '',
        email: p.email || '',
        telepon: p.telepon || '',
      })
      const base = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api').replace('/api', '')
      setCurrentLogo(p.logo ? `${base}/storage/${p.logo}` : null)
      setCurrentFavicon(p.favicon ? `${base}/storage/${p.favicon}` : null)
      return p
    },
    enabled: !!token,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)
    setLoading(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      if (logo) fd.append('logo', logo)
      if (favicon) fd.append('favicon', favicon)
      await api.post('/admin/profile', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  if (!token) return null

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Profil Organisasi</h1>

      {profileLoading ? (
        <div className="space-y-4"><Skeleton className="h-96 w-full rounded-xl" /></div>
      ) : (
        <Card>
          <CardHeader><CardTitle>Edit Profil</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
              {success && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">Profil berhasil disimpan.</div>}

              <div className="space-y-2">
                <label className="text-sm font-medium">Nama Organisasi</label>
                <Input value={form.nama_organisasi} onChange={(e) => setForm({ ...form, nama_organisasi: e.target.value })} required />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Telepon</label>
                  <Input value={form.telepon} onChange={(e) => setForm({ ...form, telepon: e.target.value })} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Alamat</label>
                <Textarea value={form.alamat} onChange={(e) => setForm({ ...form, alamat: e.target.value })} rows={2} />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Visi</label>
                  <Textarea value={form.visi} onChange={(e) => setForm({ ...form, visi: e.target.value })} rows={4} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Misi</label>
                  <Textarea value={form.misi} onChange={(e) => setForm({ ...form, misi: e.target.value })} rows={4} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Sejarah</label>
                <Textarea value={form.sejarah} onChange={(e) => setForm({ ...form, sejarah: e.target.value })} rows={6} />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Logo</label>
                  {currentLogo && (
                    <div className="mb-2 flex items-center gap-3 rounded-lg border bg-muted p-3">
                      <img src={currentLogo} alt="Current logo" className="h-12 w-auto rounded object-contain" />
                      <span className="text-xs text-muted-foreground">Logo saat ini</span>
                    </div>
                  )}
                  <Input type="file" accept="image/*" onChange={(e) => setLogo(e.target.files?.[0] ?? null)} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Favicon</label>
                  {currentFavicon && (
                    <div className="mb-2 flex items-center gap-3 rounded-lg border bg-muted p-3">
                      <img src={currentFavicon} alt="Current favicon" className="size-8 rounded object-contain" />
                      <span className="text-xs text-muted-foreground">Favicon saat ini</span>
                    </div>
                  )}
                  <Input type="file" accept="image/*" onChange={(e) => setFavicon(e.target.files?.[0] ?? null)} />
                </div>
              </div>

              <Button type="submit" disabled={loading}>{loading ? 'Menyimpan...' : 'Simpan'}</Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
