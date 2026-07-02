import express from 'express'
import { createResume, getMyResumes, getResume, updateResume, deleteResume } from '../controllers/resume.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()
router.use(protect)

router.post('/', createResume)
router.get('/', getMyResumes)
router.get('/:id', getResume)
router.put('/:id', updateResume)
router.delete('/:id', deleteResume)

export default router
