import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import TechnologyIcon from '../components/TechnologyIcon'
import { methodology } from '../data/methodology'

const values = [
  {
    number: '01',
    title: 'Clarity first',
    description: 'Define requirements, priorities and technical choices in terms everyone can understand.',
  },
  {
    number: '02',
    title: 'Craft with purpose',
    description: 'Design and build each part of the product to make it easier to use, understand or maintain.',
  },
  {
    number: '03',
    title: 'Transparent collaboration',
    description: 'Keep decisions, scope and progress visible so the project stays aligned with its goals.',
  },
]

function AboutPage() {
  return (
    <div className="inner-page about-page">
      <PageHero
        className="about-page-hero"
        description="Native Solutions is an independent digital engineering studio focused on websites, custom software and the business systems that connect them."
        eyebrow="About Native Solutions"
        title={<>Design with purpose.<br /><em>Engineering with clarity.</em></>}
      />

      <section className="page-container about-introduction" data-reveal>
        <span className="page-index">WHO WE ARE</span>
        <div>
          <h2>A practical approach<br />to digital <em>products.</em></h2>
          <p>
            Native Solutions brings together interface design, full-stack
            development and practical product thinking. Led by developer Shaqlin
            Mondal, our approach draws on independent products and professional
            work across e-commerce, SaaS, institutional portals, custom
            administration systems and business websites. We focus on building
            software that makes sense for the people who use and maintain it.
          </p>
        </div>
      </section>

      <section aria-label="Mission and vision" className="about-mission-section">
        <div className="page-container about-mission-grid">
          <article data-reveal>
            <span className="page-index">OUR MISSION</span>
            <h2>Make technology useful.</h2>
            <p>Help businesses translate their needs into clear digital experiences and maintainable software, with the right scope for the work.</p>
          </article>
          <article data-reveal>
            <span className="page-index">OUR VISION</span>
            <h2>Build for what comes next.</h2>
            <p>Create a digital practice where thoughtful design and sound engineering make it easier for businesses to improve, adapt and grow.</p>
          </article>
        </div>
      </section>

      <section className="page-container about-philosophy">
        <div data-reveal>
          <p className="eyebrow"><span className="eyebrow-rule" />Our philosophy</p>
          <h2 className="section-title">Understand the need<br /><em>before building the solution.</em></h2>
        </div>
        <div className="about-philosophy-copy" data-reveal>
          <p>
            Good design starts with understanding what the user needs to
            accomplish. Good engineering starts with defining how the system
            will support it. We bring those decisions together before
            implementation.
          </p>
          <p>
            We favour clear information, responsive interfaces, reusable code
            and sensible performance. The amount of motion and complexity
            should serve the product rather than compete with it.
          </p>
        </div>
      </section>

      <section aria-labelledby="about-values-title" className="about-values-section">
        <div className="page-container">
          <div data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />What guides our work</p>
            <h2 className="section-title" id="about-values-title">What guides<br /><em>our work.</em></h2>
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
          <p className="eyebrow"><span className="eyebrow-rule" />Our process</p>
          <h2 className="section-title">From idea<br /><em>to delivery.</em></h2>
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
            <h2 className="section-title" id="why-native-title">Design and development,<br /><em>connected.</em></h2>
          </div>
          <div className="about-choice-grid">
            <article data-reveal>
              <span>01 / FULL-STACK THINKING</span>
              <h3>Full-stack thinking</h3>
              <p>Connect the customer experience to application logic, data and integrations rather than treating them as separate problems.</p>
            </article>
            <article data-reveal>
              <span>02 / TECHNICAL DECISIONS</span>
              <h3>Practical technical decisions</h3>
              <p>Choose technology, architecture and interface patterns according to the product’s actual requirements.</p>
            </article>
            <article data-reveal>
              <span>03 / DELIVERY</span>
              <h3>A clear delivery process</h3>
              <p>Agree on scope, review progress and document the decisions needed to maintain the work.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="page-container about-expertise" data-reveal>
        <div>
          <p className="eyebrow"><span className="eyebrow-rule" />Our expertise</p>
          <h2 className="section-title">Frontend, backend<br /><em>and beyond.</em></h2>
        </div>
        <div className="about-expertise-copy">
          <p>Our technical focus includes Laravel REST APIs, React interfaces, relational databases, responsive websites and integrations. The portfolio includes examples of commerce, SaaS and business systems using these technologies.</p>
          <ul aria-label="Technical expertise" className="technology-tags technology-icon-grid">
            {['Laravel', 'React', 'PHP', 'TypeScript', 'MySQL', 'REST API'].map((technology) => (
              <li key={technology}><TechnologyIcon name={technology} /></li>
            ))}
            <li><TechnologyIcon name="Responsive design" /></li>
          </ul>
        </div>
      </section>

      <section className="page-container page-cta-section about-cta" data-reveal>
        <div>
          <p className="eyebrow"><span className="eyebrow-rule" />Work with Native Solutions</p>
          <h2>Ready to discuss<br /><em>your idea?</em></h2>
        </div>
        <a className="button button-primary" href="/contact">Start a project <ArrowRight aria-hidden="true" size={17} /></a>
      </section>
    </div>
  )
}

export default AboutPage
