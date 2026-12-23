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

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Custom Software Development',
    description:
      'Purpose-built software shaped around the way your business needs to work.',
  },
  {
    number: '02',
    icon: Layers3,
    title: 'Web Application Development',
    description:
      'Fast, reliable web applications designed for real people and real use.',
  },
  {
    number: '03',
    icon: ShoppingBag,
    title: 'E-commerce Solutions',
    description:
      'Flexible digital storefronts that make it easier to manage and grow.',
  },
  {
    number: '04',
    icon: Blocks,
    title: 'SaaS Development',
    description:
      'From early product thinking to robust software-as-a-service platforms.',
  },
  {
    number: '05',
    icon: Database,
    title: 'Business Management Systems',
    description:
      'Connected tools that bring essential workflows into clearer view.',
  },
  {
    number: '06',
    icon: Braces,
    title: 'API & Backend Development',
    description:
      'Secure foundations and dependable integrations for digital products.',
  },
  {
    number: '07',
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Clear, considered interfaces that turn complex tasks into simple flows.',
  },
  {
    number: '08',
    icon: Cpu,
    title: 'Automation & Integration',
    description:
      'Reduce repetitive work by connecting the systems you already rely on.',
  },
]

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
          From a single workflow to an entire platform, we bring strategy,
          design, and engineering together to solve meaningful problems.
        </p>
      </div>

      <div className="service-grid">
        {services.map(({ number, icon: Icon, title, description }) => (
          <article className="service-card" data-reveal key={number}>
            <div className="service-card-meta">
              <span>{number}</span>
              <Icon aria-hidden="true" className="service-icon" size={22} strokeWidth={1.5} />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <ArrowUpRight
              aria-hidden="true"
              className="service-arrow"
              size={17}
            />
          </article>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
