import mongoose from 'mongoose'

const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, default: 'My Resume' },
  template: { type: String, default: 'classic' },

  personal: {
    fullName: { type: String, default: '' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    location: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    github: { type: String, default: '' },
    portfolio: { type: String, default: '' },
    summary: { type: String, default: '' },
  },

  experience: [{
    company: String,
    role: String,
    startDate: String,
    endDate: String,
    current: { type: Boolean, default: false },
    description: String,
    achievements: [String],
  }],

  education: [{
    institution: String,
    degree: String,
    field: String,
    startYear: String,
    endYear: String,
    grade: String,
  }],

  skills: {
    technical: [String],
    soft: [String],
    languages: [String],
    tools: [String],
  },

  projects: [{
    name: String,
    description: String,
    techStack: [String],
    liveUrl: String,
    githubUrl: String,
  }],

  certifications: [{
    name: String,
    issuer: String,
    date: String,
    url: String,
  }],

  lastATSScore: { type: Number, default: null },
  lastJobDescription: { type: String, default: '' },

}, { timestamps: true })

export default mongoose.model('Resume', resumeSchema)
