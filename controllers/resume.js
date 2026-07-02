import Resume from '../models/Resume.js'

export const createResume = async (req, res) => {
  try {
    const resume = await Resume.create({ ...req.body, user: req.user.id })
    res.status(201).json(resume)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const getMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user.id }).sort('-updatedAt')
    res.json(resumes)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id })
    if (!resume) return res.status(404).json({ message: 'Resume not found' })
    res.json(resume)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const updateResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    )
    if (!resume) return res.status(404).json({ message: 'Resume not found' })
    res.json(resume)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({ _id: req.params.id, user: req.user.id })
    if (!resume) return res.status(404).json({ message: 'Resume not found' })
    res.json({ message: 'Resume deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
