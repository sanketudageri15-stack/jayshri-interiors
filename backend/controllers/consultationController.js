const Consultation = require('../models/Consultation')

/* POST /api/consultations — public */
const createConsultation = async (req, res) => {
  try {
    const { fullName, phone, email, serviceType, projectLocation } = req.body

    if (!fullName || !phone || !email || !serviceType || !projectLocation) {
      return res.status(400).json({ message: 'Please fill in all required fields.' })
    }

    const consultation = await Consultation.create(req.body)
    res.status(201).json({ message: 'Consultation booked successfully.', data: consultation })
  } catch (err) {
    console.error('Create consultation error:', err)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

/* GET /api/consultations — protected */
const getAllConsultations = async (_req, res) => {
  try {
    const consultations = await Consultation.find().sort({ createdAt: -1 })
    res.json(consultations)
  } catch (err) {
    res.status(500).json({ message: 'Server error.' })
  }
}

/* PATCH /api/consultations/:id — protected */
const updateConsultationStatus = async (req, res) => {
  try {
    const { status } = req.body
    const validStatuses = ['Pending', 'Confirmed', 'Completed', 'Cancelled']

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' })
    }

    const consultation = await Consultation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )

    if (!consultation) return res.status(404).json({ message: 'Consultation not found.' })
    res.json(consultation)
  } catch (err) {
    res.status(500).json({ message: 'Server error.' })
  }
}

/* DELETE /api/consultations/:id — protected */
const deleteConsultation = async (req, res) => {
  try {
    const consultation = await Consultation.findByIdAndDelete(req.params.id)
    if (!consultation) return res.status(404).json({ message: 'Consultation not found.' })
    res.json({ message: 'Consultation deleted successfully.' })
  } catch (err) {
    res.status(500).json({ message: 'Server error.' })
  }
}

module.exports = { createConsultation, getAllConsultations, updateConsultationStatus, deleteConsultation }
