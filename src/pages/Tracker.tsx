import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, History, ListChecks, Search, Trash2 } from 'lucide-react'
import { useApp } from '../store'
import { Empty, PageHeader, Progress } from '../components/ui'
import { STATUSES, type Status } from '../types'
import { fmtDate, statusColor, submitted } from '../services/applicationService'
import { getJob } from '../services/jobService'

export default function Tracker() {
  const { state, setStatus, removeApp, toast } = useApp()
  const [q, setQ] = useState('')
  const [flt, setFlt] = useState<'' | Status>('')
  const apps = useMemo(() => state.apps.filter((a) => (!flt || a.status === flt) && (!q || `${a.title} ${a.company}`.toLowerCase().includes(q.toLowerCase()))), [state.apps, q, flt])
  const prog = state.apps.length ? Math.round((submitted(state.apps).length / state.apps.length) * 100) : 0
  return (
    <div className="animate-fadeUp">
      <PageHeader title="Application Tracker" sub="Update statuses yourself. Nothing is ever submitted on your behalf." />
      <div className="card mb-6"><div className="mb-2 flex justify-between text-sm"><span className="font-semibold">Submission progress</span><span className="text-slate-500">{submitted(state.apps).length} of {state.apps.length} tracked roles submitted</span></div><Progress value={prog} /></div>
      <div className="card mb-6 grid gap-3 sm:grid-cols-[1fr_200px]">
        <div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" /><input className="input pl-9" placeholder="Search by role or company" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <select className="input" value={flt} onChange={(e) => setFlt(e.target.value as Status | '')}><option value="">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      {state.apps.length === 0 ? <Empty icon={<ListChecks className="h-6 w-6" />} title="Nothing tracked yet" text="Save a job or open an application link and it will appear here."><Link to="/app/jobs" className="btn-primary">Browse jobs</Link></Empty> : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STATUSES.map((s) => {
            const col = apps.filter((a) => a.status === s)
            return (
              <div key={s} className="w-72 shrink-0 rounded-2xl bg-slate-100/70 p-3">
                <div className="mb-3 flex items-center justify-between px-1"><span className={`chip ${statusColor[s]}`}>{s}</span><span className="text-xs font-semibold text-slate-400">{col.length}</span></div>
                <div className="space-y-3">
                  {col.length === 0 && <p className="px-1 py-6 text-center text-xs text-slate-400">No applications</p>}
                  {col.map((a) => {
                    const job = getJob(a.jobId)
                    return (
                      <div key={a.id} className="rounded-xl bg-white p-3.5 shadow-sm">
                        <div className="font-semibold text-navy-900">{a.title}</div><div className="text-sm text-slate-500">{a.company}</div>
                        <div className="mt-2 text-xs text-slate-400">Updated {fmtDate(a.updatedAt)}</div>
                        <select aria-label="Change status" className="input mt-2 py-1.5 text-xs" value={a.status} onChange={(e) => { setStatus(a.id, e.target.value as Status); toast(`Moved to ${e.target.value}`) }}>{STATUSES.map((x) => <option key={x}>{x}</option>)}</select>
                        <details className="mt-2 text-xs text-slate-500"><summary className="flex cursor-pointer items-center gap-1"><History className="h-3 w-3" />History</summary><ul className="mt-1 space-y-0.5 pl-4">{a.history.map((h, i) => <li key={i}>{h.status} · {fmtDate(h.at)}</li>)}</ul></details>
                        <div className="mt-2 flex items-center justify-between">{job ? <a href={job.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs font-semibold text-ice-600">Job link (demo) <ExternalLink className="h-3 w-3" /></a> : <span />}
                          <button aria-label="Remove application" className="rounded p-1 text-slate-400 hover:text-rose-600" onClick={() => { removeApp(a.id); toast('Removed from tracker') }}><Trash2 className="h-4 w-4" /></button></div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
