import type { Application, Job, Profile, Resume } from '../types'

// ⚠️ ALL DATA IN THIS FILE IS DEMO / SAMPLE DATA. Companies are fictional; links are placeholders.
const u = (id: string) => `https://example.com/demo-jobs/${id}`
export const JOBS: Job[] = [
  { id: 'j1', title: 'Data Analyst Intern', company: 'Aurora Analytics', location: 'Pune', type: 'Internship', exp: 'Fresher', salary: '₹20k–30k / month', skills: ['SQL', 'Python', 'Power BI', 'Excel', 'Data Analysis'], desc: 'Support the analytics team with dashboards, SQL queries and weekly reporting.', url: u('j1') },
  { id: 'j2', title: 'Junior Frontend Developer', company: 'Frostbyte Cloud', location: 'Bengaluru', type: 'Full-time', exp: 'Fresher', salary: '₹5–8 LPA', skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Git'], desc: 'Build responsive product UI with React and TypeScript in an agile team.', url: u('j2') },
  { id: 'j3', title: 'Cloud Support Associate', company: 'Snowline Systems', location: 'Remote', type: 'Full-time', exp: 'Fresher', salary: '₹4–6 LPA', skills: ['AWS', 'Linux', 'Docker', 'Git', 'Communication'], desc: 'Help customers troubleshoot cloud workloads and automate routine operations.', url: u('j3') },
  { id: 'j4', title: 'Machine Learning Intern', company: 'Glacier Health', location: 'Hyderabad', type: 'Internship', exp: 'Fresher', salary: '₹25k–35k / month', skills: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn', 'NumPy', 'Statistics'], desc: 'Prototype models on anonymised health datasets and document experiments.', url: u('j4') },
  { id: 'j5', title: 'Backend Developer (Node.js)', company: 'Polar Pay', location: 'Mumbai', type: 'Full-time', exp: '0-2 yrs', salary: '₹6–10 LPA', skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'JavaScript', 'Git'], desc: 'Design and maintain payment-adjacent REST services with Node.js.', url: u('j5') },
  { id: 'j6', title: 'Data Engineer Trainee', company: 'Icebridge Robotics', location: 'Nagpur', type: 'Full-time', exp: 'Fresher', salary: '₹4.5–7 LPA', skills: ['SQL', 'Python', 'ETL', 'Azure', 'Data Engineering', 'Spark'], desc: 'Build ETL pipelines and learn lakehouse architecture on a cloud platform.', url: u('j6') },
  { id: 'j7', title: 'Full Stack Intern', company: 'Crystal Commerce', location: 'Remote', type: 'Internship', exp: 'Fresher', salary: '₹15k–25k / month', skills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'Git', 'REST APIs'], desc: 'Ship small features across a MERN stack with mentor support.', url: u('j7') },
  { id: 'j8', title: 'DevOps Intern', company: 'Tundra Telecom', location: 'Pune', type: 'Internship', exp: 'Fresher', salary: '₹18k–28k / month', skills: ['Docker', 'Kubernetes', 'Linux', 'CI/CD', 'Ansible', 'Git'], desc: 'Assist with containerisation, pipelines and infrastructure automation.', url: u('j8') },
  { id: 'j9', title: 'BI Developer', company: 'Alpine Learning', location: 'Bengaluru', type: 'Full-time', exp: '0-2 yrs', skills: ['Power BI', 'SQL', 'Excel', 'Data Visualization', 'Tableau'], desc: 'Create learning-analytics dashboards for education customers.', url: u('j9') },
  { id: 'j10', title: 'QA Automation Intern', company: 'Borealis Games', location: 'Hyderabad', type: 'Internship', exp: 'Fresher', salary: '₹12k–20k / month', skills: ['Selenium', 'Java', 'Testing', 'Agile', 'Git'], desc: 'Write and maintain automated UI test suites for game tools.', url: u('j10') },
]

