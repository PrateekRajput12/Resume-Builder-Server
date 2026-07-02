import { scoreResumeVsJD, improveBulletPoint, generateSummary, suggestSkills } from '../services/gemini.js'
import Resume from '../models/Resume.js'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const pdfParse = require('pdf-parse')

const resumeToText = (resume) => {
  let text = ''
  const p = resume.personal || {}

  text += `${p.fullName || ''}\n`
  text += [p.email, p.phone, p.location, p.linkedin, p.github].filter(Boolean).join(' | ') + '\n'
  if (p.summary) text += `\nSUMMARY\n${p.summary}\n`

  if (resume.experience?.length) {
    text += '\nEXPERIENCE\n'
    resume.experience.forEach(e => {
      text += `${e.role} at ${e.company} (${e.startDate} - ${e.current ? 'Present' : e.endDate})\n`
      if (e.description) text += `${e.description}\n`
    })
  }

  if (resume.skills?.technical?.length)
    text += `\nSKILLS\n${[...resume.skills.technical, ...(resume.skills.tools || [])].join(', ')}\n`

  if (resume.education?.length) {
    text += '\nEDUCATION\n'
    resume.education.forEach(e => {
      text += `${e.degree} in ${e.field} from ${e.institution} (${e.endYear})\n`
    })
  }

  if (resume.projects?.length) {
    text += '\nPROJECTS\n'
    resume.projects.forEach(p => {
      text += `${p.name}: ${p.description} | Tech: ${p.techStack?.join(', ')}\n`
    })
  }

  if (resume.certifications?.length) {
    text += '\nCERTIFICATIONS\n'
    resume.certifications.forEach(c => {
      text += `${c.name} by ${c.issuer} (${c.date})\n`
    })
  }

  return text
}

export const atsScore = async (req, res) => {
  try {
    const { resumeId, jobDescription } = req.body
    if (!resumeId || !jobDescription)
      return res.status(400).json({ message: 'Resume ID and job description are required' })

    const resume = await Resume.findOne({ _id: resumeId, user: req.user.id })
    if (!resume) return res.status(404).json({ message: 'Resume not found' })

    const resumeText = resumeToText(resume)
    const result = await scoreResumeVsJD(resumeText, jobDescription)

    await Resume.findByIdAndUpdate(resumeId, {
      lastATSScore: result.overallScore,
      lastJobDescription: jobDescription
    })

    res.json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const atsScoreFromPDF = async (req, res) => {
  try {
    const { jobDescription } = req.body
    if (!req.file || !jobDescription)
      return res.status(400).json({ message: 'PDF file and job description are required' })

    const data = await pdfParse(req.file.buffer)
    const result = await scoreResumeVsJD(data.text, jobDescription)
    res.json({ ...result, extractedText: data.text.slice(0, 500) + '...' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const improveBullet = async (req, res) => {
  try {
    const { bullet, role, company } = req.body
    if (!bullet) return res.status(400).json({ message: 'Bullet point is required' })
    const improved = await improveBulletPoint(bullet, role || 'Developer', company || 'Company')
    res.json({ improved })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const aiGenerateSummary = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.body.resumeId, user: req.user.id })
    if (!resume) return res.status(404).json({ message: 'Resume not found' })
    const summary = await generateSummary(resume)
    res.json({ summary })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const aiSuggestSkills = async (req, res) => {
  try {
    const { jobTitle, currentSkills } = req.body
    if (!jobTitle) return res.status(400).json({ message: 'Job title is required' })
    const skills = await suggestSkills(jobTitle, currentSkills || [])
    res.json({ skills })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
