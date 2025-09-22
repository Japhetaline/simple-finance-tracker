import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 rounded-b-2xl shadow bg-gradient-to-r from-gray-50 to-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-base font-semibold tracking-tight">
          Simple Finance Tracker
        </Link>

        <button
          aria-label="Toggle navigation"
          className="sm:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100"
          onClick={() => setOpen((v) => !v)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
            <path fillRule="evenodd" d="M3.75 5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm0 6a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm0 6a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
          </svg>
        </button>

        <div className="hidden sm:flex gap-6 text-sm">
          <NavLink to="/" end className={({isActive}) => `hover:underline ${isActive ? 'text-blue-600' : ''}`}>Dashboard</NavLink>
          <NavLink to="/transactions" className={({isActive}) => `hover:underline ${isActive ? 'text-blue-600' : ''}`}>Transactions</NavLink>
        </div>
      </nav>

      {open && (
        <div className="sm:hidden border-t">
          <div className="max-w-6xl mx-auto px-4 py-2 flex flex-col gap-2">
            <NavLink to="/" end className={({isActive}) => `py-1 ${isActive ? 'text-blue-600' : ''}`} onClick={() => setOpen(false)}>Dashboard</NavLink>
            <NavLink to="/transactions" className={({isActive}) => `py-1 ${isActive ? 'text-blue-600' : ''}`} onClick={() => setOpen(false)}>Transactions</NavLink>
          </div>
        </div>
      )}
    </header>
  )
}


