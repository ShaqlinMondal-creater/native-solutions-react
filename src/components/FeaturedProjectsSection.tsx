import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getFeaturedProjects, getProjectTypeLabel } from '../data/projects'
import ProjectArtwork from './ProjectArtwork'

function FeaturedProjectsSection() {
  const featuredProjects = getFeaturedProjects()

  return (
    <section aria-labelledby="featured-projects-title" className="featured-projects-section">
      <div className="page-container">
        <div className="featured-projects-heading" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              Selected work
            </p>
            <h2 className="section-title" id="featured-projects-title">
              Built for the
              <br />
              <em>real world.</em>
            </h2>
          </div>
          <p className="section-description">
            Independent projects and professional portfolio work, presented
            separately from Native Solutions client engagements.
          </p>
        </div>

        <div className="featured-project-grid">
          {featuredProjects.map((project, index) => (
            <article
              className={`featured-project-card featured-project-card-${index + 1}`}
              data-reveal
              key={project.slug}
            >
              <a
                aria-label={`View ${project.title} case study`}
                className="featured-project-visual"
                href={`/work/${project.slug}`}
              >
                <ProjectArtwork
                  project={project}
                  sizes="(min-width: 760px) 90vw, 100vw"
                />
                <span className="project-open"><ArrowUpRight aria-hidden="true" size={18} /></span>
              </a>
              <div className="featured-project-copy">
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3><a href={`/work/${project.slug}`}>{project.title}</a></h3>
                  <p>{project.shortDescription}</p>
                  <span className="project-origin-label">
                    {getProjectTypeLabel(project.projectType)}
                  </span>
                </div>
                <a className="project-text-link" href={`/work/${project.slug}`}>
                  View case study <ArrowRight aria-hidden="true" size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <a className="button button-secondary featured-projects-cta" href="/work">
          View all projects <ArrowRight aria-hidden="true" size={16} />
        </a>
      </div>
    </section>
  )
}

export default FeaturedProjectsSection
