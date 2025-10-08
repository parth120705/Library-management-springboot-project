import React from 'react'
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom'
import { LogOut, Book, Users, HandCoins } from 'lucide-react'
import { useAuthStore } from './store/auth'
import { useThemeStore } from './store/theme'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import BooksPage from './pages/BooksPage'
import UsersPage from './pages/UsersPage'
import BorrowsPage from './pages/BorrowsPage'
import { motion, AnimatePresence } from 'framer-motion'

function Protected({ children }) {
  const token = useAuthStore((s) => s.token)
  const location = useLocation()
  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}

function Shell({ children }) {
  const logout = useAuthStore((s) => s.logout)
  const username = useAuthStore((s) => s.username)
  const location = useLocation()
  const nextTheme = useThemeStore((s) => s.nextTheme)
  const theme = useThemeStore((s) => s.theme)
  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-zinc-900 text-zinc-100">
      <div className="navbar sticky top-0 z-20 bg-zinc-900/70 backdrop-blur border-b border-zinc-800">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-xl normal-case"> Library Management System</Link>
        </div>
        <div className="flex-none gap-2">
          <button className="btn btn-sm" title={`Theme: ${theme}`} onClick={nextTheme}>Theme</button>
          <span className="mr-2 opacity-80">{username}</span>
          <button className="btn btn-sm btn-outline btn-primary" onClick={logout}>
            <LogOut className="w-4 h-4 mr-1" /> Logout
          </button>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="container-center"
        >
          {children}
        </motion.main>
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/"
        element={
          <Protected>
            <Shell>
              <Dashboard />
            </Shell>
          </Protected>
        }
      />

      <Route
        path="/books"
        element={
          <Protected>
            <Shell>
              <div className="flex items-center gap-2 mb-4">
                <Book className="w-5 h-5" />
                <h2 className="text-xl font-semibold">Books</h2>
              </div>
              <BooksPage />
            </Shell>
          </Protected>
        }
      />

      <Route
        path="/users"
        element={
          <Protected>
            <Shell>
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5" />
                <h2 className="text-xl font-semibold">Users</h2>
              </div>
              <UsersPage />
            </Shell>
          </Protected>
        }
      />

      <Route
        path="/borrows"
        element={
          <Protected>
            <Shell>
              <div className="flex items-center gap-2 mb-4">
                <HandCoins className="w-5 h-5" />
                <h2 className="text-xl font-semibold">Borrow Records</h2>
              </div>
              <BorrowsPage />
            </Shell>
          </Protected>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
