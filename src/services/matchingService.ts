import type { Job, MatchResult } from '../types'

// DEMO LOGIC (rule-based skill overlap, NOT a live AI model). Replace with POST /jobs/match (Bedrock) later.
export function matchJob(resumeSkills: string[], job: Job): MatchResult {
  const have = new Set(resumeSkills.map((s) => s.toLowerCase()))
  const matched = job.skills.filter((s) => have.has(s.toLowerCase()))
  const missing = job.skills.filter((s) => !have.has(s.toLowerCase()))
  const coverage = job.skills.length ? matched.length / job.skills.length : 0
  const score = Math.min(100, Math.round(coverage * 90 + Math.min(10, resumeSkills.length)))
  const tips = missing.slice(0, 3).map((s) => `Learn or practise ${s}. Add it to your resume only if you genuinely have the skill.`)
  tips.push('Quantify results in your project bullets (numbers, users, time saved).')
  if (job.exp === 'Fresher') tips.push('Highlight academic projects and internships; this role welcomes freshers.')
  return { jobId: job.id, score, matched, missing, tips, at: new Date().toISOString() }
}
export const scoreLabel = (s: number) => (s >= 80 ? 'Excellent fit' : s >= 60 ? 'Good fit' : s >= 40 ? 'Partial fit' : 'Needs work')
