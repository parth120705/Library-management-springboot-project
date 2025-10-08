import React from 'react'
import { Link } from 'react-router-dom'
import { Book, Users, HandCoins } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Dashboard() {
  const cards = [
    { to: '/books', title: 'Books', icon: <Book className="w-8 h-8"/>, desc: 'Manage library books, stock and details.' },
    { to: '/users', title: 'Users', icon: <Users className="w-8 h-8"/>, desc: 'Manage members and their status.' },
    { to: '/borrows', title: 'Borrow Records', icon: <HandCoins className="w-8 h-8"/>, desc: 'Borrow/return and view records.' },
  ]
  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Welcome back</h1>
        <p className="opacity-70 text-sm">Choose a section to manage your library</p>
      </div>
      <div className="flex flex-col gap-4">
        {cards.map((c, idx) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * idx, duration: 0.25 }}
          >
            <Link to={c.to} className="card bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/80 transition-all">
              <div className="card-body">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-zinc-800 text-primary">{c.icon}</div>
                  <h2 className="card-title">{c.title}</h2>
                </div>
                <p className="text-sm opacity-70">{c.desc}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
