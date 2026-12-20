export type Status = 'Saved' | 'Prepared' | 'Applied' | 'Interview' | 'Rejected' | 'Selected'
export const STATUSES: Status[] = ['Saved', 'Prepared', 'Applied', 'Interview', 'Rejected', 'Selected']

export interface Profile { name: string; email: string; education: string; skills: string[]; roles: string[]; locations: string[] }
export interface Resume {
  fileName: string; text: string; skills: string[]; education: string[]; experience: string[]; projects: string[]
  sample: boolean; uploadedAt: string
}
export interface Job {
  id: string; title: string; company: string; location: string; type: 'Internship' | 'Full-time'
  exp: 'Fresher' | '0-2 yrs'; salary?: string; desc: string; skills: string[]; url: string
}
export interface Application {
  id: string; jobId: string; title: string; company: string; status: Status; updatedAt: string
  history: { status: Status; at: string }[]
}
export interface MatchResult { jobId: string; score: number; matched: string[]; missing: string[]; tips: string[]; at: string }
export interface Draft { name: string; email: string; summary: string; skills: string; education: string; experience: string; projects: string }
export interface Activity { id: string; text: string; at: string }
export interface State {
  loggedIn: boolean; demo: boolean; profile: Profile; resume: Resume | null; saved: string[]
  apps: Application[]; matches: Record<string, MatchResult>; drafts: Record<string, Draft>
  challenge: { mode: '7' | '21'; done: Record<string, boolean> }; activity: Activity[]
}
