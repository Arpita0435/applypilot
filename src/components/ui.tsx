import type { ReactNode } from 'react'
import { Plane, Info } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Logo = ({ light = false }: { light?: boolean }) => (
  <Link to="/" className="flex items-center gap-2.5">
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-ice-400 to-frost-600 text-white shadow-lg shadow-ice-500/30"><Plane className="h-5 w-5" /></span>
    <span className={`font-display text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>ApplyPilot <span className="grad-text">AI</span></span>
  </Link>
)
export const PageHeader = ({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div><h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>{sub && <p className="mt-1 text-sm text-slate-500">{sub}</p>}</div>
    {children}
  </div>
)
export const Notice = ({ children }: { children: ReactNode }) => (
  <div className="mb-5 flex items-start gap-2 rounded-xl border border-ice-200 bg-ice-50 px-4 py-3 text-sm text-ice-600"><Info className="mt-0.5 h-4 w-4 shrink-0" /><div>{children}</div></div>
)
export const Empty = ({ icon, title, text, children }: { icon: ReactNode; title: string; text: string; children?: ReactNode }) => (
  <div className="card flex flex-col items-center py-14 text-center">
    <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-ice-50 text-ice-500">{icon}</div>
    <h3 className="text-lg font-bold">{title}</h3><p className="mb-5 mt-1 max-w-sm text-sm text-slate-500">{text}</p>{children}
  </div>
)
export const Progress = ({ value, className = '' }: { value: number; className?: string }) => (
  <div className={`h-2.5 w-full overflow-hidden rounded-full bg-slate-100 ${className}`}>
    <div className="h-full rounded-full bg-gradient-to-r from-ice-400 to-frost-500 transition-all duration-700" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
  </div>
)
export const Field = ({ label, error, children }: { label: string; error?: string; children: ReactNode }) => (
  <label className="block"><span className="mb-1.5 block text-sm font-semibold text-navy-800">{label}</span>{children}{error && <span className="mt-1 block text-xs text-rose-600">{error}</span>}</label>
)
export const Spinner = () => <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
export const ScoreRing = ({ score, size = 140 }: { score: number; size?: number }) => {
  const r = 52, c = 2 * Math.PI * r
  const color = score >= 80 ? '#10b981' : score >= 60 ? '#0ea5e9' : score >= 40 ? '#f59e0b' : '#f43f5e'
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="-rotate-90"><circle cx="60" cy="60" r={r} fill="none" stroke="#e2e8f0" strokeWidth="10" />
        <circle cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (c * score) / 100} style={{ transition: 'stroke-dashoffset .8s' }} /></svg>
      <div className="absolute inset-0 grid place-items-center text-center"><div><div className="font-display text-3xl font-extrabold text-navy-900">{score}</div><div className="-mt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">/ 100</div></div></div>
    </div>
  )
}
