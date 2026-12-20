import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import type { Job, State, Status } from './types'
import { DEMO_PROFILE, DEMO_RESUME, EMPTY_PROFILE, demoApps } from './data/demo'

const KEY = 'applypilot-ai-v1'
const uid = () => Math.random().toString(36).slice(2, 10)
const nowIso = () => new Date().toISOString()
const initial: State = { loggedIn: false, demo: false, profile: EMPTY_PROFILE, resume: null, saved: [], apps: [], matches: {}, drafts: {}, challenge: { mode: '7', done: {} }, activity: [] }

function load(): State {
  try { const r = localStorage.getItem(KEY); return r ? { ...initial, ...JSON.parse(r) } : initial } catch { return initial }
}
const withLog = (s: State, text: string): State => ({ ...s, activity: [{ id: uid(), text, at: nowIso() }, ...s.activity].slice(0, 30) })

interface Ctx {
  state: State
  patch: (p: Partial<State>) => void
  log: (t: string) => void
  toast: (m: string, kind?: 'ok' | 'err') => void
  login: (email: string, name?: string) => void
  loginDemo: () => void
  logout: () => void
  toggleSave: (job: Job) => void
  track: (job: Job, status: Status) => void
  setStatus: (id: string, status: Status) => void
  removeApp: (id: string) => void
  reset: () => void
}
const C = createContext<Ctx>(null as unknown as Ctx)
export const useApp = () => useContext(C)

export function Provider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)
  const [toasts, setToasts] = useState<{ id: string; m: string; kind: 'ok' | 'err' }[]>([])
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage full or blocked */ } }, [state])

  const toast = useCallback((m: string, kind: 'ok' | 'err' = 'ok') => {
    const id = uid(); setToasts((t) => [...t, { id, m, kind }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])
  const patch = useCallback((p: Partial<State>) => setState((s) => ({ ...s, ...p })), [])
  const log = useCallback((t: string) => setState((s) => withLog(s, t)), [])
  const login = (email: string, name?: string) => setState((s) => withLog({ ...s, loggedIn: true, demo: false, profile: { ...s.profile, email, name: name || s.profile.name } }, 'Signed in'))
  const loginDemo = () => setState((s) => withLog({ ...s, loggedIn: true, demo: true, profile: DEMO_PROFILE, resume: DEMO_RESUME, apps: s.apps.length ? s.apps : demoApps(), saved: s.saved.length ? s.saved : ['j1', 'j7', 'j2', 'j9'] }, 'Loaded demo workspace (sample data)'))
  const logout = () => setState((s) => ({ ...s, loggedIn: false }))
  const reset = () => { localStorage.removeItem(KEY); setState(initial) }

  const track = (job: Job, status: Status) => setState((s) => {
    const ex = s.apps.find((a) => a.jobId === job.id)
    if (ex) return s
    const app = { id: uid(), jobId: job.id, title: job.title, company: job.company, status, updatedAt: nowIso(), history: [{ status, at: nowIso() }] }
    return withLog({ ...s, apps: [app, ...s.apps] }, `Tracking ${job.title} at ${job.company} as ${status}`)
  })
  const toggleSave = (job: Job) => {
    const was = state.saved.includes(job.id)
    setState((s) => {
      if (was) return withLog({ ...s, saved: s.saved.filter((x) => x !== job.id), apps: s.apps.filter((a) => !(a.jobId === job.id && a.status === 'Saved')) }, `Unsaved ${job.title}`)
      const app = { id: uid(), jobId: job.id, title: job.title, company: job.company, status: 'Saved' as Status, updatedAt: nowIso(), history: [{ status: 'Saved' as Status, at: nowIso() }] }
      return withLog({ ...s, saved: [...s.saved, job.id], apps: s.apps.some((a) => a.jobId === job.id) ? s.apps : [app, ...s.apps] }, `Saved ${job.title} at ${job.company}`)
    })
    toast(was ? 'Removed from saved jobs' : 'Job saved')
  }
  const setStatus = (id: string, status: Status) => setState((s) => {
    const a = s.apps.find((x) => x.id === id); if (!a || a.status === status) return s
    return withLog({ ...s, apps: s.apps.map((x) => x.id === id ? { ...x, status, updatedAt: nowIso(), history: [...x.history, { status, at: nowIso() }] } : x) }, `${a.title} moved to ${status}`)
  })
  const removeApp = (id: string) => setState((s) => ({ ...s, apps: s.apps.filter((a) => a.id !== id) }))

  return (
    <C.Provider value={{ state, patch, log, toast, login, loginDemo, logout, toggleSave, track, setStatus, removeApp, reset }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="flex animate-fadeUp items-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-medium text-white shadow-2xl">
            {t.kind === 'ok' ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <AlertCircle className="h-4 w-4 text-rose-400" />}{t.m}
          </div>
        ))}
      </div>
    </C.Provider>
  )
}
