'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import api from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth-store'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ArrowLeftIcon } from '@/components/shared/Icons'
import Link from 'next/link'
import { IMG_BASE } from '@/lib/images'
import { newsSchema } from '@/lib/schemas'

interface Category {
  id: number
  nama: string
}

interface NewsData {
  id: number
  judul: string
  kategori_id: number
  penulis: string
  status: string
  excerpt: string
  konten: string
  gambar: string | null
}

export default function EditNewsPage() {
  const { token } = useAuthStore()
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({
    judul: '',
    kategori_id: '',
    penulis: '',
    status: 'draft',
    excerpt: '',
    konten: '',
  })
  const [gambar, setGambar] = useState<File | null>(null)

  useEffect(() => {
    if (!token) router.push('/login')
  }, [token, router])

  const { data: news, isLoading: newsLoading } = useQuery({
    queryKey: ['admin-news-edit', id],
    queryFn: async () => {
      const res = await api.get(`/admin/news/${id}`)
      return res.data.data as NewsData
    },
    enabled: !!token && !!id,
  })

  const { data: categories } = useQuery({
    queryKey: ['categories-list'],
    queryFn: async () => {
      const res = await api.get('/admin/categories')
      return res.data.data?.data ?? res.data.data ?? []
    },
    enabled: !!token,
  })

  useEffect(() => {
    if (news) {
      setForm({
        judul: news.judul,
        kategori_id: String(news.kategori_id),
        penulis: news.penulis,
        status: news.status,
        excerpt: news.excerpt || '',
        konten: news.konten || '',
      })
    }
  }, [news])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    const result = newsSchema.safeParse(form)
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      for (const issue of result.error.issues) {
        fieldErrors[issue.path[0] as string] = issue.message
      }
      setErrors(fieldErrors)
      return
    }

    setLoading(true)

    try {
      const fd = new FormData()
      fd.append('judul', form.judul)
      if (form.kategori_id) fd.append('kategori_id', form.kategori_id)
      fd.append('penulis', form.penulis)
      fd.append('status', form.status)
      fd.append('excerpt', form.excerpt)
      fd.append('konten', form.konten)
      fd.append('_method', 'PUT')
      if (gambar) fd.append('gambar', gambar)

      await api.post(`/admin/news/${id}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      router.push('/admin/news')
    } catch (err: any) {
      if (err.response?.data?.errors) {
        const fieldErrors: Record<string, string> = {}
        for (const [key, msgs] of Object.entries(err.response.data.errors)) {
          fieldErrors[key] = (msgs as string[]).join(', ')
        }
        setErrors(fieldErrors)
      } else if (err.response?.data?.message) {
        setErrors({ general: err.response.data.message })
      } else {
        setErrors({ general: 'Terjadi kesalahan' })
      }
    } finally {
      setLoading(false)
    }
  }

  if (!token) return null

  if (newsLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96 w-full rounded-xl" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon-sm" asChild>
          <Link href="/admin/news">
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">Edit Berita</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Form Berita</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.general && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
                {errors.general}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium">Judul</label>
              <Input
                value={form.judul}
                onChange={(e) => setForm({ ...form, judul: e.target.value })}
                placeholder="Masukkan judul berita"
              />
              {errors.judul && (
                <p className="text-xs text-destructive">{errors.judul}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Kategori</label>
              <Select
                value={form.kategori_id}
                onValueChange={(v) => setForm({ ...form, kategori_id: v ?? '' })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih kategori" />
                </SelectTrigger>
                <SelectContent>
                  {(categories ?? []).map((cat: Category) => (
                    <SelectItem key={cat.id} value={String(cat.id)}>
                      {cat.nama}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.kategori_id && (
                <p className="text-xs text-destructive">{errors.kategori_id}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Penulis</label>
              <Input
                value={form.penulis}
                onChange={(e) => setForm({ ...form, penulis: e.target.value })}
                placeholder="Nama penulis"
              />
              {errors.penulis && (
                <p className="text-xs text-destructive">{errors.penulis}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select
                value={form.status}
                onValueChange={(v) => setForm({ ...form, status: v ?? 'draft' })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Gambar</label>
              {news?.gambar && (
                <div className="mb-2">
                  <img
                    src={`${IMG_BASE}/storage/${news.gambar}`}
                    alt="Current"
                    className="h-32 w-48 rounded-lg object-cover"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    Gambar saat ini
                  </p>
                </div>
              )}
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => setGambar(e.target.files?.[0] ?? null)}
              />
              {errors.gambar && (
                <p className="text-xs text-destructive">{errors.gambar}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Excerpt</label>
              <Textarea
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                placeholder="Ringkasan berita"
                rows={3}
              />
              {errors.excerpt && (
                <p className="text-xs text-destructive">{errors.excerpt}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Konten</label>
              <Textarea
                value={form.konten}
                onChange={(e) => setForm({ ...form, konten: e.target.value })}
                placeholder="Isi berita"
                rows={12}
              />
              {errors.konten && (
                <p className="text-xs text-destructive">{errors.konten}</p>
              )}
            </div>

            <div className="flex gap-3">
              <Button type="submit" disabled={loading}>
                {loading ? 'Menyimpan...' : 'Simpan'}
              </Button>
              <Button variant="outline" asChild>
                <Link href="/admin/news">Batal</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
