import React, { useEffect, useState } from 'react'
import { borrowsApi } from '../api/borrows'
import { RotateCcw, SendHorizonal, Search } from 'lucide-react'
import { motion } from 'framer-motion'

export default function BorrowsPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [borrowForm, setBorrowForm] = useState({ userId: '', bookId: '', days: 14 })
  const [filter, setFilter] = useState({ userId: '', bookId: '' })

  const load = async () => {
    setLoading(true)
    setError(''); setSuccess('')
    try {
      let res
      if (filter.userId) res = await borrowsApi.listByUser(filter.userId)
      else if (filter.bookId) res = await borrowsApi.listByBook(filter.bookId)
      else res = await borrowsApi.list()
      setItems(res.data || [])
    } catch (e) {
      const data = e?.response?.data
      let msg
      if (typeof data === 'string') {
        try { const j = JSON.parse(data); msg = j.error || j.message || data } catch { msg = data }
      } else {
        msg = (data && (data.error || data.message)) || e?.message
      }
      setError(String(msg))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const borrow = async (e) => {
    e.preventDefault()
    if (!confirm('Are you sure you want to create this borrow record?')) return
    try {
      await borrowsApi.borrow({
        userId: Number(borrowForm.userId),
        bookId: Number(borrowForm.bookId),
        days: Number(borrowForm.days) || 14,
      })
      setBorrowForm({ userId: '', bookId: '', days: 14 })
      setSuccess('Borrow record created successfully')
      await load()
    } catch (e) {
      const data = e?.response?.data
      let msg
      if (typeof data === 'string') {
        try { const j = JSON.parse(data); msg = j.error || j.message || data } catch { msg = data }
      } else {
        msg = (data && (data.error || data.message)) || e?.message || 'Borrow failed'
      }
      setError(String(msg))
    }
  }

  const returnBook = async (id) => {
    if (!confirm('Are you sure you want to return this book?')) return
    try { await borrowsApi.returnBook(id); setSuccess('Book returned successfully'); await load() } catch (e) {
      const data = e?.response?.data
      let msg
      if (typeof data === 'string') {
        try { const j = JSON.parse(data); msg = j.error || j.message || data } catch { msg = data }
      } else {
        msg = (data && (data.error || data.message)) || e?.message || 'Return failed'
      }
      setError(String(msg))
    }
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-3 md:items-end md:justify-between mb-4">
        {/* Filters */}
        <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.25 }} className="card bg-zinc-900/60 border border-zinc-800 w-full md:w-auto">
          <div className="card-body">
            <h3 className="card-title text-base">Filter</h3>
            <div className="flex gap-2 items-end">
              <label className="form-control">
                <div className="label"><span className="label-text">User ID</span></div>
                <input className="input input-bordered" value={filter.userId} onChange={e=>setFilter(f=>({...f, userId:e.target.value, bookId:''}))} />
              </label>
              <span className="opacity-50">or</span>
              <label className="form-control">
                <div className="label"><span className="label-text">Book ID</span></div>
                <input className="input input-bordered" value={filter.bookId} onChange={e=>setFilter(f=>({...f, bookId:e.target.value, userId:''}))} />
              </label>
              <button className="btn btn-neutral" onClick={load}><Search className="w-4 h-4"/></button>
            </div>
          </div>
        </motion.div>

        {/* Borrow Form */}
        <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.25, delay:0.05 }} className="card bg-zinc-900/60 border border-zinc-800 w-full md:w-auto">
          <div className="card-body">
            <h3 className="card-title text-base">Borrow a Book</h3>
            <form className="flex flex-col md:flex-row gap-2 items-end" onSubmit={borrow}>
              <label className="form-control">
                <div className="label"><span className="label-text">User ID</span></div>
                <input className="input input-bordered" value={borrowForm.userId} onChange={e=>setBorrowForm(f=>({...f, userId:e.target.value}))} required />
              </label>
              <label className="form-control">
                <div className="label"><span className="label-text">Book ID</span></div>
                <input className="input input-bordered" value={borrowForm.bookId} onChange={e=>setBorrowForm(f=>({...f, bookId:e.target.value}))} required />
              </label>
              <label className="form-control">
                <div className="label"><span className="label-text">Days</span></div>
                <input type="number" min="1" className="input input-bordered" value={borrowForm.days} onChange={e=>setBorrowForm(f=>({...f, days:e.target.value}))} />
              </label>
              <button className="btn btn-primary"><SendHorizonal className="w-4 h-4 mr-1"/> Borrow</button>
            </form>
          </div>
        </motion.div>
      </div>

      {error && <div className="alert alert-error mb-3 text-sm">{error}</div>}
      {success && <div className="alert alert-success mb-3 text-sm">{success}</div>}

      <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.25 }} className="overflow-x-auto card bg-zinc-900/60 border border-zinc-800">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>User ID</th>
              <th>Book ID</th>
              <th>Borrowed At</th>
              <th>Due Date</th>
              <th>Returned At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map(rec => (
              <tr key={rec.id || rec._id}>
                <td>{rec.id || rec._id}</td>
                <td>{rec.userId}</td>
                <td>{rec.bookId}</td>
                <td>{rec.borrowedAt}</td>
                <td>{rec.dueDate}</td>
                <td>{rec.returnedAt || '-'}</td>
                <td>
                  {!rec.returnedAt && (
                    <button className="btn btn-sm btn-primary gap-1" onClick={()=>returnBook(rec.id || rec._id)}>
                      <RotateCcw className="w-4 h-4"/> <span>Return</span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
