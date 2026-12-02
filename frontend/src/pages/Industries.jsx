import { industries } from '../data/siteData'
import { PageHero, CTA } from '../components/common/PageSections'
import './Industries.css'

export default function Industries() {
  return <>
    <PageHero label="Industries We Serve" title="Supporting organisations across different sectors." description="TTN Trading and Projects aims to serve a broad customer base through flexible supply, IT and project services."/>
    <section className="section-pad"><div className="container industries-grid">
      {industries.map(i=><article className="industry-card" key={i.name}><i.icon/><h2>{i.name}</h2><p>Supply and service solutions intended to support the operational requirements of this sector.</p></article>)}
    </div></section><CTA/>
  </>
}
