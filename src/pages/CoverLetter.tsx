import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Copy, Download, Mail, Wand2 } from 'lucide-react'
import { useApp } from '../store'
import { Field, Notice, PageHeader, Spinner } from '../components/ui'
import { getJob, getJobs } from '../services/jobService'
import { downloadPdf, generateCoverLetter } from '../services/aiService'

export default function CoverLetter() {
  const { state, toast, log } = useApp()
  const [sp] = useSearchParams()
  const initial = getJob(sp.get('job'))
  const [role, setRole] = useState(initial?.title || '')
  const [company, setCompany] = useState(initial?.company || '')
  const [tone, setTone] = useState('Professional')
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  useEffect(() => { const j = getJob(sp.get('job')); if (j) { setRole(j.title); setCompany(j.company) } }, [sp])
  const pick = (id: string) => { const j = getJob(id); if (j) { setRole(j.title); setCompany(j.company) } }
  const gen = async () => {
    if (!role.trim() || !company.trim()) return setErr('Enter both a job title and a company.')
    setErr(''); setBusy(true)
    const job = getJobs().find((j) => j.title === role && j.company === company)
    setText(await generateCoverLetter({ name: state.profile.name, role: role.trim(), company: company.trim(), tone, resume: state.resume, skills: state.resume?.skills || state.profile.skills, job }))
    setBusy(false); log(`Generated cover letter for ${role} at ${company}`); toast('Cover letter drafted (mock AI)')
  }
  const copy = async () => { try { await navigator.clipboard.writeText(text); toast('Copied to clipboard') } catch { toast('Copy failed. Select the text manually.', 'err') } }
  return (
    <div className="animate-fadeUp">
      <PageHeader title="Cover Letter Generator" sub="Create a personalised draft, then edit it freely." />
      <Notice><b>Mock AI provider:</b> the letter is built from a template plus your own resume content. Amazon Bedrock will plug in via <code>aiService.ts</code>.</Notice>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="card space-y-4 lg:col-span-2">
          <label className="block"><span className="mb-1.5 block text-sm font-semibold">Quick fill from a job</span><select className="input" defaultValue="" onChange={(e) => pick(e.target.value)}><option value="" disabled>Choose a demo job…</option>{getJobs().map((j) => <option key={j.id} value={j.id}>{j.title} · {j.company}</option>)}</select></label>
          <Field label="Job title"><input className="input" value={role} onChange={(e) => setRole(e.target.value)} /></Field>
          <Field label="Company" error={err}><input className="input" value={company} onChange={(e) => setCompany(e.target.value)} /></Field>
          <Field label="Tone"><select className="input" value={tone} onChange={(e) => setTone(e.target.value)}><option>Professional</option><option>Enthusiastic</option></select></Field>
          <p className="text-xs text-slate-500">Resume context: {state.resume ? <b>{state.resume.fileName}</b> : 'none (upload one for better results)'}</p>
          <button className="btn-primary w-full" onClick={gen} disabled={busy}>{busy ? <Spinner /> : <Wand2 className="h-4 w-4" />}{busy ? 'Writing…' : 'Generate cover letter'}</button>
        </div>
        <div className="card lg:col-span-3">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold">Your letter</h3>
            <div className="flex gap-2"><button className="btn-ghost px-3 py-2" disabled={!text} onClick={copy}><Copy className="h-4 w-4" />Copy</button><button className="btn-dark px-3 py-2" disabled={!text} onClick={() => downloadPdf(`cover-letter-${company.replace(/\s+/g, '-')}.pdf`, 'Cover Letter', [{ body: text }])}><Download className="h-4 w-4" />PDF</button></div></div>
          {text ? <textarea className="input min-h-[26rem] leading-relaxed" value={text} onChange={(e) => setText(e.target.value)} /> :
            <div className="grid min-h-[20rem] place-items-center rounded-xl border border-dashed border-slate-300 text-center text-sm text-slate-400"><div><Mail className="mx-auto mb-2 h-8 w-8" />Your generated letter will appear here.</div></div>}
        </div>
      </div>
    </div>
  )
}
