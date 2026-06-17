'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import api from '@/lib/api-client'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { PageHero } from '@/components/shared/PageHero'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { contactSchema } from '@/lib/schemas'
import { fadeUp } from '@/lib/animations'
import type { ContactFormData } from '@/lib/schemas'

interface ProfileContact {
  alamat: string
  email: string
  telepon: string
}

export default function KontakPage() {
  const [form, setForm] = useState<ContactFormData>({ nama: '', email: '', subjek: '', pesan: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState('')

  const { data: profile } = useQuery({
    queryKey: ['contact-profile'],
    queryFn: async () => {
      const res = await api.get('/contacts')
      return res.data.data as ProfileContact
    },
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setServerError('')
    setSuccess(false)

    const result = contactSchema.safeParse(form)
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ContactFormData
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message
        }
      }
      setErrors(fieldErrors)
      return
    }

    setLoading(true)
    try {
      await api.post('/contacts', form)
      setSuccess(true)
      setForm({ nama: '', email: '', subjek: '', pesan: '' })
    } catch (err: any) {
      setServerError(err.response?.data?.message || 'Gagal mengirim pesan.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <PublicLayout>
      <PageHero title="Kontak" description="Hubungi kami untuk informasi lebih lanjut" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="mb-6 text-h2 font-semibold">Kirim Pesan</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {serverError && (
                <div className="rounded-lg border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {serverError}
                </div>
              )}
              {success && (
                <div className="rounded-lg border border-primary-light/20 bg-primary-light/10 px-4 py-3 text-sm text-primary-light">
                  Pesan berhasil dikirim. Kami akan menghubungi Anda segera.
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">Nama</label>
                <Input
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  placeholder="Nama lengkap"
                  required
                />
                {errors.nama && <p className="text-xs text-destructive">{errors.nama}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  type="email"
                  placeholder="email@example.com"
                  required
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Subjek</label>
                <Input
                  value={form.subjek}
                  onChange={(e) => setForm({ ...form, subjek: e.target.value })}
                  placeholder="Subjek pesan"
                  required
                />
                {errors.subjek && <p className="text-xs text-destructive">{errors.subjek}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Pesan</label>
                <Textarea
                  value={form.pesan}
                  onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                  placeholder="Tulis pesan Anda..."
                  rows={5}
                  required
                />
                {errors.pesan && <p className="text-xs text-destructive">{errors.pesan}</p>}
              </div>
              <Button type="submit" disabled={loading} className="bg-accent text-accent-foreground hover:bg-accent/90">
                {loading ? 'Mengirim...' : 'Kirim Pesan'}
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <h2 className="mb-6 text-h2 font-semibold">Informasi Kontak</h2>
            {!profile ? (
              <div className="space-y-4">
                <Skeleton className="h-28 w-full rounded-xl" />
                <Skeleton className="h-28 w-full rounded-xl" />
                <Skeleton className="h-28 w-full rounded-xl" />
              </div>
            ) : (
              <div className="space-y-4">
                {[
                  { title: 'Alamat', value: profile.alamat, linkType: 'text' as const, icon: 'M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z' },
                  { title: 'Email', value: profile.email, linkType: 'email' as const, icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
                  { title: 'Telepon', value: profile.telepon, linkType: 'phone' as const, icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' },
                ].map((item) => (
                  <Card key={item.title}>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <svg className="size-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                        </svg>
                        <CardTitle className="text-base">{item.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {item.linkType === 'email' ? (
                        <a href={`mailto:${item.value}`} className="text-muted-foreground hover:text-accent transition-colors underline underline-offset-2">
                          {item.value}
                        </a>
                      ) : item.linkType === 'phone' ? (
                        <a
                          href={`https://wa.me/${item.value.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-accent transition-colors underline underline-offset-2"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{item.value}</p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            <div className="mt-8 rounded-xl border bg-surface-alt p-6 text-center">
              <p className="font-semibold text-foreground">Hubungi Kami via WhatsApp</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Tim kami siap membantu Anda
              </p>
              <Button asChild className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="https://wa.me/+6281292675810" target="_blank" rel="noopener noreferrer">
                  Chat WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </PublicLayout>
  )
}
