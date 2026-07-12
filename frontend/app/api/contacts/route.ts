import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import {
  createAuthResponse,
  createErrorResponse,
  createNotFoundResponse,
} from '@/lib/auth'

export async function GET() {
  try {
    const profile = await prisma.profile.findFirst()

    if (!profile) {
      return createNotFoundResponse('Profil tidak ditemukan')
    }

    return createAuthResponse(profile)
  } catch {
    return createErrorResponse('Gagal mengambil data profil', 500)
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nama, email, subjek, pesan } = body

    const errors: Record<string, string> = {}

    if (!nama || typeof nama !== 'string' || !nama.trim()) {
      errors.nama = 'Nama wajib diisi'
    }

    if (!email || typeof email !== 'string' || !email.trim()) {
      errors.email = 'Email wajib diisi'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Format email tidak valid'
    }

    if (!subjek || typeof subjek !== 'string' || !subjek.trim()) {
      errors.subjek = 'Subjek wajib diisi'
    }

    if (!pesan || typeof pesan !== 'string' || !pesan.trim()) {
      errors.pesan = 'Pesan wajib diisi'
    }

    if (Object.keys(errors).length > 0) {
      return createErrorResponse('Validasi gagal', 422)
    }

    const contact = await prisma.contact.create({
      data: {
        nama: nama.trim(),
        email: email.trim(),
        subjek: subjek.trim(),
        pesan: pesan.trim(),
      },
    })

    return createAuthResponse(contact, 201)
  } catch {
    return createErrorResponse('Gagal mengirim pesan kontak', 500)
  }
}
