import { ArrowUpRight } from 'lucide-react'
import { methodology as stages } from '../data/methodology'

function ProcessSection() {
  return (
    <section
      aria-labelledby="process-title"
      className="process-section"
      id="process"
    >
      <div className="page-container">
        <div className="process-heading" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              The way we work
            </p>
            <h2 className="section-title" id="process-title">
              Clarity at every
              <br />
              <em>stage of the journey.</em>
            </h2>
          </div>
          <p className="section-description">
            A collaborative process keeps the right people involved and the
            important decisions visible.
          </p>
        </div>

        <div className="process-timeline">
          <div aria-hidden="true" className="process-rail">
            <span className="process-progress" />
          </div>
          <ol className="process-list">
            {stages.map(({ number, title, description }) => (
              <li className="process-step" data-reveal key={number}>
                <span aria-hidden="true" className="process-marker" />
                <span className="process-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <ArrowUpRight
                  aria-hidden="true"
                  className="process-arrow"
                  size={17}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
