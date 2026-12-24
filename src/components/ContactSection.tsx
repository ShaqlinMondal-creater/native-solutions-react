import { ArrowUpRight } from 'lucide-react'

function ContactSection() {
  return (
    <section
      aria-labelledby="contact-title"
      className="contact-section page-container"
      id="contact"
    >
      <div className="contact-panel" data-reveal>
        <div aria-hidden="true" className="contact-art">
          <span className="contact-ring contact-ring-one" />
          <span className="contact-ring contact-ring-two" />
          <span className="contact-glint" />
        </div>
        <div className="contact-content">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Native Solutions · Project enquiries
          </p>
          <h2 id="contact-title">
            Let’s Build
            <br />
            What’s <em>Next.</em>
          </h2>
          <p className="contact-description">
            Share the problem, who it affects, and what a better outcome would
            look like. We’ll use that context to plan a useful next conversation.
          </p>
          <a className="button button-primary contact-cta" href="/contact">
            Start a project
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
        <span aria-hidden="true" className="contact-coordinate">
          NS — NATIVE SOLUTIONS
        </span>
      </div>
    </section>
  )
}

export default ContactSection
