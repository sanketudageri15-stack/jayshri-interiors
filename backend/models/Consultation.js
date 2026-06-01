const mongoose = require('mongoose')

const consultationSchema = new mongoose.Schema(
  {
    fullName:        { type: String, required: true, trim: true },
    phone:           { type: String, required: true, trim: true },
    email:           { type: String, required: true, trim: true, lowercase: true },
    serviceType:     { type: String, required: true },
    preferredDate:   { type: Date },
    preferredTime:   { type: String },
    projectLocation: { type: String, required: true, trim: true },
    budgetRange:     { type: String },
    message:         { type: String, trim: true },
    status:          {
      type: String,
      enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Consultation', consultationSchema)
