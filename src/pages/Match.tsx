import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { CheckCircle2, AlertTriangle, FilePenLine, Mail, Target, Lightbulb } from 'lucide-react'
import { useApp } from '../store'
import { Empty, Notice, PageHeader, ScoreRing, Spinner } from '../components/ui'
import { getJob, getJobs } from '../services/jobService'
import { matchJob, scoreLabel } from '../services/matchingService'

export default function Match() {
  const { state, patch, log, toast } = useApp()
  const [sp, setSp] = useSearchParams()
  const nav = useNavigate()
  const [jobId, setJobId] = useState(sp.get('job') || getJobs()[0].id)
  const [busy, setBusy] = useState(false)
  useEffect(() => { const j = sp.get('job'); if (j) setJobId(j) }, [sp])
  const job = getJob(jobId), res = state.matches[jobId]
  if (!state.resume) return <><PageHeader title="AI Job Match" /><Empty icon={<Target className="h-6 w-6" />} title="Add a resume first" text="Matching compares your resume skills with a job."><Link to="/app/resume" className="btn-primary">Go to Resume Manager</Link></Empty></>

  const run = () => {
    if (!job || !state.resume) return
    setBusy(true)
    setTimeout(() => {
      const r = matchJob(state.resume!.skills, job)
      patch({ matches: { ...state.matches, [job.id]: r } }); log(`Matched resume with ${job.title} · score ${r.score}`); toast(`Match score: ${r.score}/100`); setBusy(false)
    }, 700)
  }
  return (
    <div className="animate-fadeUp">
      <PageHeader title="AI Job Match" sub="Compare your resume with a job and see exactly what to improve." />
      <Notice><b>Demo logic:</b> scores come from a rule-based skill comparison, not a live AI model. Bedrock replaces <code>matchingService.ts</code> later.</Notice>
      <div className="card mb-6 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div><span className="mb-1.5 block text-sm font-semibold">Resume</span><div className="input bg-slate-50">{state.resume.fileName}{state.resume.sample ? ' (demo)' : ''}</div></div>
        <label><span className="mb-1.5 block text-sm font-semibold">Job</span>
          <select className="input" value={jobId} onChange={(e) => { setJobId(e.target.value); setSp({ job: e.target.value }) }}>{getJobs().map((j) => <option key={j.id} value={j.id}>{j.title} · {j.company}</option>)}</select></label>
        <button className="btn-primary" onClick={run} disabled={busy}>{busy ? <Spinner /> : <Target className="h-4 w-4" />}{busy ? 'Analysing…' : 'Run match'}</button>
      </div>
      {!res ? <Empty icon={<Target className="h-6 w-6" />} title="No report yet" text={`Run a match for ${job?.title ?? 'this job'} to see your compatibility report.`} /> : job && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card flex flex-col items-center text-center"><ScoreRing score={res.score} size={170} /><h3 className="mt-4 text-xl font-bold">{scoreLabel(res.score)}</h3><p className="mt-1 text-sm text-slate-500">{res.matched.length} of {job.skills.length} required skills found on your resume.</p>
            <div className="mt-5 flex w-full flex-col gap-2"><button className="btn-ghost" onClick={() => nav(`/app/builder?job=${job.id}`)}><FilePenLine className="h-4 w-4" />Tailor resume</button><button className="btn-ghost" onClick={() => nav(`/app/cover-letter?job=${job.id}`)}><Mail className="h-4 w-4" />Write cover letter</button></div></div>
          <div className="space-y-6 lg:col-span-2">
            <div className="card"><h3 className="mb-3 flex items-center gap-2 font-bold"><CheckCircle2 className="h-5 w-5 text-emerald-500" />Matching skills</h3><div className="flex flex-wrap gap-2">{res.matched.length ? res.matched.map((s) => <span key={s} className="chip bg-emerald-100 text-emerald-700">{s}</span>) : <span className="text-sm text-slate-400">None yet.</span>}</div></div>
            <div className="card"><h3 className="mb-3 flex items-center gap-2 font-bold"><AlertTriangle className="h-5 w-5 text-amber-500" />Missing skills</h3><div className="flex flex-wrap gap-2">{res.missing.length ? res.missing.map((s) => <span key={s} className="chip bg-amber-100 text-amber-700">{s}</span>) : <span className="text-sm text-slate-400">Nothing missing. Great coverage!</span>}</div></div>
            <div className="card"><h3 className="mb-2 font-bold">Why this score?</h3><p className="text-sm text-slate-600">Score = share of required skills you already list (up to 90 points) plus a small bonus for breadth of skills (up to 10). It reflects keywords only; read the full job description too.</p>
              <h3 className="mb-2 mt-5 flex items-center gap-2 font-bold"><Lightbulb className="h-5 w-5 text-ice-500" />Recommendations</h3><ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600">{res.tips.map((t, i) => <li key={i}>{t}</li>)}</ul></div>
          </div>
        </div>
      )}
    </div>
  )
}
