
import jwt from 'jsonwebtoken'
import pool from '../config/database.js'

export default async function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Administrator authentication is required.',
    })
  }

  const token = authHeader.slice(7).trim()

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authentication token is missing.',
    })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if (!decoded.id || decoded.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Administrator access is required.',
      })
    }

    const result = await pool.query(
      `SELECT id, name, email, role, is_active
       FROM admin_users
       WHERE id = $1
       LIMIT 1`,
      [decoded.id]
    )

    const admin = result.rows[0]

    if (!admin || !admin.is_active || admin.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Your administrator account is inactive or unavailable.',
      })
    }

    req.admin = {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    }

    return next()
  } catch (error) {
    if (
      error.name === 'JsonWebTokenError' ||
      error.name === 'TokenExpiredError' ||
      error.name === 'NotBeforeError'
    ) {
      return res.status(401).json({
        success: false,
        message: 'Your session is invalid or has expired. Please log in again.',
      })
    }

    console.error(
      'Administrator authentication error:',
      error.message
    )

    return res.status(500).json({
      success: false,
      message: 'Unable to verify administrator access.',
    })
  }
}
