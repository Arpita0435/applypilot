import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bookmark, BookmarkCheck, Briefcase, Building2, ExternalLink, MapPin, Search, Target, Wallet } from 'lucide-react'
import { useApp } from '../store'
import { Empty, Notice, PageHeader } from '../components/ui'
import { locations, searchJobs } from '../services/jobService'
import type { Job } from '../types'

export default function Jobs() {
  const { state, toggleSave, track, log, toast } = useApp()
  const nav = useNavigate()
  const [f, setF] = useState({ q: '', location: '', type: '', exp: '' })
  const [savedOnly, setSavedOnly] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const list = useMemo(() => searchJobs(f).filter((j) => !savedOnly || state.saved.includes(j.id)), [f, savedOnly, state.saved])
  const sel = (k: keyof typeof f, opts: string[], all: string) => (
    <select className="input" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })}><option value="">{all}</option>{opts.map((o) => <option key={o}>{o}</option>)}</select>
  )
  const apply = (j: Job) => {
    window.open(j.url, '_blank', 'noopener,noreferrer'); track(j, 'Prepared'); log(`Opened application link for ${j.title}`)
    toast('Opened the (demo) link. Mark it Applied in the tracker once you submit.')
  }
  return (
    <div className="animate-fadeUp">
      <PageHeader title="Job Discovery" sub="Search jobs and internships and save the ones you like." />
      <Notice><b>Demo listings:</b> companies and links below are fictional samples, not real vacancies. A permitted job-data API can replace <code>jobService.ts</code> later.</Notice>
      <div className="card mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative sm:col-span-2"><Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" /><input className="input pl-9" placeholder="Search title, company or skill" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} /></div>
        {sel('location', locations(), 'All locations')}{sel('type', ['Internship', 'Full-time'], 'All job types')}{sel('exp', ['Fresher', '0-2 yrs'], 'All experience')}
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={savedOnly} onChange={(e) => setSavedOnly(e.target.checked)} />Saved only ({state.saved.length})</label>
        <button className="btn-ghost lg:col-start-5" onClick={() => { setF({ q: '', location: '', type: '', exp: '' }); setSavedOnly(false) }}>Clear filters</button>
      </div>
      {list.length === 0 ? <Empty icon={<Search className="h-6 w-6" />} title="No jobs match" text="Try removing a filter or searching a different skill." /> : (
        <div className="grid gap-5 md:grid-cols-2">
          {list.map((j) => {
            const saved = state.saved.includes(j.id), m = state.matches[j.id]
            return (
              <div key={j.id} className="card flex flex-col">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div><h3 className="text-lg font-bold">{j.title}</h3><p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500"><Building2 className="h-3.5 w-3.5" />{j.company}</p></div>
                  <button onClick={() => toggleSave(j)} aria-label={saved ? 'Unsave job' : 'Save job'} className={`rounded-lg p-2 ${saved ? 'bg-ice-100 text-ice-600' : 'text-slate-400 hover:bg-slate-100'}`}>{saved ? <BookmarkCheck className="h-5 w-5" /> : <Bookmark className="h-5 w-5" />}</button>
                </div>
                <div className="mb-3 flex flex-wrap gap-1.5">
                  <span className="chip bg-slate-100"><MapPin className="h-3 w-3" />{j.location}</span>
                  <span className={`chip ${j.type === 'Internship' ? 'bg-frost-400/20 text-frost-600' : 'bg-ice-100 text-ice-600'}`}><Briefcase className="h-3 w-3" />{j.type}</span>
                  {j.exp === 'Fresher' && <span className="chip bg-emerald-100 text-emerald-700">Fresher friendly</span>}
                  {j.salary && <span className="chip bg-slate-100"><Wallet className="h-3 w-3" />{j.salary}</span>}
                  <span className="chip bg-amber-100 text-amber-700">DEMO</span>
                  {m && <span className="chip bg-navy-900 text-white">Match {m.score}</span>}
                </div>
                <p className="text-sm text-slate-600">{j.desc}</p>
                {open === j.id && <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm"><b>Required skills:</b> {j.skills.join(', ')}</div>}
                <div className="mt-3 flex flex-wrap gap-1.5">{j.skills.slice(0, 5).map((s) => <span key={s} className="chip bg-ice-50 text-ice-600">{s}</span>)}</div>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  <button className="btn-ghost px-3 py-2" onClick={() => setOpen(open === j.id ? null : j.id)}>{open === j.id ? 'Hide' : 'Details'}</button>
                  <button className="btn-ghost px-3 py-2" onClick={() => nav(`/app/match?job=${j.id}`)}><Target className="h-4 w-4" />Match</button>
                  <button className="btn-primary px-3 py-2" onClick={() => apply(j)}>Apply <ExternalLink className="h-4 w-4" /></button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
