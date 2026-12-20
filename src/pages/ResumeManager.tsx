import { useRef, useState, type DragEvent } from 'react'
import { Upload, FileText, Trash2, Sparkles, X, RefreshCw } from 'lucide-react'
import { useApp } from '../store'
import { Empty, Notice, PageHeader, Spinner } from '../components/ui'
import { readResumeFile } from '../services/resumeService'
import { DEMO_RESUME } from '../data/demo'

export default function ResumeManager() {
  const { state, patch, toast, log } = useApp()
  const [busy, setBusy] = useState(false)
  const [drag, setDrag] = useState(false)
  const [skill, setSkill] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const r = state.resume

  const handle = async (file?: File) => {
    if (!file) return
    setBusy(true)
    try {
      const res = await readResumeFile(file)
      patch({ resume: res, matches: {} }); log(`${r ? 'Replaced' : 'Uploaded'} resume ${file.name}`); toast(`Extracted ${res.skills.length} skills from ${file.name}`)
    } catch (e) { toast((e as Error).message || 'Could not read this file', 'err') }
    setBusy(false); if (input.current) input.current.value = ''
  }
  const onDrop = (e: DragEvent) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files[0]) }
  const addSkill = () => { const s = skill.trim(); if (!s || !r) return; if (r.skills.some((x) => x.toLowerCase() === s.toLowerCase())) return toast('Skill already listed', 'err'); patch({ resume: { ...r, skills: [...r.skills, s] } }); setSkill('') }

  return (
    <div className="animate-fadeUp">
      <PageHeader title="Resume Manager" sub="Upload a PDF or DOCX. We extract skills, education, experience and projects." />
      <Notice><b>Local demo extraction:</b> your file is read inside your browser and never uploaded. AWS (S3 + Bedrock) analysis comes later.</Notice>
      <div onDragOver={(e) => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={onDrop} onClick={() => input.current?.click()}
        className={`mb-6 cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition ${drag ? 'border-ice-400 bg-ice-50' : 'border-slate-300 bg-white hover:border-ice-300'}`}>
        <input ref={input} type="file" hidden accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(e) => handle(e.target.files?.[0])} />
        <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-ice-50 text-ice-500">{busy ? <RefreshCw className="h-6 w-6 animate-spin" /> : <Upload className="h-6 w-6" />}</div>
        <p className="font-semibold text-navy-900">{busy ? 'Reading your resume…' : r ? 'Drop a new file here to replace your resume' : 'Drag & drop your resume here, or click to browse'}</p>
        <p className="mt-1 text-sm text-slate-400">PDF or DOCX · max 5 MB</p>
      </div>
      {!r ? (
        <Empty icon={<FileText className="h-6 w-6" />} title="No resume yet" text="Upload your resume or load the clearly labelled sample to explore the app.">
          <button className="btn-primary" onClick={() => { patch({ resume: { ...DEMO_RESUME, uploadedAt: new Date().toISOString() } }); toast('Sample resume loaded (demo data)') }}><Sparkles className="h-4 w-4" />Load sample resume</button>
        </Empty>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card">
            <div className="mb-3 flex items-center justify-between gap-2"><div className="min-w-0"><h3 className="truncate font-bold">{r.fileName}</h3>{r.sample && <span className="chip bg-amber-100 text-amber-700">DEMO DATA</span>}</div>
              <button className="btn-ghost px-3 py-2 text-rose-600" onClick={() => { patch({ resume: null, matches: {} }); toast('Resume removed') }}><Trash2 className="h-4 w-4" />Remove</button></div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Resume preview</h4>
            <pre className="max-h-[28rem] overflow-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-sans text-sm leading-relaxed">{r.text}</pre>
          </div>
          <div className="space-y-6">
            <div className="card"><h3 className="mb-3 font-bold">Extracted skills ({r.skills.length})</h3>
              <div className="mb-3 flex flex-wrap gap-2">{r.skills.length === 0 && <span className="text-sm text-slate-400">No known skills detected. Add them below.</span>}
                {r.skills.map((s) => <span key={s} className="chip bg-ice-100 text-ice-600">{s}<button aria-label={`Remove ${s}`} onClick={() => patch({ resume: { ...r, skills: r.skills.filter((x) => x !== s) }, matches: {} })}><X className="h-3 w-3" /></button></span>)}</div>
              <div className="flex gap-2"><input className="input" placeholder="Add a skill you genuinely have" value={skill} onChange={(e) => setSkill(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addSkill()} /><button className="btn-dark" onClick={addSkill}>Add</button></div></div>
            {([['Education', r.education], ['Experience', r.experience], ['Projects', r.projects]] as const).map(([t, items]) => (
              <div key={t} className="card"><h3 className="mb-3 font-bold">{t}</h3>{items.length ? <ul className="list-disc space-y-1.5 pl-5 text-sm">{items.map((x, i) => <li key={i}>{x}</li>)}</ul> : <p className="text-sm text-slate-400">Nothing detected. Section headings like “{t.toUpperCase()}” help the parser.</p>}</div>
            ))}
          </div>
        </div>
      )}
      {busy && <div className="fixed bottom-4 left-4 flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2 text-sm text-white"><Spinner />Parsing…</div>}
    </div>
  )
}
