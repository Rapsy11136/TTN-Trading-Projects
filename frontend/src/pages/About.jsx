import { Award, Target, CheckCircle } from 'lucide-react'
import { PageHero, SectionHeading, CTA } from '../components/common/PageSections'
import './About.css'

const values = [
  ['Integrity','Conducting business honestly and ethically.'],
  ['Reliability','Working to meet commitments and customer expectations.'],
  ['Quality','Seeking to provide products and services that meet appropriate requirements.'],
  ['Customer Satisfaction','Putting client needs and expectations first.'],
  ['Innovation','Embracing technology and better ways of working.'],
  ['Professionalism','Maintaining high standards in business operations.'],
  ['Growth','Developing the company and exploring new opportunities.'],
]

export default function About() {
  return <>
    <PageHero label="About Our Company" title="Building partnerships through quality and reliable service." description="Discover TTN Trading and Projects, our business approach, values and commitment to serving our customers."/>
    <section className="section-pad"><div className="container about-intro">
      <div><SectionHeading eyebrow="Company Overview" title="Who we are"/>
        <p className="body-copy">TTN Trading and Projects is a diversified, multi-service trading, supply and project management company established to provide reliable, affordable and professional products and services to individuals, businesses, private organisations and government institutions.</p>
        <p className="body-copy">Our business is built around providing convenient access to quality products and dependable services under one roof. We aim to understand our clients' needs, deliver practical solutions and establish long-term business relationships.</p>
      </div>
      <div className="about-purpose">
        <div><Award/><h2>Our Vision</h2><p>To become a recognised, reliable and competitive multi-service trading and projects company in South Africa, known for quality products, excellent service delivery, innovation and professional business practices.</p></div>
        <hr/>
        <div><Target/><h2>Our Mission</h2><p>To provide quality products, reliable services and cost-effective solutions that meet our customers' needs while building lasting partnerships and business opportunities.</p></div>
      </div>
    </div></section>
    <section className="section-pad section-muted"><div className="container"><SectionHeading eyebrow="Our Principles" title="Our core values" description="The principles that guide the way we aim to work with customers and partners."/>
      <div className="values-grid">{values.map(([title,desc])=><article className="value-card" key={title}><CheckCircle/><h3>{title}</h3><p>{desc}</p></article>)}</div>
    </div></section><CTA/>
  </>
}
