# Library Management Frontend (React + Vite)

A React Vite frontend for the Library Management backend. It uses TailwindCSS + DaisyUI, Zustand for state, Lucide React for icons, and a shared Axios instance with interceptors.

## Tech Stack
- React 18 + Vite
- TailwindCSS + DaisyUI
- Zustand (with persistence)
- Axios (with token + adminId interceptors)
- React Router v6
- Lucide React icons

## Backend Alignment
This app expects the following backend microservices (based on your Spring Boot services):
- auth-service: `http://localhost:8080`
  - `POST /auth/register` → signup
  - `POST /auth/login` → returns `{ token }`
  - Admin management proxy endpoints:
    - `GET /admin/users?adminId=...`
    - `POST /admin/users?adminId=...`
    - `PUT /admin/users/{id}?adminId=...`
    - `PATCH /admin/users/{id}/deactivate?adminId=...`
    - `DELETE /admin/users/{id}?adminId=...`
    - `GET /admin/books?adminId=...`
    - `POST /admin/books?adminId=...`
    - `PUT /admin/books/{id}?adminId=...`
    - `PATCH /admin/books/{id}/stock?stock=NEW_STOCK&adminId=...`
    - `DELETE /admin/books/{id}?adminId=...`
- borrow-record-service: `http://localhost:8083`
  - `GET /borrows?adminId=...`
  - `GET /borrows/user/{userId}?adminId=...`
  - `GET /borrows/book/{bookId}?adminId=...`
  - `POST /borrows` with body `{ userId, bookId, days }` and `?adminId=...`
  - `POST /borrows/{id}/return?adminId=...`

The frontend automatically appends `adminId` as a query parameter for all `/admin/*` and borrow endpoints, and adds an `Authorization: Bearer <token>` header if logged in.

## Project Structure
- `src/api/axios.js` → Axios instances + interceptors
- `src/api/admin.js` → Admin Users/Books endpoints via auth-service
- `src/api/borrows.js` → Borrow endpoints
- `src/store/auth.js` → Zustand auth store with persistence
- `src/pages/Login.jsx` → Login page
- `src/pages/Signup.jsx` → Signup page
- `src/pages/Dashboard.jsx` → Dashboard with navigation to Books/Users/Borrows
- `src/pages/BooksPage.jsx` → CRUD for Books (+ quick stock update)
- `src/pages/UsersPage.jsx` → CRUD + deactivate for Users
- `src/pages/BorrowsPage.jsx` → List/filter records + borrow/return actions
- `src/App.jsx` → Router + Protected routes + App shell

## Environment Variables
Copy `.env.example` to `.env` and adjust as needed:

```
VITE_AUTH_API_BASE=http://localhost:8080
VITE_BORROW_API_BASE=http://localhost:8083
```

## Getting Started
1. Install dependencies
   ```bash
   npm install
   ```
2. Create `.env` (optional; defaults match backend ports above)
3. Run the dev server
   ```bash
   npm run dev
   ```
4. Open the app at the URL Vite prints (default: http://localhost:5173)

## Notes
- The auth store sets `adminId` equal to the `username` after login. If your backend expects a different admin identifier, update `src/store/auth.js` accordingly.
- Response interceptors auto-logout on HTTP 401.
- DaisyUI themes are enabled (light/dark/cupcake). Change default by setting `data-theme` on `<html>` in `index.html`.
