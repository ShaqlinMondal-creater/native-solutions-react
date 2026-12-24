import { ArrowRight, Check } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProjectEnquiryForm, { type ProjectEnquiry } from '../components/ProjectEnquiryForm'

type ContactPageProps = {
  onSubmit?: (enquiry: ProjectEnquiry) => Promise<void>
}

function ContactPage({ onSubmit }: ContactPageProps) {
  return (
    <div className="inner-page contact-page">
      <PageHero
        className="contact-page-hero"
        description="Tell us what you want to build, what problem it should solve and who will use it. A short outline is enough to define the next step."
        eyebrow="Contact / Project enquiry"
        title={<>Let’s talk about<br /><em>your project.</em></>}
      />

      <section className="page-container contact-page-layout">
        <div className="contact-form-panel">
          <div className="contact-form-heading" data-reveal>
            <span className="page-index">Project brief</span>
            <h2>Tell us what<br /><em>you need.</em></h2>
            <p>
              {onSubmit
                ? 'Share a few essentials about your project so we can understand the scope and discuss the next steps.'
                : 'Project enquiries will open once our submission system is connected. You can review the information we will ask for below.'}
            </p>
          </div>
          <ProjectEnquiryForm onSubmit={onSubmit} />
        </div>

        <aside className="contact-aside" data-reveal>
          <span className="page-index">Before you begin</span>
          <h2>A few useful<br /><em>details.</em></h2>
          <p>
            You do not need a complete technical specification. An outline of
            the idea, the intended users and any constraints gives the project a
            useful starting point.
          </p>
          <ul>
            <li><Check aria-hidden="true" size={15} /> What you are trying to build or improve</li>
            <li><Check aria-hidden="true" size={15} /> Who will use the product</li>
            <li><Check aria-hidden="true" size={15} /> Your expected budget and timeline</li>
          </ul>
          <div className="contact-next-step">
            <span>01</span>
            <p><strong>Prepare your brief</strong><br />Note your goals, essential features and any existing website or system you need to connect.</p>
            <ArrowRight aria-hidden="true" size={16} />
          </div>
        </aside>
      </section>
    </div>
  )
}

export default ContactPage
