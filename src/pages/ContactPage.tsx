import { ArrowRight, Check } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProjectEnquiryForm from '../components/ProjectEnquiryForm'

function ContactPage() {
  return (
    <div className="inner-page contact-page">
      <PageHero
        className="contact-page-hero"
        description="A clear brief is a good place to begin. Share the challenge, the people it affects, and what you hope to make possible."
        eyebrow="Contact / Project enquiry"
        title={<>Let’s make<br /><em>something useful.</em></>}
      />

      <section className="page-container contact-page-layout">
        <div className="contact-form-panel">
          <div className="contact-form-heading" data-reveal>
            <span className="page-index">TELL US ABOUT YOUR PROJECT</span>
            <h2>Start with<br /><em>the essentials.</em></h2>
            <p>We use this context to understand your needs and shape a useful next conversation.</p>
          </div>
          <ProjectEnquiryForm />
        </div>

        <aside className="contact-aside" data-reveal>
          <span className="page-index">A THOUGHTFUL FIRST STEP</span>
          <h2>Good work starts<br /><em>with clarity.</em></h2>
          <p>
            Tell us what you are trying to solve. You do not need a complete
            specification—an outline of your goals and constraints is enough to begin.
          </p>
          <ul>
            <li><Check aria-hidden="true" size={15} /> The challenge and intended users</li>
            <li><Check aria-hidden="true" size={15} /> The services you are considering</li>
            <li><Check aria-hidden="true" size={15} /> Budget and timeline expectations</li>
          </ul>
          <div className="contact-next-step">
            <span>01</span>
            <p><strong>Share the outline</strong><br />Use the form to set down the essentials.</p>
            <ArrowRight aria-hidden="true" size={16} />
          </div>
        </aside>
      </section>
    </div>
  )
}

export default ContactPage
