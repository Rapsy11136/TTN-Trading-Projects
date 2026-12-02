
import { useState } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import {
  PageHero,
  SectionHeading,
  FormField,
} from '../components/common/PageSections'
import './Contact.css'

const FORMSPREE_URL = 'https://formspree.io/f/xbgonvka'

const emails = [
  'raphepelat@gmail.com',
  'Phosaneo7@gmail.com',
  'Thabangmanthata55@gmail.com',
]

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    setLoading(true)
    setError('')
    setSuccess(false)

    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    if (data.website) {
      setLoading(false)
      return
    }

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.errors?.map((item) => item.message).join(', ') ||
          'Unable to send your enquiry. Please try again.'
        )
      }

      setSuccess(true)
      form.reset()
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHero
        label="Contact Us"
        title="Let's discuss your requirements."
        description="Whether you need IT support, general supplies, cleaning materials or project services, we welcome your enquiry."
      />

      <section className="section-pad contact-section">
        <div className="container contact-layout">
          <div>
            <SectionHeading
              eyebrow="Get In Touch"
              title="We welcome your enquiries."
            />

            <p className="body-copy">
              Contact us using the email addresses below for business
              enquiries, quotations, product sourcing and potential
              business partnerships.
            </p>

            <div className="contact-email-list">
              {emails.map((email) => (
                <a key={email} href={`mailto:${email}`}>
                  <Mail />
                  <span>{email}</span>
                </a>
              ))}
            </div>

            <div className="contact-location">
              <MapPin />
              <span>South Africa</span>
            </div>
          </div>

          <div className="contact-form-panel">
            <h2>Business Enquiry</h2>

            {success && (
              <div className="form-feedback form-feedback--success" role="status">
                Your enquiry has been sent successfully. Thank you for contacting TTN Trading and Projects!
              </div>
            )}

            {error && (
              <div className="form-feedback form-feedback--error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="honeypot-field" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex="-1"
                  autoComplete="off"
                />
              </div>

              <FormField label="Your Name" name="name" required />

              <FormField
                label="Email Address"
                name="email"
                type="email"
                required
              />

              <FormField label="Subject" name="subject" required />

              <div className="form-field">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  maxLength={10000}
                  required
                  placeholder="How can we assist you?"
                />
              </div>

              <button
                className="button button--primary contact-submit"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Enquiry'}
                {!loading && <Send size={17} />}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
