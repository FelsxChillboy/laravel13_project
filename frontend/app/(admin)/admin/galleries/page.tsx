'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import api from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth-store'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import { PlusIcon, EditIcon, TrashIcon } from '@/components/shared/Icons'
import { IMG_BASE } from '@/lib/images'
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog'

interface GalleryItem {
  id: number
  judul: string
  deskripsi: string | null
  gambar: string
  is_featured: boolean
}

interface PaginationMeta {
  page: number
  per_page: number
  total: number
  total_pages: number
}

export default function GalleriesPage() {
  const { token } = useAuthStore()
  const router = useRouter()
  const queryClient = useQueryClient()
  const [page, setPage] = useState(1)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    if (!token) router.push('/login')
  }, [token, router])

  const { data, isLoading } = useQuery({
    queryKey: ['admin-galleries', page],
    queryFn: async () => {
      const res = await api.get('/admin/galleries', { params: { page } })
      return { items: res.data.data as GalleryItem[], meta: res.data.meta as PaginationMeta }
    },
    enabled: !!token,
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => { await api.delete(`/admin/galleries/${id}`) },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-galleries'] })
      setMessage({ type: 'success', text: 'Gallery berhasil dihapus' })
      setDeleteId(null)
      setTimeout(() => setMessage(null), 3000)
    },
    onError: () => {
      setMessage({ type: 'error', text: 'Gagal menghapus gallery' })
      setDeleteId(null)
      setTimeout(() => setMessage(null), 3000)
    },
  })

  if (!token) return null

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Gallery</h1>
        <Button asChild>
          <Link href="/admin/galleries/create">
            <PlusIcon className="mr-1 h-4 w-4" />
            Tambah Gallery
          </Link>
        </Button>
      </div>

      {message && (
        <div className={`rounded-lg border px-4 py-3 text-sm ${
          message.type === 'success'
            ? 'border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300'
            : 'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300'
        }`}>
          {message.text}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      ) : (
        <>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Gambar</TableHead>
                  <TableHead>Judul</TableHead>
                  <TableHead>Featured</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.items && data.items.length > 0 ? (
                  data.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <img
                          src={`${IMG_BASE}/storage/${item.gambar}`}
                          alt={item.judul}
                          className="h-12 w-16 rounded object-cover"
                        />
                      </TableCell>
                      <TableCell className="font-medium">{item.judul}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          item.is_featured
                            ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                            : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                        }`}>
                          {item.is_featured ? 'Featured' : 'No'}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon-sm" asChild>
                            <Link href={`/admin/galleries/${item.id}`}>
                              <EditIcon className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="ghost" size="icon-sm" onClick={() => setDeleteId(item.id)}>
                            <TrashIcon className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground">Belum ada gallery.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {data?.meta && data.meta.total_pages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                Sebelumnya
              </Button>
              <span className="text-sm text-muted-foreground">Halaman {data.meta.page} dari {data.meta.total_pages}</span>
              <Button variant="outline" size="sm" disabled={page >= data.meta.total_pages} onClick={() => setPage((p) => p + 1)}>
                Selanjutnya
              </Button>
            </div>
          )}
        </>
      )}

      <Dialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus Gallery</DialogTitle>
            <DialogDescription>Apakah anda yakin ingin menghapus gallery ini?</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Batal</Button>
            <Button variant="destructive" onClick={() => deleteId && deleteMutation.mutate(deleteId)} disabled={deleteMutation.isPending}>
              {deleteMutation.isPending ? 'Menghapus...' : 'Hapus'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
