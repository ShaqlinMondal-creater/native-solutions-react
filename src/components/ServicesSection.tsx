import {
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
          What we engineer
        </p>
        <h2 className="section-title" id="services-title">
          Digital capability,
          <br />
          <em>built with intent.</em>
        </h2>
        <p className="section-description">
          We work with your team to prioritize the problem, define a practical
          scope, and connect design and engineering through delivery.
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
    </section>
  )
}

export default ServicesSection
