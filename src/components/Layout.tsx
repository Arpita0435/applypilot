import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, FileText, Search, Target, FilePenLine, Mail, ListChecks, Snowflake, User, Menu, X, LogOut } from 'lucide-react'
import { useApp } from '../store'
import { Logo } from './ui'

const NAV = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true }, { to: '/app/resume', label: 'Resume Manager', icon: FileText },
  { to: '/app/jobs', label: 'Job Discovery', icon: Search }, { to: '/app/match', label: 'AI Job Match', icon: Target },
  { to: '/app/builder', label: 'Resume Builder', icon: FilePenLine }, { to: '/app/cover-letter', label: 'Cover Letter', icon: Mail },
  { to: '/app/tracker', label: 'Application Tracker', icon: ListChecks }, { to: '/app/challenge', label: 'Winter Challenge', icon: Snowflake },
  { to: '/app/profile', label: 'Profile & Settings', icon: User },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { state, logout } = useApp()
  const nav = useNavigate()
  const side = (
    <div className="flex h-full flex-col bg-gradient-to-b from-navy-900 to-navy-950 p-4">
      <div className="mb-8 mt-1 flex items-center justify-between px-2"><Logo light /><button className="text-white/70 lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
      <nav className="flex-1 space-y-1">
        {NAV.map(({ to, label, icon: I, end }) => (
          <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
            className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-white/10 text-white shadow-inner' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}>
            <I className="h-[18px] w-[18px]" />{label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-300">
        <div className="mb-1 font-semibold text-white">{state.profile.name || 'Your account'}</div>{state.profile.email}
        <button onClick={() => { logout(); nav('/') }} className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 py-2 font-semibold text-white hover:bg-white/20"><LogOut className="h-4 w-4" />Log out</button>
      </div>
    </div>
  )
  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{side}</aside>
      {open && <div className="fixed inset-0 z-40 lg:hidden"><div className="absolute inset-0 bg-navy-950/60" onClick={() => setOpen(false)} /><div className="absolute inset-y-0 left-0 w-72">{side}</div></div>}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200/70 bg-white/80 px-4 py-3 backdrop-blur lg:px-8">
          <button className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-5 w-5" /></button>
          <div className="hidden text-sm text-slate-500 lg:block">❄️ Make Your Winter Break Count</div>
          {state.demo ? <span className="chip bg-amber-100 text-amber-700">DEMO WORKSPACE · sample data</span> : <span className="chip bg-ice-100 text-ice-600">Local mode · data stays in this browser</span>}
        </header>
        <main className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  )
}
