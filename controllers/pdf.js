import { generatePDF } from '../services/pdfGenerator.js'
import { renderTemplate } from '../utils/templateRenderer.js'
import Resume from '../models/Resume.js'

export const downloadPDF = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id })
    if (!resume) return res.status(404).json({ message: 'Resume not found' })

    const html = renderTemplate(resume)
    const pdf = await generatePDF(html)

    const filename = (resume.personal?.fullName || 'resume').replace(/\s+/g, '_')
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', `attachment; filename="${filename}_resume.pdf"`)
    res.send(pdf)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const previewHTML = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id })
    if (!resume) return res.status(404).json({ message: 'Resume not found' })
    const html = renderTemplate(resume)
    res.setHeader('Content-Type', 'text/html')
    res.send(html)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
