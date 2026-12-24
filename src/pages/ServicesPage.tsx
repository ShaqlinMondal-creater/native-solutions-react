import { ArrowRight, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import { services } from '../data/services'
import { methodology } from '../data/methodology'

function ServicesPage() {
  return (
    <div className="inner-page services-page">
      <PageHero
        className="services-page-hero"
        description="Strategy, design, and software engineering in one focused partnership. We shape the right digital solution around your product, people, and day-to-day work."
        eyebrow="Services / Digital engineering"
        title={<>Build the right thing.<br /><em>Build it well.</em></>}
      />

      <section aria-label="Our services" className="page-container services-catalog">
        <div className="services-catalog-intro" data-reveal>
          <span className="page-index">01 — CAPABILITIES</span>
          <p>Choose the capability closest to your current need—from a clearer customer journey to the systems that support daily operations.</p>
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
            <p className="eyebrow"><span className="eyebrow-rule" />A considered process</p>
            <h2 className="section-title" id="services-method-title">
              Clear thinking,
              <br /><em>careful delivery.</em>
            </h2>
            <p className="section-description">
              Good engineering starts with understanding the problem. We keep
              scope visible, decisions collaborative, and progress easy to follow.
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
          <p className="eyebrow"><span className="eyebrow-rule" />Start with a conversation</p>
          <h2>Have a challenge<br /><em>worth solving?</em></h2>
        </div>
        <a className="button button-primary" href="/contact">
          Tell us about it <ArrowRight aria-hidden="true" size={17} />
        </a>
      </section>
    </div>
  )
}

export default ServicesPage
