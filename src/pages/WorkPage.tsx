import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProjectArtwork from '../components/ProjectArtwork'
import TechnologyIcon from '../components/TechnologyIcon'
import {
  getProjectCategories,
  getProjectsByCategory,
  getProjectTypeLabel,
  type ProjectCategory,
} from '../data/projects'

function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | null>(null)
  const filters = getProjectCategories()
  const visibleProjects = getProjectsByCategory(activeFilter ?? undefined)
  const gridDensity = visibleProjects.length === 1
    ? 'is-single'
    : visibleProjects.length === 2
      ? 'is-sparse'
      : ''

  return (
    <div className="inner-page work-page">
      <PageHero
        className="work-page-hero"
        description="Explore independent projects, professional development work by Shaqlin Mondal and Native Solutions' own studio projects. Each entry identifies its original context and contribution."
        eyebrow="Our work / Portfolio"
        title={<>Digital products<br /><em>in practice.</em></>}
      />

      <section aria-label="Project portfolio" className="page-container work-catalog">
        <div className="work-toolbar">
          <p aria-live="polite" className="page-index">
            {String(visibleProjects.length).padStart(2, '0')} PROJECTS
          </p>
          <div aria-label="Filter projects by category" className="project-filters" role="group">
            <button
              aria-pressed={activeFilter === null}
              className={activeFilter === null ? 'is-active' : ''}
              onClick={() => setActiveFilter(null)}
              type="button"
            >
              All work
            </button>
            {filters.map((filter) => (
              <button
                aria-pressed={activeFilter === filter}
                className={activeFilter === filter ? 'is-active' : ''}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          <div className={`work-project-grid${gridDensity ? ` ${gridDensity}` : ''}`}>
            {visibleProjects.map((project, index) => (
              <article className="work-project-card" data-reveal key={project.slug}>
                <a
                  aria-label={`View ${project.title} case study`}
                  className="work-project-visual"
                  href={`/work/${project.slug}`}
                >
                  <ProjectArtwork project={project} />
                  <span className="project-open"><ArrowUpRight aria-hidden="true" size={18} /></span>
                </a>
                <div className="work-project-info">
                  <div>
                    <span className="project-category">{project.category} <i /> {String(index + 1).padStart(2, '0')}</span>
                    <h2><a href={`/work/${project.slug}`}>{project.title}</a></h2>
                    <p>{project.shortDescription}</p>
                    <span className="project-origin-label">
                      {getProjectTypeLabel(project.projectType)}
                    </span>
                    {project.technologies && project.technologies.length > 0 && (
                      <ul aria-label="Technologies" className="project-tag-list">
                        {project.technologies.map((technology) => (
                          <li key={technology}><TechnologyIcon name={technology} /></li>
                        ))}
                      </ul>
                    )}
                    {project.availability === 'private' && (
                      <span className="project-status-note">Private project · no public demo</span>
                    )}
                    {project.availability === 'offline' && (
                      <span className="project-status-note">Live link currently unavailable</span>
                    )}
                  </div>
                  <a className="project-text-link" href={`/work/${project.slug}`}>
                    View case study <ArrowRight aria-hidden="true" size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="work-empty-state">No projects are currently published.</p>
        )}
      </section>

      <div className="page-container work-page-note">
        <p>
          Portfolio entries show the scope and project materials available for
          public viewing. Private and archived work is identified accordingly.
        </p>
        <a className="button button-secondary" href="/contact">Discuss a project <ArrowUpRight aria-hidden="true" size={15} /></a>
      </div>
    </div>
  )
}

export default WorkPage
