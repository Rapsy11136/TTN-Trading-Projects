
import { useState } from 'react'
import { CheckCircle, Send } from 'lucide-react'
import { services } from '../data/siteData'
import { PageHero, FormField } from '../components/common/PageSections'
import './RequestQuote.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function RequestQuote() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [reference, setReference] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()

    setLoading(true)
    setError('')

    const form = e.currentTarget
    const formData = new FormData(form)

    const data = Object.fromEntries(formData.entries())

    try {
      const response = await fetch(`${API_URL}/api/enquiries/quote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to submit your request.')
      }

      setReference(result.reference)
      setSubmitted(true)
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
        label="Request a Quotation"
        title="Tell us what you need."
        description="Submit your product, supply or project requirements. Our team can use this information to prepare a suitable response."
      />

      <section className="section-pad quote-section">
        <div className="container quote-container">
          <div className="quote-panel">
            {submitted ? (
              <div className="quote-success">
                <CheckCircle />
                <h2>Quotation Request Received!</h2>
                <p>
                  Thank you for contacting TTN Trading and Projects.
                  Your request has been saved successfully.
                </p>
                <p>
                  Reference number: <strong>#{reference}</strong>
                </p>
                <button
                  className="button button--primary"
                  onClick={() => {
                    setSubmitted(false)
                    setReference(null)
                    setError('')
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <>
                <h2>Quotation Request Form</h2>
                <p className="quote-hint">
                  Please provide as much information as possible.
                </p>

                {error && (
                  <div className="form-feedback form-feedback--error" role="alert">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="quote-form">

                <div className="honeypot-field" aria-hidden="true">
                  <label htmlFor="quote-website">Leave this field empty</label>
                  <input
                    id="quote-website"
                    type="text"
                    name="website"
                    tabIndex="-1"
                    autoComplete="off"
                  />
                </div>

                {/* Keep all your existing form fields below */}
                  <FormField label="Full Name" name="name" required />

                  <FormField
                    label="Company / Organisation"
                    name="company"
                  />

                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    required
                  />

                  <FormField
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    required
                  />

                  <div className="form-field form-field--wide">
                    <label htmlFor="category">Service Category *</label>
                    <select
                      id="category"
                      name="category"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a category
                      </option>
                      {services.map((service) => (
                        <option key={service.title} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <FormField
                    label="Product or Service Required"
                    name="requirement"
                    required
                  />

                  <FormField
                    label="Quantity (Optional)"
                    name="quantity"
                  />

                  <div className="form-field form-field--wide">
                    <label htmlFor="description">
                      Describe Your Requirements *
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows="5"
                      required
                      maxLength={10000}
                      placeholder="Provide details about the products, services or project you need..."
                    />
                  </div>

                  <div className="form-field form-field--wide">
                    <label htmlFor="contactMethod">
                      Preferred Contact Method
                    </label>
                    <select
                      id="contactMethod"
                      name="contactMethod"
                      defaultValue="Email"
                    >
                      <option>Email</option>
                      <option>Phone</option>
                      <option>Either email or phone</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="button button--primary form-submit"
                    disabled={loading}
                  >
                    {loading ? 'Submitting...' : 'Submit Quotation Request'}
                    {!loading && <Send size={18} />}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
