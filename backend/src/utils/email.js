import nodemailer from 'nodemailer'

let transporter = null

function getTransporter() {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASSWORD,
  } = process.env

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    return null
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 587),
      secure: SMTP_SECURE === 'true',
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASSWORD,
      },
    })
  }

  return transporter
}

export async function sendNotification(subject, text) {
  const mailer = getTransporter()
  const recipient = process.env.NOTIFICATION_EMAIL

  if (!mailer || !recipient) {
    console.log('Email notification skipped: SMTP is not configured.')
    return
  }

  await mailer.sendMail({
    from: process.env.SMTP_USER,
    to: recipient,
    subject,
    text,
  })
}