export const EMPTY_PROFILE: Profile = { name: '', email: '', education: '', skills: [], roles: [], locations: [] }
export const DEMO_PROFILE: Profile = {
  name: 'Alex Demo', email: 'alex.demo@example.com', education: 'B.Tech Computer Science, Demo Institute of Technology (2023–2027)',
  skills: ['Python', 'SQL', 'React', 'JavaScript', 'Git', 'Power BI', 'Azure'], roles: ['Data Analyst', 'Full Stack Developer'], locations: ['Pune', 'Remote'],
}
const SAMPLE_TEXT = `Alex Demo
alex.demo@example.com

SUMMARY
Computer science student interested in data and web development.

EDUCATION
B.Tech Computer Science, Demo Institute of Technology, 2023-2027

SKILLS
Python, SQL, React, JavaScript, Git, Power BI, Azure, Excel

PROJECTS
Sales Dashboard - Built a Power BI dashboard on a public retail dataset
Study Planner - React app with local storage for tracking study sessions

EXPERIENCE
Web Development Intern (sample) - Built UI components for an internal tool`
export const DEMO_RESUME: Resume = {
  fileName: 'sample-resume (DEMO).txt', text: SAMPLE_TEXT, sample: true, uploadedAt: new Date().toISOString(),
  skills: ['Python', 'SQL', 'React', 'JavaScript', 'Git', 'Power BI', 'Azure', 'Excel'],
  education: ['B.Tech Computer Science, Demo Institute of Technology, 2023-2027'],
  experience: ['Web Development Intern (sample) - Built UI components for an internal tool'],
  projects: ['Sales Dashboard - Built a Power BI dashboard on a public retail dataset', 'Study Planner - React app with local storage for tracking study sessions'],
}
const d = (n: number) => new Date(Date.now() - n * 864e5).toISOString()
export const demoApps = (): Application[] => [
  { id: 'a1', jobId: 'j1', title: 'Data Analyst Intern', company: 'Aurora Analytics', status: 'Interview', updatedAt: d(1), history: [{ status: 'Saved', at: d(6) }, { status: 'Applied', at: d(4) }, { status: 'Interview', at: d(1) }] },
  { id: 'a2', jobId: 'j7', title: 'Full Stack Intern', company: 'Crystal Commerce', status: 'Applied', updatedAt: d(2), history: [{ status: 'Saved', at: d(5) }, { status: 'Applied', at: d(2) }] },
  { id: 'a3', jobId: 'j2', title: 'Junior Frontend Developer', company: 'Frostbyte Cloud', status: 'Prepared', updatedAt: d(1), history: [{ status: 'Prepared', at: d(1) }] },
  { id: 'a4', jobId: 'j9', title: 'BI Developer', company: 'Alpine Learning', status: 'Saved', updatedAt: d(0), history: [{ status: 'Saved', at: d(0) }] },
  { id: 'a5', jobId: 'j10', title: 'QA Automation Intern', company: 'Borealis Games', status: 'Rejected', updatedAt: d(3), history: [{ status: 'Applied', at: d(7) }, { status: 'Rejected', at: d(3) }] },
]

export interface DayPlan { title: string; tasks: string[] }
export const PLAN_7: DayPlan[] = [
  { title: 'Foundation', tasks: ['Upload your resume', 'List 10 target companies', 'Complete your profile'] },
  { title: 'Resume polish', tasks: ['Add measurable results to 3 bullets', 'Fix formatting and typos', 'Run a job match'] },
  { title: 'Job discovery', tasks: ['Save 5 relevant jobs', 'Read 3 job descriptions closely', 'Note common skills'] },
  { title: 'Skill gap', tasks: ['Pick 1 missing skill', 'Finish a 1-hour tutorial', 'Plan a mini project'] },
  { title: 'Tailor & write', tasks: ['Tailor resume for 1 job', 'Draft a cover letter', 'Proofread both'] },
  { title: 'Apply', tasks: ['Apply to 3 jobs yourself', 'Update the tracker', 'Message 1 alumni or recruiter'] },
  { title: 'Interview prep', tasks: ['Practice 5 HR questions', 'Revise 5 technical topics', 'Plan next week'] },
]
const W2 = ['Build', 'Portfolio', 'Network', 'Apply', 'Apply', 'Mock interview', 'Review']
const W3 = ['Deep skill', 'Project demo', 'Referrals', 'Apply', 'Follow-ups', 'Mock interview', 'Retrospective']
export const PLAN_21: DayPlan[] = [
  ...PLAN_7,
  ...W2.map((t, i) => ({ title: `Week 2 · ${t}`, tasks: [i < 3 ? 'Spend 1 hour on a project or profile' : 'Apply to 2 jobs', 'Update the tracker', 'Learn something new for 30 min'] })),
  ...W3.map((t, i) => ({ title: `Week 3 · ${t}`, tasks: [i === 5 ? 'Do a full mock interview' : 'Spend 1 hour on your weakest skill', 'Update the tracker', 'Write down one win from today'] })),
]
