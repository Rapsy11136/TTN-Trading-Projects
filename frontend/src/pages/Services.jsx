import { Link } from 'react-router-dom'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { services } from '../data/siteData'
import { PageHero, CTA } from '../components/common/PageSections'
import './Services.css'

export default function Services() {
  return <>
    <PageHero label="Our Services" title="Practical solutions for diverse business needs." description="Explore our business divisions and the products and services we aim to provide."/>
    <section className="section-pad"><div className="container services-grid">
      {services.map(s=><article className="service-detail" key={s.title}><s.icon/><h2>{s.title}</h2><p>{s.description}</p><ul>{s.items.map(item=><li key={item}><CheckCircle/>{item}</li>)}</ul><Link to="/request-quote" className="text-link">Enquire About This Service <ArrowRight size={16}/></Link></article>)}
    </div></section><CTA/>
  </>
}
