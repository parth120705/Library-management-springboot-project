import React, { useEffect, useState } from 'react'
import { adminUsersApi } from '../api/admin'
import { Pencil, Trash2, Plus, UserX } from 'lucide-react'
import { motion } from 'framer-motion'

const emptyUser = { name: '', email: '', active: true }

export default function UsersPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyUser)

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await adminUsersApi.list()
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
    setForm(emptyUser)
    setModalOpen(true)
  }
  const openEdit = (u) => {
    setEditingId(u.id)
    setForm({ name: u.name || '', email: u.email || '', active: u.active ?? true })
    setModalOpen(true)
  }
  const save = async (e) => {
    e.preventDefault()
    const action = editingId ? 'update' : 'create'
    if (!confirm(`Are you sure you want to ${action} this user?`)) return
    try {
      if (editingId) await adminUsersApi.update(editingId, form)
      else await adminUsersApi.create(form)
      setModalOpen(false)
      setSuccess(`User ${action}d successfully`)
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
  const deactivate = async (id) => {
    if (!confirm('Are you sure you want to deactivate this user?')) return
    try {
      await adminUsersApi.deactivate(id)
      setSuccess('User deactivated successfully')
      await load()
    } catch (e) {
      const data = e?.response?.data
      let msg
      if (typeof data === 'string') {
        try { const j = JSON.parse(data); msg = j.error || j.message || data } catch { msg = data }
      } else {
        msg = (data && (data.error || data.message)) || e?.message || 'Deactivate failed'
      }
      setError(String(msg))
    }
  }
  const remove = async (id) => {
    if (!confirm('Delete this user?')) return
    try {
      await adminUsersApi.remove(id)
      setSuccess('User deleted successfully')
      await load()
    } catch (e) {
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

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
        <h2 className="text-2xl font-semibold">Users</h2>
        <div className="flex gap-2">
          <button className="btn" onClick={load} disabled={loading}>Refresh</button>
          <button className="btn btn-primary" onClick={openCreate}><Plus className="w-4 h-4 mr-1"/> New User</button>
        </div>
      </div>
      {error && <div className="alert alert-error mb-3 text-sm">{error}</div>}
      {success && <div className="alert alert-success mb-3 text-sm">{success}</div>}

      <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.25 }} className="overflow-x-auto card bg-zinc-900/60 border border-zinc-800">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <span className={`badge ${u.active ? 'badge-success' : 'badge-ghost'}`}>{u.active ? 'Yes' : 'No'}</span>
                </td>
                <td className="flex gap-2">
                  <button className="btn btn-sm" onClick={()=>openEdit(u)}><Pencil className="w-4 h-4"/></button>
                  <button className="btn btn-sm btn-warning" onClick={()=>deactivate(u.id)}><UserX className="w-4 h-4"/></button>
                  <button className="btn btn-sm btn-error" onClick={()=>remove(u.id)}><Trash2 className="w-4 h-4"/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Modal */}
      {modalOpen && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">{editingId ? 'Edit User' : 'New User'}</h3>
            <form className="mt-3 space-y-3" onSubmit={save}>
              <label className="form-control">
                <div className="label"><span className="label-text">Name</span></div>
                <input className="input input-bordered" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
              </label>
              <label className="form-control">
                <div className="label"><span className="label-text">Email</span></div>
                <input type="email" className="input input-bordered" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
              </label>
              <label className="label cursor-pointer justify-start gap-2">
                <input type="checkbox" className="checkbox" checked={form.active} onChange={e=>setForm({...form, active:e.target.checked})} />
                <span className="label-text">Active</span>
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
