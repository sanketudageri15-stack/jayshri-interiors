const express  = require('express')
const router   = express.Router()
const { protect } = require('../middleware/authMiddleware')
const {
  createContactMessage,
  getAllContactMessages,
  deleteContactMessage,
} = require('../controllers/contactController')

// POST /api/contact  — public (form submission)
router.post('/',      createContactMessage)

// GET /api/contact   — admin only
router.get('/',       protect, getAllContactMessages)

// DELETE /api/contact/:id — admin only
router.delete('/:id', protect, deleteContactMessage)

module.exports = router
