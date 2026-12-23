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
            Native Solutions · Launching soon
          </p>
          <h2 id="contact-title">
            Let’s Build
            <br />
            What’s <em>Next.</em>
          </h2>
          <p className="contact-description">
            Have a challenge worth solving? Our project inquiry channel is
            coming soon. We’re preparing a thoughtful way to start the
            conversation.
          </p>
          <span
            aria-disabled="true"
            className="button button-primary contact-cta"
            role="status"
          >
            Project inquiries opening soon
            <ArrowUpRight aria-hidden="true" size={17} />
          </span>
        </div>
        <span aria-hidden="true" className="contact-coordinate">
          NS — NATIVE SOLUTIONS
        </span>
      </div>
    </section>
  )
}

export default ContactSection
