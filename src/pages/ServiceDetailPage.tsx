import { ArrowLeft, ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import TechnologyIcon from '../components/TechnologyIcon'
import type { Service } from '../data/services'

type ServiceDetailPageProps = {
  service: Service
}

function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  return (
    <div className="inner-page service-detail-page">
      <PageHero
        className="service-detail-hero"
        description={service.description}
        eyebrow={`Services / ${service.number} / ${service.title}`}
        title={<>{service.title}<em className="page-hero-period">.</em></>}
      />

      <div className="page-container service-detail-content">
        <a className="back-link" href="/services"><ArrowLeft aria-hidden="true" size={15} /> All services</a>
        <section className="service-detail-intro" data-reveal>
          <span className="page-index">WHAT WE DELIVER</span>
          <h2>Thoughtful work.<br /><em>Useful outcomes.</em></h2>
          <p>{service.summary}</p>
        </section>

        <div className="service-detail-columns">
          <section className="detail-list-panel" data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />Deliverables</p>
            <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="detail-list-panel" data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />Business benefits</p>
            <ul>{service.benefits.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>

        <section className="technology-panel" data-reveal>
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" />Technical capabilities</p>
            <h2>Tools chosen for<br /><em>the problem at hand.</em></h2>
          </div>
          <div className="technology-tags">
            {service.technologies.map((technology) => (
              <TechnologyIcon key={technology} name={technology} />
            ))}
          </div>
        </section>

        <section className="page-cta-section service-detail-cta" data-reveal>
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" />Next step</p>
            <h2>Let’s talk about<br /><em>your project.</em></h2>
          </div>
          <a className="button button-primary" href="/contact">
            Start a project <ArrowRight aria-hidden="true" size={17} />
          </a>
        </section>
      </div>
    </div>
  )
}

export default ServiceDetailPage
