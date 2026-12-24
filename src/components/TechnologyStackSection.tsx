import TechnologyIcon from './TechnologyIcon'
import { homepageTechnologies } from '../data/technologies'

function TechnologyStackSection() {
  return (
    <section aria-labelledby="technology-stack-title" className="home-technology-stack">
      <div className="page-container">
        <div className="home-technology-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              Technology stack
            </p>
            <h2 className="section-title" id="technology-stack-title">
              The right tools
              <br />
              <em>for every layer.</em>
            </h2>
          </div>
          <p className="section-description">
            We work across modern frontend development, Laravel backend
            engineering, relational databases and API integrations. The stack
            is selected to suit the product, its users and its long-term
            maintenance.
          </p>
        </div>

        <ul aria-label="Technologies used across our portfolio" className="home-technology-grid">
          {homepageTechnologies.map((technology) => (
            <li key={technology.name}>
              <TechnologyIcon name={technology.name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default TechnologyStackSection
