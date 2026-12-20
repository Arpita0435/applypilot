import type { Application, Status } from '../types'
import { STATUSES } from '../types'

// LOCAL SERVICE: state lives in the store (localStorage). Replace with GET/POST/PATCH /applications later.
export const submitted = (apps: Application[]) => apps.filter((a) => (['Applied', 'Interview', 'Rejected', 'Selected'] as Status[]).includes(a.status))
export const countByStatus = (apps: Application[]) => STATUSES.map((s) => ({ status: s, count: apps.filter((a) => a.status === s).length }))
export const statusColor: Record<Status, string> = {
  Saved: 'bg-slate-100 text-slate-700', Prepared: 'bg-ice-100 text-ice-600', Applied: 'bg-indigo-100 text-indigo-700',
  Interview: 'bg-amber-100 text-amber-700', Rejected: 'bg-rose-100 text-rose-700', Selected: 'bg-emerald-100 text-emerald-700',
}
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })
