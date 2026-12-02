import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Target } from 'lucide-react'
import { services, industries, advantages } from '../data/siteData'
import { SectionHeading, CTA } from '../components/common/PageSections'
import './Home.css'

export default function Home() {
  return <>
    <section className="home-hero">
      <div className="home-hero__image" role="img" aria-label="Modern tall glass office buildings" />
      <div className="home-hero__overlay" />
      <div className="container home-hero__content">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
          <p className="eyebrow">IT SOLUTIONS | GENERAL SUPPLIES | PROJECTS</p>
          <h1>Your Trusted Partner in <span>Trading and Solutions.</span></h1>
          <p className="home-hero__intro">Delivering reliable IT solutions, quality supplies and professional project services to businesses, institutions and individuals across South Africa.</p>
          <div className="button-row">
            <Link to="/services" className="button button--primary">Explore Our Services <ArrowRight size={18}/></Link>
            <Link to="/request-quote" className="button button--outline">Request a Quotation</Link>
          </div>
        </motion.div>
      </div>
      <div className="home-hero__trust"><span>Multiple services under one roof</span><span>Reliable and professional</span><span>Quality products and services</span><span>Customer-focused solutions</span></div>
    </section>

    <section className="section-pad">
      <div className="container home-about">
        <div>
          <SectionHeading eyebrow="Who We Are" title="A business built around your needs." description="TTN Trading and Projects is a diversified trading, supply and project management company established to provide reliable, affordable and professional products and services."/>
          <p className="body-copy">We aim to make it easier for customers to access quality products, dependable services and practical business solutions through one trusted business partner.</p>
          <Link to="/about" className="text-link">Discover Our Company <ArrowRight size={17}/></Link>
        </div>
        <div className="commitment-card">
          <Target size={38}/>
          <h3>Our Commitment</h3>
          <p>Quality products, cost-effective solutions, transparent communication and professional customer service.</p>
          {['Customer-focused solutions', 'Flexible product sourcing', 'Professional service delivery'].map(x => <div className="check-line" key={x}><CheckCircle size={18}/>{x}</div>)}
        </div>
      </div>
    </section>

    <section className="section-pad section-muted">
      <div className="container">
        <SectionHeading eyebrow="What We Do" title="Our business divisions" description="A diverse range of products and services designed to meet different customer and organisational requirements."/>
        <div className="card-grid card-grid--3">{services.map(s => <article className="info-card" key={s.title}><s.icon/><h3>{s.title}</h3><p>{s.description}</p><Link to="/services" className="text-link">Learn More <ArrowRight size={16}/></Link></article>)}</div>
      </div>
    </section>

    <section className="section-pad">
      <div className="container">
        <SectionHeading eyebrow="Our Advantage" title="Why work with TTN?" description="We aim to build long-term business relationships through practical solutions and professional service."/>
        <div className="card-grid card-grid--4">{advantages.map(a => <article className="simple-feature" key={a.title}><a.icon/><h3>{a.title}</h3><p>{a.description}</p></article>)}</div>
      </div>
    </section>

    <section className="section-pad section-muted">
      <div className="container">
        <SectionHeading eyebrow="Our Markets" title="Industries we serve" description="Our services are intended to support customers across a wide range of industries."/>
        <div className="industry-strip">{industries.map(i => <div className="industry-chip" key={i.name}><i.icon/><span>{i.name}</span></div>)}</div>
      </div>
    </section>
    <CTA/>
  </>
}
