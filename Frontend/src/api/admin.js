import { authApi } from './axios'

// Admin Users endpoints are under /admin/users via auth-service (8080)
export const adminUsersApi = {
  list: () => authApi.get('/admin/users'),
  get: (id) => authApi.get(`/admin/users/${id}`),
  create: (data) => authApi.post('/admin/users', data),
  update: (id, data) => authApi.put(`/admin/users/${id}`, data),
  deactivate: (id) => authApi.patch(`/admin/users/${id}/deactivate`),
  remove: (id) => authApi.delete(`/admin/users/${id}`),
}

// Admin Books endpoints are under /admin/books via auth-service (8080)
export const adminBooksApi = {
  list: () => authApi.get('/admin/books'),
  get: (id) => authApi.get(`/admin/books/${id}`),
  create: (data) => authApi.post('/admin/books', data),
  update: (id, data) => authApi.put(`/admin/books/${id}`, data),
  updateStock: (id, stock) => authApi.patch(`/admin/books/${id}/stock`, null, { params: { stock } }),
  remove: (id) => authApi.delete(`/admin/books/${id}`),
}

// Auth endpoints
export const authEndpoints = {
  login: (payload) => authApi.post('/auth/login', payload),
  signup: (payload) => authApi.post('/auth/register', payload),
}
