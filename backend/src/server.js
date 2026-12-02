
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import enquiriesRouter from './routes/enquiries.js'
import authRouter from './routes/auth.js'
import adminRouter from './routes/admin.js'

import pool, { initializeDatabase } from './config/database.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is missing from the backend .env file.')
}

app.use(cors({
  origin: [
    process.env.FRONTEND_URL,
    'http://localhost:5173',
  ],
  credentials: true,
}))

app.use(express.json({ limit: '1mb' }))

// API home
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'TTN Trading and Projects API is running',
  })
})

// Database health check
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1')

    res.json({
      success: true,
      message: 'API and database are running.',
    })
  } catch (error) {
    console.error('Health check error:', error.message)

    res.status(503).json({
      success: false,
      message: 'Database connection failed.',
    })
  }
})

// API routes
app.use('/api/auth', authRouter)
app.use('/api/enquiries', enquiriesRouter)
app.use('/api/admin', adminRouter)

// Handle unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API route not found: ${req.method} ${req.originalUrl}`,
  })
})

// Handle other unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found.',
  })
})

// Start server
async function startServer() {
  try {
    await pool.query('SELECT 1')
    console.log('PostgreSQL connected successfully.')

    await initializeDatabase()

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Could not start the server:', error.message)
    process.exit(1)
  }
}

startServer()
