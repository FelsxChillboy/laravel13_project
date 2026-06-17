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
  setAuth: (user: User, token: string) => void
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  loadFromStorage: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,

  setCookie: (name: string, value: string, days: number) => {
    if (typeof document === 'undefined') return
    const maxAge = days * 24 * 60 * 60
    document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`
  },

  removeCookie: (name: string) => {
    if (typeof document === 'undefined') return
    document.cookie = `${name}=; path=/; max-age=0`
  },

  setAuth: (user, token) => {
    localStorage.setItem('auth_token', token)
    localStorage.setItem('auth_user', JSON.stringify(user))
    set({ user, token })
  },

  login: async (email, password) => {
    set({ isLoading: true })
    try {
      const res = await api.post('/login', { email, password })
      const data = res.data.data
      localStorage.setItem('auth_token', data.token)
      localStorage.setItem('auth_user', JSON.stringify(data.user))
      document.cookie = `auth_token=${data.token}; path=/; max-age=604800; SameSite=Lax`
      set({ user: data.user, token: data.token, isLoading: false })
    } catch (error: any) {
      set({ isLoading: false })
      throw error
    }
  },

  logout: async () => {
    try {
      await api.post('/logout')
    } catch {
      // proceed even if server request fails
    }
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    document.cookie = 'auth_token=; path=/; max-age=0'
    set({ user: null, token: null })
  },

  loadFromStorage: () => {
    const token = localStorage.getItem('auth_token')
    const userStr = localStorage.getItem('auth_user')
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr)
        document.cookie = `auth_token=${token}; path=/; max-age=604800; SameSite=Lax`
        set({ user, token })
      } catch {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
      }
    }
  },
}))
