import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, LoaderCircle } from 'lucide-react'
import { services } from '../data/services'

export type ProjectEnquiry = {
  fullName: string
  email: string
  company: string
  phone: string
  services: string[]
  budget: string
  timeline: string
  description: string
}

type ProjectEnquiryFormProps = {
  onSubmit?: (enquiry: ProjectEnquiry) => Promise<void>
}

type SubmissionState = 'idle' | 'submitting' | 'success' | 'error'

function ProjectEnquiryForm({ onSubmit }: ProjectEnquiryFormProps) {
  const serviceChoiceRef = useRef<HTMLInputElement>(null)
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    serviceChoiceRef.current?.setCustomValidity(
      selectedServices.length > 0 ? '' : 'Select at least one service.',
    )
  }, [selectedServices])

  const handleServiceChange = (service: string, checked: boolean) => {
    setSelectedServices((current) =>
      checked ? [...current, service] : current.filter((item) => item !== service),
    )
    setSubmissionState('idle')
    setStatusMessage('')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    if (!onSubmit) {
      setSubmissionState('error')
      setStatusMessage('No request was sent. Project enquiry submission is not connected yet.')
      return
    }

    const enquiry: ProjectEnquiry = {
      fullName: String(formData.get('fullName') ?? ''),
      email: String(formData.get('email') ?? ''),
      company: String(formData.get('company') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      services: selectedServices,
      budget: String(formData.get('budget') ?? ''),
      timeline: String(formData.get('timeline') ?? ''),
      description: String(formData.get('description') ?? ''),
    }

    setSubmissionState('submitting')
    setStatusMessage('Sending your project enquiry.')
    try {
      await onSubmit(enquiry)
      setSubmissionState('success')
      setStatusMessage('Your project enquiry has been sent.')
      form.reset()
      setSelectedServices([])
    } catch (error) {
      console.error('Project enquiry submission failed.', error)
      setSubmissionState('error')
      setStatusMessage('We could not send your enquiry. Please try again later.')
    }
  }

  return (
    <form className="project-enquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">
          <span>Full name <b aria-hidden="true">*</b></span>
          <input autoComplete="name" name="fullName" placeholder="Your name" required />
        </label>
        <label className="form-field">
          <span>Email address <b aria-hidden="true">*</b></span>
          <input autoComplete="email" name="email" placeholder="you@company.com" required type="email" />
        </label>
        <label className="form-field">
          <span>Company name <b aria-hidden="true">*</b></span>
          <input autoComplete="organization" name="company" placeholder="Company name" required />
        </label>
        <label className="form-field">
          <span>Phone number <small>Optional</small></span>
          <input autoComplete="tel" name="phone" placeholder="Country code + number" type="tel" />
        </label>
      </div>

      <fieldset className="form-service-options">
        <legend>Services required <b aria-hidden="true">*</b></legend>
        <p>Select all that apply.</p>
        <div className="form-checkbox-grid">
          {services.map((service, index) => (
            <label key={service.slug}>
              <input
                checked={selectedServices.includes(service.title)}
                name="services"
                onChange={(event) => handleServiceChange(service.title, event.target.checked)}
                ref={index === 0 ? serviceChoiceRef : undefined}
                type="checkbox"
                value={service.title}
              />
              <span>{service.title}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-grid">
        <label className="form-field">
          <span>Estimated project budget <b aria-hidden="true">*</b></span>
          <select defaultValue="" name="budget" required>
            <option disabled value="">Choose a range (USD)</option>
            <option>Under $5,000</option>
            <option>$5,000 – $15,000</option>
            <option>$15,000 – $50,000</option>
            <option>Over $50,000</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="form-field">
          <span>Expected timeline <b aria-hidden="true">*</b></span>
          <select defaultValue="" name="timeline" required>
            <option disabled value="">Choose a timeline</option>
            <option>As soon as practical</option>
            <option>Within 1–3 months</option>
            <option>Within 3–6 months</option>
            <option>More than 6 months</option>
            <option>Still being defined</option>
          </select>
        </label>
      </div>

      <label className="form-field form-description-field">
        <span>Tell us about your project <b aria-hidden="true">*</b></span>
        <textarea
          maxLength={5000}
          minLength={20}
          name="description"
          placeholder="What are you looking to build, and what should it help you achieve?"
          required
          rows={6}
        />
      </label>

      <div aria-live="polite" className={`form-status form-status-${submissionState}`} role={submissionState === 'error' ? 'alert' : 'status'}>
        {statusMessage}
      </div>
      <div className="form-submit-row">
        <button className="button button-primary" disabled={submissionState === 'submitting'} type="submit">
          {submissionState === 'submitting' ? (
            <>Sending <LoaderCircle aria-hidden="true" className="form-spinner" size={16} /></>
          ) : (
            <>Send project enquiry <ArrowRight aria-hidden="true" size={16} /></>
          )}
        </button>
        <span>Fields marked <b aria-hidden="true">*</b> are required.</span>
      </div>
      <p className="form-connection-note">
        The enquiry form is prepared for API integration. Submissions are not sent until that connection is configured.
      </p>
    </form>
  )
}

export default ProjectEnquiryForm
