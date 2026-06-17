'use client'

import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api-client'
import { IMG_BASE } from '@/lib/images'

export interface ProfileData {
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

export function useProfile() {
  return useQuery({
    queryKey: ['public-profile'],
    queryFn: async () => {
      const res = await api.get<{ success: boolean; data: ProfileData }>('/profile')
      return res.data.data
    },
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
  })
}

export function logoUrl(logo: string | null | undefined): string | null {
  if (!logo) return null
  return `${IMG_BASE}/storage/${logo}`
}
