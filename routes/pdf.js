import express from 'express'
import { downloadPDF, previewHTML } from '../controllers/pdf.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()
router.use(protect)

router.get('/download/:id', downloadPDF)
router.get('/preview/:id', previewHTML)

export default router
