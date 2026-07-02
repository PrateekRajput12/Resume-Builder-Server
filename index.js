import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json({ limit: '10mb' }))

import authRoutes from './routes/auth.js'
import resumeRoutes from './routes/resume.js'
import aiRoutes from './routes/ai.js'
import pdfRoutes from './routes/pdf.js'

app.use('/api/auth', authRoutes)
app.use('/api/resumes', resumeRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/pdf', pdfRoutes)

app.get('/', (req, res) => res.json({ message: 'AI Resume Builder API running' }))

const PORT = process.env.PORT || 5000

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected')
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  })
  .catch(err => console.error('DB connection error:', err))
