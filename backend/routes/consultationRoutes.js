const express  = require('express')
const router   = express.Router()
const { protect } = require('../middleware/authMiddleware')
const {
  createConsultation,
  getAllConsultations,
  updateConsultationStatus,
  deleteConsultation,
} = require('../controllers/consultationController')

// POST /api/consultations  — public (form submission)
router.post('/',       createConsultation)

// GET /api/consultations   — admin only
router.get('/',        protect, getAllConsultations)

// PATCH /api/consultations/:id — admin only
router.patch('/:id',   protect, updateConsultationStatus)

// DELETE /api/consultations/:id — admin only
router.delete('/:id',  protect, deleteConsultation)

module.exports = router
