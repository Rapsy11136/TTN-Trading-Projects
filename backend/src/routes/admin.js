
import express from 'express'
import pool from '../config/database.js'
import requireAdmin from '../middleware/requireAdmin.js'

const router = express.Router()

// Every route in this file requires administrator authentication.
router.use(requireAdmin)

const quoteStatuses = ['pending', 'in_progress', 'completed', 'cancelled']
const messageStatuses = ['unread', 'read']

function getPagination(query) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1)
  const limit = Math.min(
    100,
    Math.max(1, Number.parseInt(query.limit, 10) || 10)
  )

  return {
    page,
    limit,
    offset: (page - 1) * limit,
  }
}

function validId(value) {
  return /^\d+$/.test(value) && Number(value) > 0
}

// DASHBOARD STATISTICS
router.get('/dashboard/stats', async (req, res) => {
  try {
    const [
      quotesResult,
      pendingQuotesResult,
      completedQuotesResult,
      messagesResult,
      unreadMessagesResult,
    ] = await Promise.all([
      pool.query('SELECT COUNT(*)::int AS total FROM quote_requests'),
      pool.query(
        `SELECT COUNT(*)::int AS total
         FROM quote_requests
         WHERE status = 'pending'`
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total
         FROM quote_requests
         WHERE status = 'completed'`
      ),
      pool.query('SELECT COUNT(*)::int AS total FROM contact_messages'),
      pool.query(
        `SELECT COUNT(*)::int AS total
         FROM contact_messages
         WHERE status = 'unread'`
      ),
    ])

    return res.json({
      success: true,
      stats: {
        totalQuotes: quotesResult.rows[0].total,
        pendingQuotes: pendingQuotesResult.rows[0].total,
        completedQuotes: completedQuotesResult.rows[0].total,
        totalMessages: messagesResult.rows[0].total,
        unreadMessages: unreadMessagesResult.rows[0].total,
      },
    })
  } catch (error) {
    console.error('Dashboard statistics error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to load dashboard statistics.',
    })
  }
})

// GET ALL QUOTE REQUESTS
router.get('/quotes', async (req, res) => {
  try {
    const { page, limit, offset } = getPagination(req.query)
    const search =
      typeof req.query.search === 'string' ? req.query.search.trim() : ''
    const status =
      typeof req.query.status === 'string' ? req.query.status.trim() : ''

    if (status && !quoteStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid quotation status.',
      })
    }

    const conditions = []
    const values = []

    if (status) {
      values.push(status)
      conditions.push(`status = $${values.length}`)
    }

    if (search) {
      values.push(`%${search}%`)
      conditions.push(
        `(name ILIKE $${values.length}
          OR company ILIKE $${values.length}
          OR email ILIKE $${values.length}
          OR requirement ILIKE $${values.length})`
      )
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(' AND ')}`
      : ''

    const countResult = await pool.query(
      `SELECT COUNT(*)::int AS total
       FROM quote_requests
       ${whereClause}`,
      values
    )

    const dataValues = [...values, limit, offset]

    const result = await pool.query(
      `SELECT id, name, company, email, phone, category,
              requirement, quantity, description, contact_method,
              status, created_at
       FROM quote_requests
       ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${values.length + 1}
       OFFSET $${values.length + 2}`,
      dataValues
    )

    return res.json({
      success: true,
      requests: result.rows,
      pagination: {
        page,
        limit,
        total: countResult.rows[0].total,
        totalPages: Math.ceil(countResult.rows[0].total / limit),
      },
    })
  } catch (error) {
    console.error('Quote requests error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to load quotation requests.',
    })
  }
})

// GET ONE QUOTE REQUEST
router.get('/quotes/:id', async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid quotation request ID.',
      })
    }

    const result = await pool.query(
      `SELECT id, name, company, email, phone, category,
              requirement, quantity, description, contact_method,
              status, created_at
       FROM quote_requests
       WHERE id = $1`,
      [Number(req.params.id)]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Quotation request not found.',
      })
    }

    return res.json({
      success: true,
      request: result.rows[0],
    })
  } catch (error) {
    console.error('Quote details error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to load quotation details.',
    })
  }
})

