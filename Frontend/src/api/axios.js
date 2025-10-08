import axios from 'axios'
import { useAuthStore } from '../store/auth'

// Use relative paths in development so Vite proxy avoids CORS.
// You can still override with env if needed, but default to '' (same-origin).
const AUTH_API_BASE = import.meta.env.VITE_AUTH_API_BASE || ''
const BORROW_API_BASE = import.meta.env.VITE_BORROW_API_BASE || ''

export const authApi = axios.create({ baseURL: AUTH_API_BASE })
export const borrowApi = axios.create({ baseURL: BORROW_API_BASE })

const withAuth = (config) => {
  const { token, adminId } = useAuthStore.getState()
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  // Auto-append adminId query param for admin and borrows endpoints
  const url = config.url || ''
  const needsAdminId = url.startsWith('/admin') || url.startsWith('/borrows')
  if (needsAdminId) {
    let aid = adminId
    if (!aid) {
      const st = useAuthStore.getState()
      aid = st?.username || ''
    }
    if (!aid && typeof localStorage !== 'undefined') {
      try {
        const persisted = JSON.parse(localStorage.getItem('auth-store') || '{}')
        aid = persisted?.state?.adminId || persisted?.state?.username || ''
      } catch {}
    }
    config.params = { ...(config.params || {}), adminId: aid }
  }
  return config
}

authApi.interceptors.request.use(withAuth)
borrowApi.interceptors.request.use(withAuth)

// Auto-logout on 401 responses
const onResponseError = (error) => {
  const status = error?.response?.status
  if (status === 401) {
    try { useAuthStore.getState().logout() } catch {}
  }
  return Promise.reject(error)
}

authApi.interceptors.response.use((r) => r, onResponseError)
borrowApi.interceptors.response.use((r) => r, onResponseError)

export const setAuthHeader = (token) => {
  if (token) {
    authApi.defaults.headers.common['Authorization'] = `Bearer ${token}`
    borrowApi.defaults.headers.common['Authorization'] = `Bearer ${token}`
  } else {
    delete authApi.defaults.headers.common['Authorization']
    delete borrowApi.defaults.headers.common['Authorization']
  }
}
