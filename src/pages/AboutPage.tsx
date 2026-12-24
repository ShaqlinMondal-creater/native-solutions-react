import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import { methodology } from '../data/methodology'

const values = [
  {
    number: '01',
    title: 'Clarity over complexity',
    description: 'We make the problem, decisions, and trade-offs understandable before they become expensive.',
  },
  {
    number: '02',
    title: 'Craft with purpose',
    description: 'Every interface and technical choice should make the product more useful, dependable, or easier to evolve.',
  },
  {
    number: '03',
    title: 'Progress through partnership',
    description: 'The best work comes from shared context, honest feedback, and visible progress.',
  },
]

function AboutPage() {
  return (
    <div className="inner-page about-page">
      <PageHero
        className="about-page-hero"
        description="Native Solutions is a digital engineering agency focused on building clear, capable software for modern businesses."
        eyebrow="About Native Solutions"
        title={<>Engineering with<br /><em>intent and care.</em></>}
      />

      <section className="page-container about-introduction" data-reveal>
        <span className="page-index">WHO WE ARE</span>
        <div>
          <h2>Technology should<br />move people <em>forward.</em></h2>
          <p>
            We bring product thinking, interface design, and software
            engineering together to solve practical business problems. Our work
            spans digital experiences, web applications, SaaS products, and the
            systems that connect them.
          </p>
        </div>
      </section>

      <section aria-label="Mission and vision" className="about-mission-section">
        <div className="page-container about-mission-grid">
          <article data-reveal>
            <span className="page-index">OUR MISSION</span>
            <h2>Make useful software<br /><em>thoughtfully.</em></h2>
            <p>Help businesses turn real needs into reliable, human-centered digital products.</p>
          </article>
          <article data-reveal>
            <span className="page-index">OUR VISION</span>
            <h2>Progress through<br /><em>better engineering.</em></h2>
            <p>Contribute to a digital landscape where technology is clear, capable, and built to serve the people who depend on it.</p>
          </article>
        </div>
      </section>

      <section className="page-container about-philosophy">
        <div data-reveal>
          <p className="eyebrow"><span className="eyebrow-rule" />Engineering & design philosophy</p>
          <h2 className="section-title">Start with the need.<br /><em>Then shape the system.</em></h2>
        </div>
        <div className="about-philosophy-copy" data-reveal>
          <p>
            We bring design and engineering into the same conversation early.
            That means understanding users and constraints, mapping the
            essential workflow, and making technical decisions that support the
            product beyond its first release.
          </p>
          <p>
            We value accessible interfaces, maintainable code, sensible
            performance, and collaboration that keeps the work grounded in
            business reality.
          </p>
        </div>
      </section>

      <section aria-labelledby="about-values-title" className="about-values-section">
        <div className="page-container">
          <div data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />What guides the work</p>
            <h2 className="section-title" id="about-values-title">Principles, not<br /><em>promises.</em></h2>
          </div>
          <div className="about-values-grid">
            {values.map((value) => (
              <article data-reveal key={value.number}>
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-container about-methodology">
        <div data-reveal>
          <p className="eyebrow"><span className="eyebrow-rule" />Working methodology</p>
          <h2 className="section-title">A clear route<br /><em>from idea to release.</em></h2>
        </div>
        <ol className="about-method-list">
          {methodology.map((stage) => (
            <li data-reveal key={stage.number}>
              <span>{stage.number}</span>
              <div><h3>{stage.title}</h3><p>{stage.description}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="why-native-title" className="about-choice-section">
        <div className="page-container">
          <div data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />Why Native Solutions</p>
            <h2 className="section-title" id="why-native-title">One connected<br /><em>digital practice.</em></h2>
          </div>
          <div className="about-choice-grid">
            <article data-reveal>
              <span>01 / ALIGNMENT</span>
              <h3>Product and engineering, together.</h3>
              <p>Keep user needs, business goals, and implementation decisions in the same conversation.</p>
            </article>
            <article data-reveal>
              <span>02 / CRAFT</span>
              <h3>Built for real use.</h3>
              <p>Favor accessible experiences, maintainable foundations, and performance-conscious choices.</p>
            </article>
            <article data-reveal>
              <span>03 / DELIVERY</span>
              <h3>Clear progress throughout.</h3>
              <p>Make scope, trade-offs, reviews, and handoffs visible as the work moves forward.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="page-container about-expertise" data-reveal>
        <div>
          <p className="eyebrow"><span className="eyebrow-rule" />Technical expertise</p>
          <h2 className="section-title">A connected<br /><em>digital practice.</em></h2>
        </div>
        <div className="about-expertise-copy">
          <p>Our practice covers the full product surface—from the first interaction to the services and integrations behind it.</p>
          <ul className="technology-tags">
            <li>Product discovery</li><li>UX & UI</li><li>Web engineering</li>
            <li>SaaS platforms</li><li>REST API integration</li><li>Responsive systems</li>
          </ul>
        </div>
      </section>

      <section className="page-container page-cta-section about-cta" data-reveal>
        <div>
          <p className="eyebrow"><span className="eyebrow-rule" />Work with Native Solutions</p>
          <h2>Have something<br /><em>worth building?</em></h2>
        </div>
        <a className="button button-primary" href="/contact">Start a conversation <ArrowRight aria-hidden="true" size={17} /></a>
      </section>
    </div>
  )
}

export default AboutPage
