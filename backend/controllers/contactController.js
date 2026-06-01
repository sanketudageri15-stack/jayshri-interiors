const ContactMessage = require('../models/ContactMessage')

/* POST /api/contact — public */
const createContactMessage = async (req, res) => {
  try {
    const { fullName, phone, email, message } = req.body

    if (!fullName || !phone || !email || !message) {
      return res.status(400).json({ message: 'Please fill in all required fields.' })
    }

    const contact = await ContactMessage.create({ fullName, phone, email, message })
    res.status(201).json({ message: 'Message sent successfully.', data: contact })
  } catch (err) {
    console.error('Create contact error:', err)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

/* GET /api/contact — protected */
const getAllContactMessages = async (_req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 })
    res.json(messages)
  } catch (err) {
    res.status(500).json({ message: 'Server error.' })
  }
}

/* DELETE /api/contact/:id — protected */
const deleteContactMessage = async (req, res) => {
  try {
    const msg = await ContactMessage.findByIdAndDelete(req.params.id)
    if (!msg) return res.status(404).json({ message: 'Message not found.' })
    res.json({ message: 'Message deleted successfully.' })
  } catch (err) {
    res.status(500).json({ message: 'Server error.' })
  }
}

module.exports = { createContactMessage, getAllContactMessages, deleteContactMessage }
