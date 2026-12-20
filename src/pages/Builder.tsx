import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Download, FilePenLine, RotateCcw, Save, Wand2 } from 'lucide-react'
import { useApp } from '../store'
import { Empty, Notice, PageHeader, Spinner } from '../components/ui'
import { getJob, getJobs } from '../services/jobService'
import { baseDraft, downloadPdf, tailorResume } from '../services/aiService'
import type { Draft } from '../types'

export default function Builder() {
  const { state, patch, toast, log } = useApp()
  const [sp, setSp] = useSearchParams()
  const [jobId, setJobId] = useState(sp.get('job') || getJobs()[0].id)
  const job = getJob(jobId)
  const [d, setD] = useState<Draft>(() => state.drafts[jobId] || baseDraft(state.resume, state.profile))
  const [busy, setBusy] = useState(false)
  useEffect(() => { setD(state.drafts[jobId] || baseDraft(state.resume, state.profile)) }, [jobId]) // eslint-disable-line
  if (!state.resume && !state.profile.skills.length) return <><PageHeader title="Resume Builder" /><Empty icon={<FilePenLine className="h-6 w-6" />} title="Add a resume first" text="The builder starts from your own resume content."><Link to="/app/resume" className="btn-primary">Go to Resume Manager</Link></Empty></>
  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setD({ ...d, [k]: e.target.value })
  const tailor = async () => { if (!job) return; setBusy(true); setD(await tailorResume(state.resume, state.profile, job)); setBusy(false); toast('Draft tailored (mock AI). Review before using.') }
  const save = () => { patch({ drafts: { ...state.drafts, [jobId]: d } }); log(`Saved tailored resume for ${job?.title}`); toast('Draft saved') }
  const pdf = async () => {
    await downloadPdf(`resume-${job?.company.replace(/\s+/g, '-') || 'draft'}.pdf`, d.name || 'Your Name', [
      { body: d.email }, { heading: 'Summary', body: d.summary }, { heading: 'Skills', body: d.skills }, { heading: 'Education', body: d.education }, { heading: 'Experience', body: d.experience }, { heading: 'Projects', body: d.projects }])
    log('Downloaded resume PDF'); toast('PDF downloaded')
  }
  const ta = (k: keyof Draft, label: string, rows = 3) => (<label className="block"><span className="mb-1 block text-sm font-semibold">{label}</span><textarea rows={rows} className="input" value={d[k]} onChange={set(k)} /></label>)
  const sec = (t: string, body: string) => body.trim() ? <div className="mt-4"><h4 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-navy-800">{t}</h4><p className="mt-1.5 whitespace-pre-wrap text-sm">{body}</p></div> : null
  return (
    <div className="animate-fadeUp">
      <PageHeader title="Resume Builder" sub="Tailor your resume for a specific job. Every line stays editable." />
      <Notice><b>Mock AI:</b> tailoring only reorders skills you already have and drafts a summary. It never adds skills, projects or experience. Always proofread.</Notice>
      <div className="card mb-6 flex flex-wrap items-end gap-3">
        <label className="min-w-[220px] flex-1"><span className="mb-1.5 block text-sm font-semibold">Target job</span><select className="input" value={jobId} onChange={(e) => { setJobId(e.target.value); setSp({ job: e.target.value }) }}>{getJobs().map((j) => <option key={j.id} value={j.id}>{j.title} · {j.company}</option>)}</select></label>
        <button className="btn-primary" onClick={tailor} disabled={busy}>{busy ? <Spinner /> : <Wand2 className="h-4 w-4" />}Tailor for this job</button>
        <button className="btn-ghost" onClick={() => setD(baseDraft(state.resume, state.profile))}><RotateCcw className="h-4 w-4" />Reset</button>
        <button className="btn-ghost" onClick={save}><Save className="h-4 w-4" />Save</button>
        <button className="btn-dark" onClick={pdf}><Download className="h-4 w-4" />PDF</button>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-3"><h3 className="font-bold">Edit</h3>
          <div className="grid gap-3 sm:grid-cols-2"><label><span className="mb-1 block text-sm font-semibold">Name</span><input className="input" value={d.name} onChange={set('name')} /></label><label><span className="mb-1 block text-sm font-semibold">Email</span><input className="input" value={d.email} onChange={set('email')} /></label></div>
          {ta('summary', 'Summary')}{ta('skills', 'Skills (comma separated)')}{ta('education', 'Education')}{ta('experience', 'Experience', 4)}{ta('projects', 'Projects', 4)}</div>
        <div className="card"><h3 className="mb-4 font-bold">Preview</h3>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-inner"><h2 className="text-2xl font-extrabold">{d.name || 'Your Name'}</h2><p className="text-sm text-slate-500">{d.email}</p>
            {sec('Summary', d.summary)}{sec('Skills', d.skills)}{sec('Education', d.education)}{sec('Experience', d.experience)}{sec('Projects', d.projects)}</div></div>
      </div>
    </div>
  )
}
