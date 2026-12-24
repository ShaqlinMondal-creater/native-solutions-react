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
          <span className="page-index">Project scope</span>
          <h2>What we can build.</h2>
          <p>{service.summary}</p>
        </section>

        <div className="service-detail-columns">
          <section className="detail-list-panel" data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />Typical deliverables</p>
            <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="detail-list-panel" data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />What this helps you achieve</p>
            <ul>{service.benefits.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>

        <section className="technology-panel" data-reveal>
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" />Technical capabilities</p>
            <h2>Tools suited to your project.</h2>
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
            <h2>Let’s discuss your requirements.</h2>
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
