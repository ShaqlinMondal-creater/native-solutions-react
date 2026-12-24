import { ArrowRight, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import { services } from '../data/services'
import { methodology } from '../data/methodology'

function ServicesPage() {
  return (
    <div className="inner-page services-page">
      <PageHero
        className="services-page-hero"
        description="From a public website to the software behind your operations, we help shape, design and develop digital products around the people who use them."
        eyebrow="Services / Digital engineering"
        title={<>The right solution.<br /><em>Built around your business.</em></>}
      />

      <section aria-label="Our services" className="page-container services-catalog">
        <div className="services-catalog-intro" data-reveal>
          <span className="page-index">Explore our capabilities</span>
          <p>Services can be combined into a single project when the requirements call for it.</p>
        </div>
        <div className="services-catalog-grid">
          {services.map((service) => (
            <a
              className="services-catalog-card"
              data-reveal
              href={`/services/${service.slug}`}
              key={service.slug}
            >
              <span className="catalog-card-number">{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.summary}</p>
              <span className="catalog-card-link">
                Explore service <ArrowUpRight aria-hidden="true" size={16} />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="services-method-title" className="service-method-section">
        <div className="page-container service-method-grid">
          <div data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />How we deliver</p>
            <h2 className="section-title" id="services-method-title">
              Clear decisions.
              <br /><em>Steady progress.</em>
            </h2>
            <p className="section-description">
              We agree on the scope, choose an appropriate technical direction,
              and review working features as they are developed.
            </p>
          </div>
          <ol className="service-method-list">
            {methodology.map((stage) => (
              <li data-reveal key={stage.number}>
                <span>{stage.number}</span>
                <div><h3>{stage.title}</h3><p>{stage.description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-cta-section page-container" data-reveal>
        <div>
          <p className="eyebrow"><span className="eyebrow-rule" />Your next project</p>
          <h2>Let’s turn your requirements<br /><em>into a plan.</em></h2>
        </div>
        <a className="button button-primary" href="/contact">
          Discuss your project <ArrowRight aria-hidden="true" size={17} />
        </a>
      </section>
    </div>
  )
}

export default ServicesPage
