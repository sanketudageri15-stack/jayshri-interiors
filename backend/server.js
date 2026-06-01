const express   = require('express')
const cors      = require('cors')
const dotenv    = require('dotenv')
const connectDB = require('./config/db')

dotenv.config()
connectDB()

const app = express()

/* ── CORS ── */
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:5173',
  'http://localhost:5173',
  'http://localhost:4173',
]
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true)
    cb(new Error('Not allowed by CORS'))
  },
  credentials: true,
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

/* ── ROUTES ── */
app.use('/api/auth',          require('./routes/authRoutes'))
app.use('/api/consultations', require('./routes/consultationRoutes'))
app.use('/api/contact',       require('./routes/contactRoutes'))

app.get('/api/health', (_req, res) =>
  res.json({ status: 'OK', message: 'Jayshri Interiors API is running.' })
)

/* ── 404 ── */
app.use((_req, res) => res.status(404).json({ message: 'Route not found.' }))

/* ── GLOBAL ERROR HANDLER ── */
app.use((err, _req, res, _next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({ message: err.message || 'Internal server error.' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`✅  Server running on port ${PORT}`))
