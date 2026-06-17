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
import { legalProductSchema } from '@/lib/schemas'

interface LegalProductData {
  id: number
  judul: string
  deskripsi: string | null
  link: string
  status: string
}

export default function EditLegalProductPage() {
  const { token } = useAuthStore()
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({
    judul: '',
    deskripsi: '',
    link: '',
    status: 'draft',
  })

  useEffect(() => {
    if (!token) router.push('/login')
  }, [token, router])

  const { data: product, isLoading: productLoading } = useQuery({
    queryKey: ['admin-legal-product-edit', id],
    queryFn: async () => {
      const res = await api.get(`/admin/legal-products/${id}`)
      return res.data.data as LegalProductData
    },
    enabled: !!token && !!id,
  })

  useEffect(() => {
    if (product) {
      setForm({
        judul: product.judul,
        deskripsi: product.deskripsi || '',
        link: product.link,
        status: product.status,
      })
    }
  }, [product])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    const result = legalProductSchema.safeParse(form)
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
      fd.append('deskripsi', form.deskripsi)
      fd.append('link', form.link)
      fd.append('status', form.status)
      fd.append('_method', 'PUT')

      await api.post(`/admin/legal-products/${id}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      router.push('/admin/legal-products')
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

  if (productLoading) {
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
          <Link href="/admin/legal-products">
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">Edit Produk Hukum</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Form Produk Hukum</CardTitle>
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
                placeholder="Masukkan judul produk hukum"
              />
              {errors.judul && (
                <p className="text-xs text-destructive">{errors.judul}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Deskripsi</label>
              <Textarea
                value={form.deskripsi}
                onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
                placeholder="Deskripsi produk hukum"
                rows={4}
              />
              {errors.deskripsi && (
                <p className="text-xs text-destructive">{errors.deskripsi}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Link Google Drive</label>
              <Input
                value={form.link}
                onChange={(e) => setForm({ ...form, link: e.target.value })}
                placeholder="https://drive.google.com/..."
              />
              {errors.link && (
                <p className="text-xs text-destructive">{errors.link}</p>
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

            <div className="flex gap-3">
              <Button type="submit" disabled={loading}>
                {loading ? 'Menyimpan...' : 'Simpan'}
              </Button>
              <Button variant="outline" asChild>
                <Link href="/admin/legal-products">Batal</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
