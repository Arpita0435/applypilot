import type { Draft, Job, Profile, Resume } from '../types'

// MOCK AI PROVIDER (template-based, NOT a live model). Replace the bodies with calls to
// POST /resume/tailor and POST /cover-letter/generate (Amazon Bedrock) later. Signatures can stay.
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export const baseDraft = (resume: Resume | null, p: Profile): Draft => ({
  name: p.name, email: p.email, summary: '',
  skills: (resume?.skills.length ? resume.skills : p.skills).join(', '),
  education: (resume?.education.length ? resume.education : p.education ? [p.education] : []).join('\n'),
  experience: (resume?.experience || []).join('\n'), projects: (resume?.projects || []).join('\n'),
})

export async function tailorResume(resume: Resume | null, p: Profile, job: Job): Promise<Draft> {
  await wait(700)
  const d = baseDraft(resume, p)
  const all = d.skills.split(',').map((s) => s.trim()).filter(Boolean)
  const want = new Set(job.skills.map((s) => s.toLowerCase()))
  const first = all.filter((s) => want.has(s.toLowerCase()))
  const rest = all.filter((s) => !want.has(s.toLowerCase()))
  // Only reorders skills the user already has. Never adds new ones.
  const top = first.slice(0, 4).join(', ')
  d.skills = [...first, ...rest].join(', ')
  d.summary = top ? `Candidate skilled in ${top}, applying for the ${job.title} role at ${job.company}.` : `Candidate applying for the ${job.title} role at ${job.company}. (Edit this summary to reflect your strengths.)`
  return d
}

export async function generateCoverLetter(a: { name: string; role: string; company: string; tone: string; resume: Resume | null; skills: string[]; job?: Job }): Promise<string> {
  await wait(900)
  const want = new Set((a.job?.skills || []).map((s) => s.toLowerCase()))
  const relevant = (want.size ? a.skills.filter((s) => want.has(s.toLowerCase())) : a.skills).slice(0, 4)
  const skillLine = relevant.length ? `My background includes ${relevant.join(', ')}, which I understand are important for this role.` : 'I am eager to apply my academic background and learn quickly on the job.'
  const project = a.resume?.projects[0] ? `One example from my work: ${a.resume.projects[0]}.` : ''
  const warm = a.tone === 'Enthusiastic'
  return `Dear Hiring Manager,

${warm ? 'I was genuinely excited to see' : 'I am writing to express my interest in'} the ${a.role} opportunity at ${a.company}. ${skillLine}

${project}${project ? ' ' : ''}I enjoy turning coursework into practical results and I am keen to keep learning from experienced teammates.

${warm ? 'I would love the chance to contribute' : 'I would welcome the opportunity to contribute'} to ${a.company} and would be glad to discuss how I can help. Thank you for your time and consideration.

Sincerely,
${a.name || 'Your Name'}

[Mock AI draft: review and edit so every statement is accurate before sending.]`
}

export async function downloadPdf(filename: string, title: string, sections: { heading?: string; body: string }[]) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const W = 595, M = 48
  let y = M
  const ensure = (h: number) => { if (y + h > 800) { doc.addPage(); y = M } }
  doc.setFont('helvetica', 'bold'); doc.setFontSize(20); doc.text(title, M, y); y += 26
  for (const s of sections) {
    if (!s.body.trim() && !s.heading) continue
    if (s.heading) { ensure(30); y += 6; doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text(s.heading.toUpperCase(), M, y); y += 5; doc.setDrawColor(180); doc.line(M, y, W - M, y); y += 14 }
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5)
    for (const line of doc.splitTextToSize(s.body, W - 2 * M) as string[]) { ensure(15); doc.text(line, M, y); y += 14.5 }
  }
  doc.save(filename)
}
