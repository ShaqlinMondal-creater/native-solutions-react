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
            Let’s build
          </p>
          <h2 id="contact-title">
            Have a digital
            <br />
            project <em>in mind?</em>
          </h2>
          <p className="contact-description">
            A new website, an application, or a better way to run your business
            — start with what you need, and we can work out the right technical
            direction.
          </p>
          <a className="button button-primary contact-cta" href="/contact">
            Discuss your project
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
