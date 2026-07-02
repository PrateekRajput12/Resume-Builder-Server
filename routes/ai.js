import express from 'express'
import multer from 'multer'
import { atsScore, atsScoreFromPDF, improveBullet, aiGenerateSummary, aiSuggestSkills } from '../controllers/ai.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } })

router.use(protect)
router.post('/ats-score', atsScore)
router.post('/ats-score-pdf', upload.single('resume'), atsScoreFromPDF)
router.post('/improve-bullet', improveBullet)
router.post('/generate-summary', aiGenerateSummary)
router.post('/suggest-skills', aiSuggestSkills)

export default router
