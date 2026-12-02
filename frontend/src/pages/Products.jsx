import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { products } from '../data/siteData'
import { PageHero, SectionHeading, CTA } from '../components/common/PageSections'
import './Products.css'

export default function Products() {
  return <>
    <PageHero label="Products and Supplies" title="Quality products sourced around your requirements." description="Explore our product categories. Contact us to request product availability and pricing based on your specifications."/>
    <section className="section-pad"><div className="container"><SectionHeading eyebrow="Product Categories" title="Explore what we can supply" description="Our product catalogue is organised around the needs of businesses, institutions and individual customers."/>
      <div className="products-grid">{products.map(p=><article className="product-card" key={p.name}><div className="product-icon"><p.icon/></div><span>{p.category}</span><h2>{p.name}</h2><p>Contact us with your specifications for a product quotation.</p><Link to="/request-quote" className="text-link">Request Pricing <ArrowRight size={16}/></Link></article>)}</div>
    </div></section><CTA/>
  </>
}
