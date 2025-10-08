import React, { useEffect, useState } from 'react'
import { adminBooksApi } from '../api/admin'
import { Pencil, Trash2, Plus, Package2 } from 'lucide-react'
import { motion } from 'framer-motion'

const emptyBook = { title: '', author: '', isbn: '', stock: 0 }

export default function BooksPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyBook)
  const [stockUpdate, setStockUpdate] = useState({ id: null, stock: 0 })

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await adminBooksApi.list()
      setItems(res.data || [])
    } catch (e) {
      setError(String(e?.response?.data || e.message))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyBook)
    setModalOpen(true)
  }
  const openEdit = (b) => {
    setEditingId(b.id)
    setForm({ title: b.title, author: b.author, isbn: b.isbn, stock: b.stock })
    setModalOpen(true)
  }
  const save = async (e) => {
    e.preventDefault()
    const action = editingId ? 'update' : 'create'
    if (!confirm(`Are you sure you want to ${action} this book?`)) return
    setError(''); setSuccess('')
    if (Number(form.stock) < 0) {
      setError('Stock cannot be negative')
      return
    }
    try {
      if (editingId) await adminBooksApi.update(editingId, form)
      else await adminBooksApi.create(form)
      setModalOpen(false)
      setSuccess(`Book ${action}d successfully`)
      await load()
    } catch (e) {
      const data = e?.response?.data
      let msg
      if (typeof data === 'string') {
        try { const j = JSON.parse(data); msg = j.error || j.message || data } catch { msg = data }
      } else {
        msg = (data && (data.error || data.message)) || e?.message || 'Failed to save'
      }
      setError(String(msg))
    }
  }
  const remove = async (id) => {
    if (!confirm('Delete this book?')) return
    setError(''); setSuccess('')
    try { await adminBooksApi.remove(id); setSuccess('Book deleted successfully'); await load() } catch (e) {
      const data = e?.response?.data
      let msg
      if (typeof data === 'string') {
        try { const j = JSON.parse(data); msg = j.error || j.message || data } catch { msg = data }
      } else {
        msg = (data && (data.error || data.message)) || e?.message || 'Delete failed'
      }
      setError(String(msg))
    }
  }
  const updateStock = async () => {
    if (!stockUpdate.id) { setError('Please enter a Book ID'); return }
    // Validate numeric positive ID
    const idNum = Number(stockUpdate.id)
    if (!Number.isInteger(idNum) || idNum <= 0) { setError('Enter a valid Book ID'); return }
    if (!confirm('Are you sure you want to update stock for this book?')) return
    setError(''); setSuccess('')
    if (Number(stockUpdate.stock) < 0) {
      setError('Stock cannot be negative')
      return
    }
    try {
      await adminBooksApi.updateStock(idNum, Number(stockUpdate.stock));
      setStockUpdate({ id: null, stock: 0 });
      setSuccess('Stock updated successfully')
      await load()
    } catch (e) {
      const status = e?.response?.status
      const data = e?.response?.data
      let msg
      if (typeof data === 'string') {
        try { const j = JSON.parse(data); msg = j.error || j.message || data } catch { msg = data }
      } else {
        msg = (data && (data.error || data.message)) || e?.message || 'Stock update failed'
      }
      if (status === 404) msg = 'Book ID not found'
      setError(String(msg))
    }
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
        <h2 className="text-2xl font-semibold">Books</h2>
        <div className="flex gap-2">
          <button className="btn" onClick={load} disabled={loading}>Refresh</button>
          <button className="btn btn-primary" onClick={openCreate}><Plus className="w-4 h-4 mr-1"/> New Book</button>
        </div>
      </div>
      {error && <div className="alert alert-error mb-3 text-sm">{error}</div>}
      {success && <div className="alert alert-success mb-3 text-sm">{success}</div>}
      <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.25 }} className="overflow-x-auto card bg-zinc-900/60 border border-zinc-800">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>ISBN</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(b => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.isbn}</td>
                <td>{b.stock}</td>
                <td className="flex gap-2">
                  <button className="btn btn-sm" onClick={()=>openEdit(b)}><Pencil className="w-4 h-4"/></button>
                  <button className="btn btn-sm btn-error" onClick={()=>remove(b.id)}><Trash2 className="w-4 h-4"/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Quick Stock Update */}
      <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.25, delay:0.05 }} className="mt-4 card bg-zinc-900/60 border border-zinc-800">
        <div className="card-body">
          <h3 className="card-title"><Package2 className="w-5 h-5 mr-1"/> Update Stock</h3>
          <div className="flex gap-2 items-end">
            <label className="form-control">
              <div className="label"><span className="label-text">Book ID</span></div>
              <input className="input input-bordered" value={stockUpdate.id || ''} onChange={e=>setStockUpdate(s=>({...s, id:e.target.value}))} />
            </label>
            <label className="form-control">
              <div className="label"><span className="label-text">New Stock</span></div>
              <input type="number" min="0" className="input input-bordered" value={stockUpdate.stock} onChange={e=>setStockUpdate(s=>({...s, stock:e.target.value}))} />
            </label>
            <button className="btn btn-secondary" onClick={updateStock}>Apply</button>
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      {modalOpen && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">{editingId ? 'Edit Book' : 'New Book'}</h3>
            <form className="mt-3 space-y-3" onSubmit={save}>
              <label className="form-control">
                <div className="label"><span className="label-text">Title</span></div>
                <input className="input input-bordered" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
              </label>
              <label className="form-control">
                <div className="label"><span className="label-text">Author</span></div>
                <input className="input input-bordered" value={form.author} onChange={e=>setForm({...form, author:e.target.value})} required />
              </label>
              <label className="form-control">
                <div className="label"><span className="label-text">ISBN</span></div>
                <input className="input input-bordered" value={form.isbn} onChange={e=>setForm({...form, isbn:e.target.value})} required />
              </label>
              <label className="form-control">
                <div className="label"><span className="label-text">Stock</span></div>
                <input type="number" min="0" className="input input-bordered" value={form.stock} onChange={e=>setForm({...form, stock:Number(e.target.value)})} required />
              </label>
              <div className="modal-action">
                <button type="button" className="btn" onClick={()=>setModalOpen(false)}>Cancel</button>
                <button className="btn btn-primary" type="submit">Save</button>
              </div>
            </form>
          </div>
          <form method="dialog" className="modal-backdrop" onClick={()=>setModalOpen(false)}>
            <button>close</button>
          </form>
        </dialog>
      )}
    </div>
  )
}
