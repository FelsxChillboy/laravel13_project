import { z } from 'zod'

export const contactSchema = z.object({
  nama: z
    .string()
    .min(1, 'Nama harus diisi')
    .max(255, 'Nama maksimal 255 karakter'),
  email: z
    .string()
    .min(1, 'Email harus diisi')
    .email('Format email tidak valid'),
  subjek: z
    .string()
    .min(1, 'Subjek harus diisi')
    .max(255, 'Subjek maksimal 255 karakter'),
  pesan: z
    .string()
    .min(1, 'Pesan harus diisi'),
})

export const newsSchema = z.object({
  judul: z.string().min(1, 'Judul harus diisi').max(255),
  kategori_id: z.string().optional(),
  penulis: z.string().optional(),
  status: z.enum(['draft', 'published']),
  excerpt: z.string().optional(),
  konten: z.string().min(1, 'Konten harus diisi'),
})

export const legalProductSchema = z.object({
  judul: z.string().min(1, 'Judul harus diisi').max(255),
  deskripsi: z.string().optional(),
  link: z.string().min(1, 'Link harus diisi'),
  status: z.enum(['draft', 'published']),
})

export type ContactFormData = z.infer<typeof contactSchema>
export type NewsFormData = z.infer<typeof newsSchema>
export type LegalProductFormData = z.infer<typeof legalProductSchema>
