
import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import pool from '../config/database.js'
import requireAdmin from '../middleware/requireAdmin.js'
import { rateLimit } from 'express-rate-limit'

const router = express.Router()

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts. Please try again in 15 minutes.',
  },
})

// ADMIN LOGIN
router.post('/login', loginLimiter, async (req, res) => {
  try {
    const email =
      typeof req.body.email === 'string'
        ? req.body.email.trim().toLowerCase()
        : ''

    const password =
      typeof req.body.password === 'string'
        ? req.body.password
        : ''

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      })
    }

    const result = await pool.query(
      `SELECT id, name, email, password_hash, role, is_active
       FROM admin_users
       WHERE email = $1`,
      [email]
    )

    const admin = result.rows[0]

    if (!admin || !admin.is_active) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    const passwordMatches = await bcrypt.compare(
      password,
      admin.password_hash
    )

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '8h',
      }
    )

    return res.json({
      success: true,
      message: 'Login successful.',
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    })
  } catch (error) {
    console.error('Admin login error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to log in. Please try again.',
    })
  }
})

// CHECK CURRENT ADMIN SESSION
router.get('/me', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, role, is_active
       FROM admin_users
       WHERE id = $1`,
      [req.admin.id]
    )

    const admin = result.rows[0]

    if (!admin || !admin.is_active) {
      return res.status(401).json({
        success: false,
        message: 'Administrator account is unavailable.',
      })
    }

    return res.json({
      success: true,
      admin,
    })
  } catch (error) {
    console.error('Admin session error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to verify administrator session.',
    })
  }
})

export default router
