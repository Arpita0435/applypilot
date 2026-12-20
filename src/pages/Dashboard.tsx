import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Briefcase, Target, Send, MessageSquare, TrendingUp, Bookmark, Snowflake } from 'lucide-react'
import { useApp } from '../store'
import { PageHeader, Progress, Notice } from '../components/ui'
import { getJobs } from '../services/jobService'
import { countByStatus, submitted, fmtDate } from '../services/applicationService'
import { PLAN_21, PLAN_7 } from '../data/demo'

const TREND = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => ({ d, score: [48, 55, 52, 63, 68, 72, 78][i] }))

export default function Dashboard() {
  const { state } = useApp()
  const matches = Object.values(state.matches)
  const avg = matches.length ? Math.round(matches.reduce((a, m) => a + m.score, 0) / matches.length) : null
  const best = matches.length ? Math.max(...matches.map((m) => m.score)) : null
  const plan = state.challenge.mode === '7' ? PLAN_7 : PLAN_21
  const total = plan.reduce((a, d) => a + d.tasks.length, 0)
  const done = Object.keys(state.challenge.done).filter((k) => state.challenge.done[k] && k.startsWith(state.challenge.mode + '-')).length
  const pct = Math.round((done / total) * 100)
  const stats = [
    { i: Briefcase, l: 'Jobs discovered', v: getJobs().length, n: 'demo listings' }, { i: Target, l: 'Jobs matched (60+)', v: matches.filter((m) => m.score >= 60).length, n: `${matches.length} analysed` },
    { i: Send, l: 'Applications submitted', v: submitted(state.apps).length, n: `${state.apps.length} tracked` }, { i: MessageSquare, l: 'Interviews', v: state.apps.filter((a) => a.status === 'Interview').length, n: 'in progress' },
    { i: TrendingUp, l: 'Avg match score', v: avg ?? '–', n: best != null ? `best ${best}` : 'run a match' }, { i: Bookmark, l: 'Saved jobs', v: state.saved.length, n: 'bookmarked' },
  ]
  return (
    <div className="animate-fadeUp">
      <PageHeader title={`Welcome${state.profile.name ? ', ' + state.profile.name.split(' ')[0] : ''} ❄️`} sub="Here is how your winter job hunt is going." />
      {state.demo && <Notice>You are viewing a <b>demo workspace</b>. Profile, resume, jobs and applications are sample data.</Notice>}
      {!state.resume && <Notice>No resume yet. <Link to="/app/resume" className="font-semibold underline">Upload one</Link> to unlock matching.</Notice>}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {stats.map(({ i: I, l, v, n }) => (
          <div key={l} className="card"><div className="mb-3 flex items-center justify-between"><span className="text-sm text-slate-500">{l}</span><span className="grid h-9 w-9 place-items-center rounded-xl bg-ice-50 text-ice-500"><I className="h-[18px] w-[18px]" /></span></div><div className="font-display text-3xl font-extrabold text-navy-900">{v}</div><div className="text-xs text-slate-400">{n}</div></div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="card lg:col-span-3"><h3 className="mb-4 font-bold">Applications by status</h3>
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={countByStatus(state.apps)}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="status" tick={{ fontSize: 12 }} /><YAxis allowDecimals={false} tick={{ fontSize: 12 }} /><Tooltip /><Bar dataKey="count" fill="#38bdf8" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
        <div className="card lg:col-span-2"><div className="mb-4 flex items-center justify-between"><h3 className="font-bold">Career progress</h3><span className="chip bg-amber-100 text-amber-700">sample trend</span></div>
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={TREND}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="d" tick={{ fontSize: 12 }} /><YAxis domain={[0, 100]} tick={{ fontSize: 12 }} /><Tooltip /><Line type="monotone" dataKey="score" stroke="#7c6cf0" strokeWidth={3} dot={{ r: 3 }} /></LineChart></ResponsiveContainer></div></div>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card"><h3 className="mb-4 font-bold">Recent activity</h3>
          {state.activity.length === 0 ? <p className="text-sm text-slate-400">Nothing yet. Save a job or run a match to get started.</p> :
            <ul className="space-y-3">{state.activity.slice(0, 6).map((a) => <li key={a.id} className="flex items-start gap-3 text-sm"><span className="mt-1.5 h-2 w-2 rounded-full bg-ice-400" /><span className="flex-1">{a.text}</span><span className="text-xs text-slate-400">{fmtDate(a.at)}</span></li>)}</ul>}</div>
        <div className="card"><div className="mb-3 flex items-center gap-2"><Snowflake className="h-5 w-5 text-ice-500" /><h3 className="font-bold">{state.challenge.mode}-day Winter Challenge</h3></div>
          <Progress value={pct} /><p className="mt-2 text-sm text-slate-500">{done} of {total} tasks complete ({pct}%)</p>
          <Link to="/app/challenge" className="btn-ghost mt-4">Continue challenge</Link></div>
      </div>
    </div>
  )
}
