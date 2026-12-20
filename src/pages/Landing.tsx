import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, FileText, Search, Target, FilePenLine, Mail, ListChecks, Snowflake, ShieldCheck, Sparkles, Trophy, Flame, CheckCircle2 } from 'lucide-react'
import { Logo, ScoreRing } from '../components/ui'
import { useApp } from '../store'

const FEATURES = [
  { i: FileText, t: 'Resume Manager', d: 'Upload PDF or DOCX and see skills, education and projects pulled out instantly.' },
  { i: Search, t: 'Job Discovery', d: 'Search jobs and internships with fresher-friendly filters and one-click saving.' },
  { i: Target, t: 'Compatibility Report', d: 'See your match score, matching skills and the gaps to close.' },
  { i: FilePenLine, t: 'Tailored Resumes', d: 'Reorder and refine your resume per job without inventing a single fact.' },
  { i: Mail, t: 'Cover Letters', d: 'Generate an editable letter from your resume and the role, then download it.' },
  { i: ListChecks, t: 'Application Tracker', d: 'Move roles from Saved to Selected and keep a full history.' },
]
const STEPS = ['Upload your resume', 'Find roles that fit', 'Check your match', 'Tailor and apply', 'Track and improve']

export default function Landing() {
  const nav = useNavigate()
  const { loginDemo, state } = useApp()
  const demo = () => { loginDemo(); nav('/app') }
  return (
    <div className="overflow-x-hidden">
      <section className="relative bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 pb-24 text-white">
        {[8, 22, 37, 55, 70, 86].map((l, i) => <Snowflake key={i} className="pointer-events-none absolute top-0 animate-fall text-white/40" style={{ left: `${l}%`, animationDelay: `${i * 2}s`, width: 14 + (i % 3) * 6 }} />)}
        <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-frost-600/30 blur-3xl" />
        <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Logo light />
          <div className="flex items-center gap-2">
            <a href="#features" className="hidden px-3 text-sm text-slate-300 hover:text-white sm:block">Features</a>
            <a href="#challenge" className="hidden px-3 text-sm text-slate-300 hover:text-white sm:block">Challenge</a>
            <Link to={state.loggedIn ? '/app' : '/login'} className="btn border border-white/20 text-white hover:bg-white/10">{state.loggedIn ? 'Open app' : 'Log in'}</Link>
          </div>
        </nav>
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 lg:grid-cols-2">
          <div className="animate-fadeUp">
            <span className="chip mb-5 border border-white/15 bg-white/10 text-ice-200"><Sparkles className="h-3.5 w-3.5" />AWS Winter Hacks · Frontend MVP</span>
            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-6xl">Make Your Winter Break Count. <span className="bg-gradient-to-r from-ice-300 to-frost-400 bg-clip-text text-transparent">Let AI Pilot Your Career.</span></h1>
            <p className="mt-5 max-w-lg text-lg text-slate-300">ApplyPilot AI helps students and fresh graduates find roles, check resume fit, prepare tailored applications and track every step.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/signup" className="btn-primary px-6 py-3">Get Started <ArrowRight className="h-4 w-4" /></Link>
              <a href="#features" className="btn border border-white/20 px-6 py-3 text-white hover:bg-white/10">Explore Features</a>
              <button onClick={demo} className="btn px-4 py-3 text-ice-200 underline-offset-4 hover:underline">Try demo workspace</button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm animate-float">
            <div className="glass rounded-3xl p-6 text-navy-900 shadow-2xl">
              <div className="mb-4 flex items-center justify-between"><div><div className="text-xs font-semibold uppercase text-slate-500">Sample match · demo</div><div className="font-display font-bold">Data Analyst Intern</div></div><ScoreRing score={86} size={96} /></div>
              <div className="flex flex-wrap gap-1.5">{['SQL', 'Python', 'Power BI'].map((s) => <span key={s} className="chip bg-emerald-100 text-emerald-700"><CheckCircle2 className="h-3 w-3" />{s}</span>)}<span className="chip bg-amber-100 text-amber-700">Excel</span></div>
              <div className="mt-4 rounded-xl bg-white/70 p-3 text-xs text-slate-600">Tip: add a measurable result to your dashboard project.</div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-12 text-center"><h2 className="text-3xl font-extrabold sm:text-4xl">Everything between “resume” and “offer”</h2><p className="mt-3 text-slate-500">One calm, focused workspace for your whole job search.</p></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ i: I, t, d }) => (
            <div key={t} className="card transition hover:-translate-y-1 hover:shadow-xl"><div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-ice-100 to-frost-400/30 text-ice-600"><I className="h-5 w-5" /></div><h3 className="text-lg font-bold">{t}</h3><p className="mt-1.5 text-sm text-slate-500">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-12 text-center text-3xl font-extrabold">How it works</h2>
          <div className="grid gap-4 sm:grid-cols-5">
            {STEPS.map((s, n) => (<div key={s} className="relative rounded-2xl bg-ice-50 p-5 text-center"><div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-ice-500 to-frost-600 font-bold text-white">{n + 1}</div><div className="text-sm font-semibold text-navy-800">{s}</div></div>))}
          </div>
        </div>
      </section>

      <section id="challenge" className="mx-auto max-w-6xl px-5 py-20">
        <div className="rounded-3xl bg-gradient-to-br from-navy-900 to-navy-700 p-8 text-white sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div><span className="chip mb-4 bg-white/10 text-ice-200"><Snowflake className="h-3.5 w-3.5" />Winter Career Challenge</span>
              <h2 className="text-3xl font-extrabold text-white">7 days to momentum. 21 days to a habit.</h2>
              <p className="mt-3 text-slate-300">Daily tasks for resume polish, job discovery, applications and interview prep, with progress bars and a little encouragement each day.</p>
              <button onClick={demo} className="btn-primary mt-6">Start the challenge <ArrowRight className="h-4 w-4" /></button></div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[[Flame, '7-day', 'Sprint'], [Trophy, '21-day', 'Habit'], [ShieldCheck, 'Honest', 'No fake skills']].map(([I, a, b]: any) => (<div key={a} className="rounded-2xl bg-white/10 p-4"><I className="mx-auto mb-2 h-6 w-6 text-ice-300" /><div className="font-display font-bold">{a}</div><div className="text-xs text-slate-300">{b}</div></div>))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-slate-500 sm:flex-row"><Logo /><p>Frontend demo · all listings and AI outputs are clearly labelled samples. © {new Date().getFullYear()} ApplyPilot AI</p></div>
      </footer>
    </div>
  )
}
