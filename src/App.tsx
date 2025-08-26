import React from 'react'
import { Link, Outlet, NavLink } from 'react-router-dom'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="container py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-2xl bg-black"></div>
            <Link to="/" className="font-semibold">Peer Career Advisors</Link>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <NavLink to="/#how" className="hover:opacity-80">How it works</NavLink>
            <NavLink to="/advisors" className="hover:opacity-80">Advisors</NavLink>
            <NavLink to="/pricing" className="hover:opacity-80">Pricing</NavLink>
            <NavLink to="/faq" className="hover:opacity-80">FAQ</NavLink>
          </nav>
          <Link to="/join" className="px-4 py-2 rounded-xl bg-black text-white text-sm hover:opacity-90">Join waitlist</Link>
        </div>
      </header>
      <Outlet />
      <footer className="border-t bg-white">
        <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">© {new Date().getFullYear()} Peer Career Advisors</p>
          <div className="flex items-center gap-4 text-sm">
            <a href="#" className="hover:opacity-80">Terms</a>
            <a href="#" className="hover:opacity-80">Privacy</a>
            <Link to="/join" className="px-3 py-2 rounded-xl bg-black text-white hover:opacity-90">Join waitlist</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
