import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Braces,
  Code2,
  Cpu,
  Database,
  Layers3,
  Palette,
  ShoppingBag,
} from 'lucide-react'
import { services } from '../data/services'

const serviceIcons = {
  code: Code2,
  layers: Layers3,
  commerce: ShoppingBag,
  blocks: Blocks,
  database: Database,
  api: Braces,
  design: Palette,
  automation: Cpu,
}

function ServicesSection() {
  return (
    <section
      aria-labelledby="services-title"
      className="services-section page-container"
      id="services"
    >
      <div className="section-intro" data-reveal>
        <p className="eyebrow">
          <span className="eyebrow-rule" />
          What we do
        </p>
        <h2 className="section-title" id="services-title">
          Digital solutions for
          <br />
          <em>real business needs.</em>
        </h2>
        <p className="section-description">
          Whether you are launching a product, improving an existing website or
          connecting business operations, we bring design and full-stack
          development together to build the right solution.
        </p>
      </div>

      <div className="service-grid">
        {services.map(({ number, icon, slug, title, summary }) => {
          const Icon = serviceIcons[icon]
          return (
            <a className="service-card" data-reveal href={`/services/${slug}`} key={number}>
              <div className="service-card-meta">
                <span>{number}</span>
                <Icon aria-hidden="true" className="service-icon" size={22} strokeWidth={1.5} />
              </div>
              <h3>{title}</h3>
              <p>{summary}</p>
              <ArrowUpRight
                aria-hidden="true"
                className="service-arrow"
                size={17}
              />
            </a>
          )
        })}
      </div>
      <a className="button button-secondary services-section-cta" href="/services">
        Explore all services <ArrowRight aria-hidden="true" size={16} />
      </a>
    </section>
  )
}

export default ServicesSection
