import { create } from 'zustand'
import api from '@/lib/api-client'

interface User {
  id: number
  name: string
  email: string
  is_admin: boolean
}

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true })
    try {
      const res = await api.post('/auth/login', { email, password })
      const data = res.data.data
      localStorage.setItem('auth_user', JSON.stringify(data.user))
      set({ user: data.user, token: data.token, isLoading: false })
    } catch (error: any) {
      set({ isLoading: false })
      throw error
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout')
    } catch {
      // proceed even if server request fails
    }
    localStorage.removeItem('auth_user')
    set({ user: null, token: null })
  },

  checkAuth: async () => {
    try {
      const res = await api.get('/auth/me')
      const data = res.data.data
      localStorage.setItem('auth_user', JSON.stringify(data.user))
      set({ user: data.user, token: null })
    } catch {
      localStorage.removeItem('auth_user')
      set({ user: null, token: null })
    }
  },
}))
