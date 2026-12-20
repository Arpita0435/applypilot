import { CheckCircle2, Circle, Flame, Snowflake, Trophy } from 'lucide-react'
import { useApp } from '../store'
import { PageHeader, Progress } from '../components/ui'
import { PLAN_21, PLAN_7 } from '../data/demo'

const MSG = ['Every snowflake starts small. Begin today!', 'Nice start. Momentum is building.', 'Halfway there. Keep the streak alive!', 'Almost at the summit. Finish strong!', 'Challenge complete! You made your winter count. 🏆']

export default function Challenge() {
  const { state, patch, toast, log } = useApp()
  const mode = state.challenge.mode
  const plan = mode === '7' ? PLAN_7 : PLAN_21
  const id = (d: number, t: number) => `${mode}-${d}-${t}`
  const total = plan.reduce((a, d) => a + d.tasks.length, 0)
  const done = plan.reduce((a, d, di) => a + d.tasks.filter((_, ti) => state.challenge.done[id(di, ti)]).length, 0)
  const pct = Math.round((done / total) * 100)
  const dayDone = (di: number) => plan[di].tasks.every((_, ti) => state.challenge.done[id(di, ti)])
  const completedDays = plan.filter((_, i) => dayDone(i)).length
  const current = plan.findIndex((_, i) => !dayDone(i))
  const toggle = (di: number, ti: number) => {
    const k = id(di, ti), v = !state.challenge.done[k]
    patch({ challenge: { ...state.challenge, done: { ...state.challenge.done, [k]: v } } })
    if (v) { log(`Completed: ${plan[di].tasks[ti]}`); toast('Task done! ❄️') }
  }
  const msg = MSG[pct === 100 ? 4 : pct >= 75 ? 3 : pct >= 40 ? 2 : pct > 0 ? 1 : 0]
  return (
    <div className="animate-fadeUp">
      <PageHeader title="Winter Career Challenge" sub="Small daily steps that add up before the break ends.">
        <div className="inline-flex rounded-xl bg-white p-1 shadow-sm">{(['7', '21'] as const).map((m) => <button key={m} onClick={() => patch({ challenge: { ...state.challenge, mode: m } })} className={`rounded-lg px-4 py-2 text-sm font-semibold ${mode === m ? 'bg-gradient-to-r from-ice-500 to-frost-600 text-white' : 'text-slate-500'}`}>{m}-day</button>)}</div>
      </PageHeader>
      <div className="mb-6 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 p-6 text-white">
        <div className="flex flex-wrap items-center gap-6">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/10"><Snowflake className="h-8 w-8 text-ice-300" /></div>
          <div className="min-w-[200px] flex-1"><div className="mb-2 flex justify-between text-sm"><span>{done} of {total} tasks</span><span className="font-bold">{pct}%</span></div><Progress value={pct} className="bg-white/15" /><p className="mt-3 text-sm text-ice-100">{msg}</p></div>
          <div className="flex gap-4 text-center"><div><Flame className="mx-auto h-5 w-5 text-amber-300" /><div className="font-display text-xl font-bold">{completedDays}</div><div className="text-xs text-slate-300">days done</div></div><div><Trophy className="mx-auto h-5 w-5 text-amber-300" /><div className="font-display text-xl font-bold">{current === -1 ? '✓' : current + 1}</div><div className="text-xs text-slate-300">today</div></div></div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {plan.map((d, di) => (
          <div key={di} className={`card ${di === current ? 'ring-2 ring-ice-400' : ''} ${dayDone(di) ? 'bg-emerald-50/60' : ''}`}>
            <div className="mb-3 flex items-center justify-between"><div><div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Day {di + 1}</div><h3 className="font-bold">{d.title}</h3></div>{dayDone(di) && <CheckCircle2 className="h-6 w-6 text-emerald-500" />}{di === current && <span className="chip bg-ice-100 text-ice-600">Today</span>}</div>
            <ul className="space-y-2">{d.tasks.map((t, ti) => { const on = !!state.challenge.done[id(di, ti)]; return (
              <li key={ti}><button onClick={() => toggle(di, ti)} className="flex w-full items-center gap-3 rounded-lg p-1.5 text-left text-sm hover:bg-slate-50">{on ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" /> : <Circle className="h-5 w-5 shrink-0 text-slate-300" />}<span className={on ? 'text-slate-400 line-through' : ''}>{t}</span></button></li>) })}</ul>
          </div>
        ))}
      </div>
    </div>
  )
}
