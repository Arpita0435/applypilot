import type { Resume } from '../types'

// LOCAL DEMO FUNCTIONALITY: text is extracted in your browser. Replace with POST /resume/analyze (AWS) later.
export const MAX_BYTES = 5 * 1024 * 1024
const SKILLS = ['Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'C#', 'SQL', 'HTML', 'CSS', 'React', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'PostgreSQL', 'Git', 'GitHub', 'Docker', 'Kubernetes', 'Linux', 'AWS', 'Azure', 'GCP', 'Power BI', 'Tableau', 'Excel', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Deep Learning', 'Data Analysis', 'Data Visualization', 'REST APIs', 'Flask', 'FastAPI', 'Django', 'Spring Boot', 'Tailwind CSS', 'Figma', 'Agile', 'Communication', 'Problem Solving', 'CI/CD', 'Ansible', 'Terraform', 'Spark', 'Hadoop', 'ETL', 'Data Engineering', 'Microsoft Fabric', 'NLP', 'Statistics', 'Selenium', 'Testing', 'Redux', 'Next.js', 'Android']
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&')

export function extractSkills(text: string): string[] {
  return SKILLS.filter((s) => new RegExp(`(^|[^a-z0-9+#.])${esc(s)}(?![a-z0-9+#])`, 'i').test(text))
}

const HEAD = /^(summary|objective|profile|education|academics?|experience|work experience|internships?|projects?|academic projects|skills|technical skills|certifications?|achievements|awards)\s*:?$/i
export function parseResume(text: string, fileName: string, sample = false): Resume {
  const lines = text.split(/\r?\n/).map((l) => l.replace(/^[\s•\-*▪●]+/, '').trim()).filter(Boolean)
  const sec: Record<string, string[]> = {}
  let cur = 'top'
  for (const l of lines) {
    if (HEAD.test(l)) { cur = l.toLowerCase().replace(/[:\s]+$/, ''); sec[cur] = sec[cur] || []; continue }
    ;(sec[cur] = sec[cur] || []).push(l)
  }
  const pick = (...keys: string[]) => keys.flatMap((k) => sec[k] || []).slice(0, 8)
  let education = pick('education', 'academics', 'academic')
  if (!education.length) education = lines.filter((l) => /(b\.?tech|b\.?e\.?|bachelor|master|m\.?tech|mba|b\.?sc|university|institute|college)/i.test(l)).slice(0, 4)
  return {
    fileName, text, sample, uploadedAt: new Date().toISOString(), skills: extractSkills(text), education,
    experience: pick('experience', 'work experience', 'internship', 'internships'),
    projects: pick('projects', 'project', 'academic projects'),
  }
}

export async function extractText(file: File): Promise<string> {
  const name = file.name.toLowerCase()
  if (file.size > MAX_BYTES) throw new Error('File is larger than 5 MB.')
  const buf = await file.arrayBuffer()
  if (name.endsWith('.pdf')) {
    const pdfjs = await import('pdfjs-dist')
    const worker = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default
    pdfjs.GlobalWorkerOptions.workerSrc = worker
    const pdf = await pdfjs.getDocument({ data: buf }).promise
    let out = ''
    for (let p = 1; p <= pdf.numPages; p++) {
      const content = await (await pdf.getPage(p)).getTextContent()
      out += content.items.map((i: any) => ('str' in i ? i.str + (i.hasEOL ? '\n' : ' ') : '')).join('') + '\n'
    }
    return out
  }
  if (name.endsWith('.docx')) {
    const mammoth = (await import('mammoth/mammoth.browser')).default
    return (await mammoth.extractRawText({ arrayBuffer: buf })).value
  }
  throw new Error('Only PDF and DOCX files are supported.')
}

export async function readResumeFile(file: File): Promise<Resume> {
  const text = (await extractText(file)).trim()
  if (text.length < 40) throw new Error('Could not read text from this file. It may be a scanned image PDF.')
  return parseResume(text, file.name)
}
