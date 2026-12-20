import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Snowflake, Sparkles } from 'lucide-react'
import { Field, Logo, Notice } from '../components/ui'
import { useApp } from '../store'

export default function Auth({ mode }: { mode: 'login' | 'signup' }) {
  const signup = mode === 'signup'
  const { login, loginDemo, toast } = useApp()
  const nav = useNavigate()
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value })
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const x: Record<string, string> = {}
    if (signup && f.name.trim().length < 2) x.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email address.'
    if (f.password.length < 8) x.password = 'Use at least 8 characters.'
    if (signup && f.confirm !== f.password) x.confirm = 'Passwords do not match.'
    setErr(x)
    if (Object.keys(x).length) return toast('Please fix the highlighted fields', 'err')
    login(f.email.trim(), signup ? f.name.trim() : undefined)
    toast(signup ? 'Account created (local demo)' : 'Welcome back!')
    nav('/app')
  }
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-gradient-to-br from-navy-950 to-navy-700 p-12 text-white lg:flex">
        <Logo light />
        <div><Snowflake className="mb-6 h-12 w-12 animate-float text-ice-300" /><h2 className="text-4xl font-extrabold leading-tight text-white">Make Your Winter Break Count.</h2><p className="mt-3 max-w-sm text-slate-300">Let AI pilot your career: discover, match, tailor, apply, track.</p></div>
        <p className="text-xs text-slate-400">Frontend demo · sign-in is simulated and nothing leaves your browser.</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-md animate-fadeUp space-y-4" noValidate>
          <div className="lg:hidden"><Logo /></div>
          <h1 className="text-3xl font-extrabold">{signup ? 'Create your account' : 'Welcome back'}</h1>
          <Notice>Mock authentication for the frontend demo: no password is stored or sent anywhere. AWS Cognito comes later.</Notice>
          {signup && <Field label="Full name" error={err.name}><input className="input" value={f.name} onChange={set('name')} autoComplete="name" /></Field>}
          <Field label="Email" error={err.email}><input className="input" type="email" value={f.email} onChange={set('email')} autoComplete="email" /></Field>
          <Field label="Password" error={err.password}><input className="input" type="password" value={f.password} onChange={set('password')} autoComplete={signup ? 'new-password' : 'current-password'} /></Field>
          {signup && <Field label="Confirm password" error={err.confirm}><input className="input" type="password" value={f.confirm} onChange={set('confirm')} autoComplete="new-password" /></Field>}
          <button className="btn-primary w-full py-3" type="submit">{signup ? 'Sign up' : 'Log in'}</button>
          <button type="button" className="btn-ghost w-full py-3" onClick={() => { loginDemo(); nav('/app') }}><Sparkles className="h-4 w-4 text-frost-600" />Continue with demo account</button>
          <p className="text-center text-sm text-slate-500">{signup ? 'Already registered?' : 'New here?'} <Link className="font-semibold text-ice-600" to={signup ? '/login' : '/signup'}>{signup ? 'Log in' : 'Create an account'}</Link></p>
        </form>
      </div>
    </div>
  )
}
