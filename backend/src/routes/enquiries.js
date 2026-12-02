
import express from 'express'
import pool from '../config/database.js'
import { sendNotification } from '../utils/email.js'
import { rateLimit } from 'express-rate-limit'

const router = express.Router()

// Rate limit: maximum 5 submissions per 15 minutes
const submissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many submissions. Please try again in 15 minutes.',
  },
})

// Clean incoming text values
function clean(value) {
  return typeof value === 'string' ? value.trim() : ''
}

// Validate email addresses
function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Send email without interrupting database submissions
function sendEmailNotification(subject, message) {
  sendNotification(subject, message).catch((error) => {
    console.error('Email notification failed:', error.message)
  })
}

// Check honeypot field
function isSpam(req, res) {
  if (clean(req.body.website)) {
    res.status(400).json({
      success: false,
      message: 'Unable to process this submission.',
    })
    return true
  }

  return false
}

// ========================================
// SUBMIT QUOTATION REQUEST
// ========================================

router.post('/quote', submissionLimiter, async (req, res) => {
  try {
    if (isSpam(req, res)) return

    const name = clean(req.body.name)
    const company = clean(req.body.company)
    const email = clean(req.body.email)
    const phone = clean(req.body.phone)
    const category = clean(req.body.category)
    const requirement = clean(req.body.requirement)
    const quantity = clean(req.body.quantity)
    const description = clean(req.body.description)
    const contactMethod = clean(req.body.contactMethod)

    if (!name || !email || !phone || !category || !requirement || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please complete all required fields.',
      })
    }

    if (!validEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      })
    }

    if (
      name.length > 150 ||
      company.length > 200 ||
      email.length > 255 ||
      phone.length > 50 ||
      category.length > 150 ||
      requirement.length > 255 ||
      quantity.length > 100 ||
      description.length > 10000 ||
      contactMethod.length > 50
    ) {
      return res.status(400).json({
        success: false,
        message: 'One or more fields exceed the allowed length.',
      })
    }

    const result = await pool.query(
      `INSERT INTO quote_requests
      (name, company, email, phone, category, requirement,
       quantity, description, contact_method)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id, created_at`,
      [
        name,
        company || null,
        email,
        phone,
        category,
        requirement,
        quantity || null,
        description,
        contactMethod || 'Email',
      ]
    )

    const quote = result.rows[0]

    sendEmailNotification(
      'New quotation request - TTN Trading and Projects',
      `A new quotation request has been received.

Reference: ${quote.id}
Name: ${name}
Company: ${company || 'Not provided'}
Email: ${email}
Phone: ${phone}
Category: ${category}
Requirement: ${requirement}
Quantity: ${quantity || 'Not provided'}
Preferred contact: ${contactMethod || 'Email'}

Description:
${description}`
    )

    return res.status(201).json({
      success: true,
      message: 'Your quotation request has been received successfully.',
      reference: quote.id,
    })
  } catch (error) {
    console.error('Quotation submission error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to submit your quotation request. Please try again.',
    })
  }
})

// ========================================
// SUBMIT CONTACT MESSAGE
// ========================================

router.post('/contact', submissionLimiter, async (req, res) => {
  try {
    if (isSpam(req, res)) return

    const name = clean(req.body.name)
    const email = clean(req.body.email)
    const subject = clean(req.body.subject)
    const message = clean(req.body.message)

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please complete all required fields.',
      })
    }

    if (!validEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      })
    }

    if (
      name.length > 150 ||
      email.length > 255 ||
      subject.length > 255 ||
      message.length > 10000
    ) {
      return res.status(400).json({
        success: false,
        message: 'One or more fields exceed the allowed length.',
      })
    }

    const result = await pool.query(
      `INSERT INTO contact_messages
      (name, email, subject, message)
      VALUES ($1, $2, $3, $4)
      RETURNING id, created_at`,
      [name, email, subject, message]
    )

    const contact = result.rows[0]

    sendEmailNotification(
      'New business enquiry - TTN Trading and Projects',
      `A new business enquiry has been received.

Reference: ${contact.id}
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`
    )

    return res.status(201).json({
      success: true,
      message: 'Your enquiry has been sent successfully.',
      reference: contact.id,
    })
  } catch (error) {
    console.error('Contact submission error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to send your enquiry. Please try again.',
    })
  }
})

export default router
