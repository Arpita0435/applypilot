import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, type ReactNode } from 'react'
import { useApp } from './store'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import ResumeManager from './pages/ResumeManager'
import Jobs from './pages/Jobs'
import Match from './pages/Match'
import Builder from './pages/Builder'
import CoverLetter from './pages/CoverLetter'
import Tracker from './pages/Tracker'
import Challenge from './pages/Challenge'
import Profile from './pages/Profile'

function Guard({ children }: { children: ReactNode }) {
  const { state } = useApp()
  return state.loggedIn ? <>{children}</> : <Navigate to="/login" replace />
}
export default function App() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/signup" element={<Auth mode="signup" />} />
      <Route path="/app" element={<Guard><Layout /></Guard>}>
        <Route index element={<Dashboard />} />
        <Route path="resume" element={<ResumeManager />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="match" element={<Match />} />
        <Route path="builder" element={<Builder />} />
        <Route path="cover-letter" element={<CoverLetter />} />
        <Route path="tracker" element={<Tracker />} />
        <Route path="challenge" element={<Challenge />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
