import { borrowApi } from './axios'

export const borrowsApi = {
  list: () => borrowApi.get('/borrows'),
  listByUser: (userId) => borrowApi.get(`/borrows/user/${userId}`),
  listByBook: (bookId) => borrowApi.get(`/borrows/book/${bookId}`),
  borrow: (payload) => borrowApi.post('/borrows', payload),
  returnBook: (recordId) => borrowApi.post(`/borrows/${recordId}/return`),
}
