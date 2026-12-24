import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProjectArtwork from '../components/ProjectArtwork'
import { projects, type ProjectCategory } from '../data/projects'

const filters: Array<'All work' | ProjectCategory> = [
  'All work',
  'SaaS',
  'E-commerce',
  'Digital experience',
]

function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All work')
  const visibleProjects = projects.filter(
    (project) => activeFilter === 'All work' || project.category === activeFilter,
  )

  return (
    <div className="inner-page work-page">
      <PageHero
        className="work-page-hero"
        description="A selection of digital products and experiences. We share only confirmed project information; case studies will grow as more details are ready to publish."
        eyebrow="Our work / Selected projects"
        title={<>Thoughtful work.<br /><em>Engineered to last.</em></>}
      />

      <section aria-label="Project portfolio" className="page-container work-catalog">
        <div className="work-toolbar">
          <p className="page-index">{String(visibleProjects.length).padStart(2, '0')} PROJECTS</p>
          <div aria-label="Filter projects by category" className="project-filters" role="group">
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

        <div className="work-project-grid">
          {visibleProjects.map((project, index) => (
            <article className="work-project-card" data-reveal key={project.slug}>
              <a className="work-project-visual" href={`/work/${project.slug}`}>
                <ProjectArtwork preview={project.preview} title={project.title} />
                <span className="project-open"><ArrowUpRight aria-hidden="true" size={18} /></span>
              </a>
              <div className="work-project-info">
                <div>
                  <span className="project-category">{project.category} <i /> {String(index + 1).padStart(2, '0')}</span>
                  <h2><a href={`/work/${project.slug}`}>{project.title}</a></h2>
                  <p>{project.description}</p>
                  {project.technologies && project.technologies.length > 0 && (
                    <ul aria-label="Technologies" className="project-tag-list">
                      {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  )}
                  {project.statusNote && <span className="project-status-note">{project.statusNote}</span>}
                </div>
                <a className="project-text-link" href={`/work/${project.slug}`}>
                  View case study <ArrowRight aria-hidden="true" size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="page-container work-page-note">
        <p>Additional case studies will be added when project scope and supporting materials are ready to share.</p>
        <a href="/contact">Discuss a project <ArrowUpRight aria-hidden="true" size={15} /></a>
      </div>
    </div>
  )
}

export default WorkPage
