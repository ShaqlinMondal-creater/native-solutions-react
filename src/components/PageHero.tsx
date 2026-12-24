import type { ReactNode } from 'react'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  description: string
  className?: string
}

function PageHero({ eyebrow, title, description, className = '' }: PageHeroProps) {
  return (
    <header className={`page-hero page-container ${className}`}>
      <p className="eyebrow">
        <span className="eyebrow-rule" />
        {eyebrow}
      </p>
      <h1 tabIndex={-1}>{title}</h1>
      <p className="page-hero-description">{description}</p>
    </header>
  )
}

export default PageHero
