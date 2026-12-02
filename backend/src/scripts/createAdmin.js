
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import pool from '../config/database.js'

dotenv.config()

async function createAdmin() {
  const name = process.env.ADMIN_NAME?.trim()
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD

  if (!name || !email || !password) {
    throw new Error(
      'ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be configured in .env'
    )
  }

  if (password.length < 12) {
    throw new Error('Administrator password must be at least 12 characters.')
  }

  const passwordHash = await bcrypt.hash(password, 12)

  const result = await pool.query(
    `INSERT INTO admin_users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO NOTHING
     RETURNING id, name, email`,
    [name, email, passwordHash]
  )

  if (result.rowCount === 0) {
    console.log('An administrator with this email already exists.')
  } else {
    console.log('Administrator account created successfully.')
    console.log(`Administrator email: ${result.rows[0].email}`)
  }
}

createAdmin()
  .catch((error) => {
    console.error('Administrator setup failed:', error.message)
    process.exitCode = 1
  })
  .finally(async () => {
    await pool.end()
  })
