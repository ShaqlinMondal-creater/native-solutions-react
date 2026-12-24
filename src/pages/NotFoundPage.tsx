import { ArrowLeft } from 'lucide-react'

function NotFoundPage() {
  return (
    <div className="inner-page not-found-page">
      <section className="page-container not-found-content">
        <p className="eyebrow"><span className="eyebrow-rule" />404 / Page not found</p>
        <h1 tabIndex={-1}>This page<br /><em>isn’t here.</em></h1>
        <p>The address may have changed, or the project or page may no longer be available.</p>
        <a className="button button-primary" href="/"><ArrowLeft aria-hidden="true" size={16} /> Return home</a>
        <a className="not-found-work-link" href="/work">Explore our work</a>
      </section>
    </div>
  )
}

export default NotFoundPage
