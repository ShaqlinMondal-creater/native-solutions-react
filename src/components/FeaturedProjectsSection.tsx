import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getFeaturedProjects, getProjectTypeLabel } from '../data/projects'
import ProjectArtwork from './ProjectArtwork'
import TechnologyIcon from './TechnologyIcon'

function FeaturedProjectsSection() {
  const featuredProjects = getFeaturedProjects()
  const gridDensity = featuredProjects.length === 1
    ? 'is-single'
    : featuredProjects.length === 2
      ? 'is-sparse'
      : ''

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
              Real projects.
              <br />
              <em>Practical solutions.</em>
            </h2>
          </div>
          <p className="section-description">
            Explore independent products, professional development work and our
            own studio projects across commerce, SaaS, business systems and
            digital experiences.
          </p>
        </div>

        {featuredProjects.length > 0 ? (
          <div className={`featured-project-grid${gridDensity ? ` ${gridDensity}` : ''}`}>
            {featuredProjects.map((project) => (
              <article
                className="featured-project-card"
                data-reveal
                key={project.slug}
              >
                <a
                  aria-label={`View ${project.title} case study`}
                  className="featured-project-visual"
                  href={`/work/${project.slug}`}
                >
                  <ProjectArtwork project={project} />
                  <span className="project-open"><ArrowUpRight aria-hidden="true" size={18} /></span>
                </a>
                <div className="featured-project-copy">
                  <div>
                    <span className="project-category">{project.category}</span>
                    <h3><a href={`/work/${project.slug}`}>{project.title}</a></h3>
                    <p>{project.shortDescription}</p>
                    {project.technologies && project.technologies.length > 0 && (
                      <ul aria-label="Technologies" className="project-tag-list featured-project-tag-list">
                        {project.technologies.map((technology) => (
                          <li key={technology}><TechnologyIcon name={technology} /></li>
                        ))}
                      </ul>
                    )}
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
        ) : (
          <p className="featured-project-empty">No featured projects are available right now.</p>
        )}

        <a className="button button-secondary featured-projects-cta" href="/work">
          View all projects <ArrowRight aria-hidden="true" size={16} />
        </a>
      </div>
    </section>
  )
}

export default FeaturedProjectsSection
