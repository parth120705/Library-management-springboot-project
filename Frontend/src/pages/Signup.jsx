import React, { useState } from 'react'
import { authEndpoints } from '../api/admin'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      await authEndpoints.signup(form)
      setSuccess('Account created. You can login now.')
      setTimeout(()=>navigate('/login'), 800)
    } catch (err) {
      const data = err?.response?.data
      const msg = (data && (data.error || data.message)) || err?.message || 'Signup failed'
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
          <h2 className="card-title">Sign Up</h2>
          {error && <div className="alert alert-error text-sm">{String(error)}</div>}
          {success && <div className="alert alert-success text-sm">{String(success)}</div>}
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
              {loading ? 'Creating...' : 'Create account'}
            </button>
          </form>
          <p className="text-sm mt-2">Have an account? <Link className="link link-primary" to="/login">Login</Link></p>
        </div>
      </motion.div>
    </div>
  )
}
