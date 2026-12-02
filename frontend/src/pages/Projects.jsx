import { PageHero, SectionHeading, CTA } from '../components/common/PageSections'
import './Projects.css'

const capabilities = ['IT infrastructure installation','Computer laboratory setup','Office setup and furnishing','Network installation and configuration','Office equipment supply','Procurement and delivery projects']

export default function Projects() {
  return <>
    <PageHero label="Projects and Project Management" title="Coordinating solutions from planning to delivery." description="Our projects division aims to coordinate supply and implementation projects according to customer requirements, budgets and agreed timelines."/>
    <section className="section-pad"><div className="container"><SectionHeading eyebrow="Project Capabilities" title="Areas of project support" description="We intend to support private organisations, businesses and institutions with practical project coordination and implementation."/>
      <div className="capability-grid">{capabilities.map((item,i)=><article className="capability-card" key={item}><span>{String(i+1).padStart(2,'0')}</span><h2>{item}</h2></article>)}</div>
      <div className="project-approach"><h2>Our project approach</h2><p>We aim to understand the project scope, identify requirements, coordinate sourcing and implementation, and communicate progress throughout the project lifecycle.</p></div>
    </div></section><CTA/>
  </>
}