// UPDATE QUOTE REQUEST STATUS
router.patch('/quotes/:id/status', async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid quotation request ID.',
      })
    }

    const status =
      typeof req.body.status === 'string' ? req.body.status.trim() : ''

    if (!quoteStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${quoteStatuses.join(', ')}.`,
      })
    }

    const result = await pool.query(
      `UPDATE quote_requests
       SET status = $1
       WHERE id = $2
       RETURNING id, status`,
      [status, Number(req.params.id)]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Quotation request not found.',
      })
    }

    return res.json({
      success: true,
      message: 'Quotation status updated.',
      request: result.rows[0],
    })
  } catch (error) {
    console.error('Quote status update error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to update quotation status.',
    })
  }
})

// DELETE QUOTE REQUEST
router.delete('/quotes/:id', async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid quotation request ID.',
      })
    }

    const result = await pool.query(
      'DELETE FROM quote_requests WHERE id = $1 RETURNING id',
      [Number(req.params.id)]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Quotation request not found.',
      })
    }

    return res.json({
      success: true,
      message: 'Quotation request deleted.',
    })
  } catch (error) {
    console.error('Quote deletion error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to delete quotation request.',
    })
  }
})

// GET ALL CONTACT MESSAGES
router.get('/messages', async (req, res) => {
  try {
    const { page, limit, offset } = getPagination(req.query)
    const search =
      typeof req.query.search === 'string' ? req.query.search.trim() : ''
    const status =
      typeof req.query.status === 'string' ? req.query.status.trim() : ''

    if (status && !messageStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid message status.',
      })
    }

    const conditions = []
    const values = []

    if (status) {
      values.push(status)
      conditions.push(`status = $${values.length}`)
    }

    if (search) {
      values.push(`%${search}%`)
      conditions.push(
        `(name ILIKE $${values.length}
          OR email ILIKE $${values.length}
          OR subject ILIKE $${values.length})`
      )
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(' AND ')}`
      : ''

    const countResult = await pool.query(
      `SELECT COUNT(*)::int AS total
       FROM contact_messages
       ${whereClause}`,
      values
    )

    const result = await pool.query(
      `SELECT id, name, email, subject, message, status, created_at
       FROM contact_messages
       ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${values.length + 1}
       OFFSET $${values.length + 2}`,
      [...values, limit, offset]
    )

    return res.json({
      success: true,
      messages: result.rows,
      pagination: {
        page,
        limit,
        total: countResult.rows[0].total,
        totalPages: Math.ceil(countResult.rows[0].total / limit),
      },
    })
  } catch (error) {
    console.error('Contact messages error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to load contact messages.',
    })
  }
})

// GET ONE CONTACT MESSAGE
router.get('/messages/:id', async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid message ID.',
      })
    }

    const result = await pool.query(
      `SELECT id, name, email, subject, message, status, created_at
       FROM contact_messages
       WHERE id = $1`,
      [Number(req.params.id)]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found.',
      })
    }

    return res.json({
      success: true,
      message: result.rows[0],
    })
  } catch (error) {
    console.error('Contact message details error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to load contact message.',
    })
  }
})

// MARK CONTACT MESSAGE AS READ OR UNREAD
router.patch('/messages/:id/status', async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid message ID.',
      })
    }

    const status =
      typeof req.body.status === 'string' ? req.body.status.trim() : ''

    if (!messageStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be read or unread.',
      })
    }

    const result = await pool.query(
      `UPDATE contact_messages
       SET status = $1
       WHERE id = $2
       RETURNING id, status`,
      [status, Number(req.params.id)]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found.',
      })
    }

    return res.json({
      success: true,
      message: 'Contact message status updated.',
      record: result.rows[0],
    })
  } catch (error) {
    console.error('Contact message status error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to update contact message status.',
    })
  }
})

// DELETE CONTACT MESSAGE
router.delete('/messages/:id', async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid message ID.',
      })
    }

    const result = await pool.query(
      'DELETE FROM contact_messages WHERE id = $1 RETURNING id',
      [Number(req.params.id)]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found.',
      })
    }

    return res.json({
      success: true,
      message: 'Contact message deleted.',
    })
  } catch (error) {
    console.error('Contact message deletion error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to delete contact message.',
    })
  }
})

export default router
