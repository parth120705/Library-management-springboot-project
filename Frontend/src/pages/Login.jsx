import React, { useState } from 'react'
import { authEndpoints } from '../api/admin'
import { useAuthStore } from '../store/auth'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'
  const setAuth = useAuthStore((s) => s.setAuth)

  const [form, setForm] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await authEndpoints.login(form)
      setAuth({ token: res.data.token, username: form.username })
      navigate(from, { replace: true })
    } catch (err) {
      const data = err?.response?.data
      const msg = (data && (data.error || data.message)) || err?.message || 'Login failed'
      setError(String(msg))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="card w-full max-w-sm bg-zinc-900/70 backdrop-blur border border-zinc-800 shadow-xl"
      >
        <div className="card-body">
          <h2 className="card-title">Login</h2>
          {error && <div className="alert alert-error text-sm">{String(error)}</div>}
          <form onSubmit={onSubmit} className="space-y-3">
            <label className="form-control w-full">
              <div className="label"><span className="label-text">Username</span></div>
              <input className="input input-bordered w-full" value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})} required />
            </label>
            <label className="form-control w-full">
              <div className="label"><span className="label-text">Password</span></div>
              <input type="password" className="input input-bordered w-full" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} required />
            </label>
            <button className={`btn btn-primary w-full ${loading?'btn-disabled':''}`} disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          <p className="text-sm mt-2">No account? <Link className="link link-primary" to="/signup">Sign up</Link></p>
        </div>
      </motion.div>
    </div>
  )
}
