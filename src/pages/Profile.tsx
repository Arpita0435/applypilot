import { useState, type FormEvent } from 'react'
import { AlertTriangle, Save } from 'lucide-react'
import { useApp } from '../store'
import { Field, PageHeader, Progress } from '../components/ui'
import { useNavigate } from 'react-router-dom'

const list = (s: string) => s.split(',').map((x) => x.trim()).filter(Boolean)
export default function Profile() {
  const { state, patch, toast, reset } = useApp()
  const nav = useNavigate()
  const p = state.profile
  const [f, setF] = useState({ name: p.name, email: p.email, education: p.education, skills: p.skills.join(', '), roles: p.roles.join(', '), locations: p.locations.join(', ') })
  const [err, setErr] = useState<Record<string, string>>({})
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })
  const filled = [f.name, f.email, f.education, f.skills, f.roles, f.locations].filter((x) => x.trim()).length + (state.resume ? 1 : 0)
  const pct = Math.round((filled / 7) * 100)
  const save = (e: FormEvent) => {
    e.preventDefault()
    const x: Record<string, string> = {}
    if (f.name.trim().length < 2) x.name = 'Name is required.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email.'
    setErr(x); if (Object.keys(x).length) return toast('Please fix the highlighted fields', 'err')
    patch({ profile: { name: f.name.trim(), email: f.email.trim(), education: f.education.trim(), skills: list(f.skills), roles: list(f.roles), locations: list(f.locations) } }); toast('Profile saved')
  }
  return (
    <div className="animate-fadeUp">
      <PageHeader title="Profile & Settings" sub="Used to personalise your resume drafts and cover letters." />
      <div className="card mb-6"><div className="mb-2 flex justify-between text-sm font-semibold"><span>Profile completion</span><span>{pct}%</span></div><Progress value={pct} /></div>
      <form onSubmit={save} className="card grid gap-4 sm:grid-cols-2" noValidate>
        <Field label="Full name" error={err.name}><input className="input" value={f.name} onChange={set('name')} /></Field>
        <Field label="Email" error={err.email}><input className="input" type="email" value={f.email} onChange={set('email')} /></Field>
        <div className="sm:col-span-2"><Field label="Education"><textarea className="input" rows={2} value={f.education} onChange={set('education')} /></Field></div>
        <div className="sm:col-span-2"><Field label="Skills (comma separated)"><input className="input" value={f.skills} onChange={set('skills')} /></Field></div>
        <Field label="Preferred job roles"><input className="input" placeholder="Data Analyst, Frontend Developer" value={f.roles} onChange={set('roles')} /></Field>
        <Field label="Preferred locations"><input className="input" placeholder="Pune, Remote" value={f.locations} onChange={set('locations')} /></Field>
        <div className="sm:col-span-2"><button className="btn-primary" type="submit"><Save className="h-4 w-4" />Save profile</button></div>
      </form>
      <div className="card mt-6 border-rose-200"><h3 className="mb-1 flex items-center gap-2 font-bold text-rose-700"><AlertTriangle className="h-5 w-5" />Reset workspace</h3><p className="mb-3 text-sm text-slate-500">Deletes everything stored in this browser (profile, resume, saved jobs, applications, challenge progress).</p>
        <button className="btn border border-rose-300 text-rose-700 hover:bg-rose-50" onClick={() => { if (window.confirm('Delete all local data? This cannot be undone.')) { reset(); nav('/') } }}>Delete all local data</button></div>
    </div>
  )
}
