import { JOBS } from '../data/demo'
import type { Job } from '../types'

// DEMO SERVICE: swap for GET /jobs (API Gateway + Lambda + a permitted job-data API) later.
export interface JobFilters { q: string; location: string; type: string; exp: string }
export const getJobs = (): Job[] => JOBS
export const getJob = (id?: string | null) => JOBS.find((j) => j.id === id)
export const locations = () => Array.from(new Set(JOBS.map((j) => j.location))).sort()
export function searchJobs(f: JobFilters): Job[] {
  const q = f.q.trim().toLowerCase()
  return JOBS.filter((j) =>
    (!q || [j.title, j.company, ...j.skills].some((s) => s.toLowerCase().includes(q))) &&
    (!f.location || j.location === f.location) && (!f.type || j.type === f.type) && (!f.exp || j.exp === f.exp))
}
