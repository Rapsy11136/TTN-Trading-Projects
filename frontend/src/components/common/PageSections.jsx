import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function PageHero({ label, title, description }) {
  return <section className="page-hero">
    <div className="container">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="page-hero__description">{description}</p>
    </div>
  </section>
}

export function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading">
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
}

export function CTA() {
  return <section className="cta-section">
    <div className="container cta-section__inner">
      <div>
        <h2>Let's work together.</h2>
        <p>Tell us what your business or organisation needs.</p>
      </div>
      <Link to="/request-quote" className="button button--light">Request a Quote <ArrowRight size={18} /></Link>
    </div>
  </section>
}

export function FormField({ label, name, type = 'text', required = false }) {
  return <div className="form-field">
    <label htmlFor={name}>{label}{required ? ' *' : ''}</label>
    <input id={name} name={name} type={type} required={required} />
  </div>
}
