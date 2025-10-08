import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { setAuthHeader } from '../api/axios'

export const useAuthStore = create(persist((set, get) => ({
  token: null,
  username: '',
  adminId: '',
  setAuth: ({ token, username }) => {
    set({ token, username, adminId: username })
    setAuthHeader(token)
  },
  logout: () => {
    set({ token: null, username: '', adminId: '' })
    setAuthHeader(null)
    // redirect if available
    if (typeof window !== 'undefined') {
      window.location.href = '/login'
    }
  },
}), { name: 'auth-store' }))
