import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProjectArtwork from '../components/ProjectArtwork'
import { getRelatedProjects, projects, type Project } from '../data/projects'

function CaseStudyPage({ project }: { project: Project }) {
  const relatedProjects = getRelatedProjects(project)
  const projectIndex = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(projectIndex + 1) % projects.length]

  return (
    <div className="inner-page case-study-page">
      <PageHero
        className="case-study-hero"
        description={project.description}
        eyebrow={`Our work / ${project.category}`}
        title={project.title}
      />

      <div className="page-container case-study-content">
        <a className="back-link" href="/work"><ArrowLeft aria-hidden="true" size={15} /> All projects</a>
        <div className="case-study-media" data-reveal>
          <ProjectArtwork preview={project.preview} title={project.title} />
        </div>

        {project.overview ? (
          <section className="case-study-overview" data-reveal>
            <span className="page-index">PROJECT OVERVIEW</span>
            <div>
              <h2>Designed around<br /><em>the work that matters.</em></h2>
              <p>{project.overview}</p>
            </div>
          </section>
        ) : (
          <section className="case-study-pending" data-reveal>
            <span className="page-index">CASE STUDY INFORMATION</span>
            <p>
              Further project scope, implementation details, and supporting
              materials are not available for publication yet. This page
              intentionally shows only confirmed project information.
            </p>
          </section>
        )}

        {(project.problem || project.objectives) && (
          <section className="case-study-section case-study-two-col">
            {project.problem && (
              <div data-reveal>
                <p className="eyebrow"><span className="eyebrow-rule" />The challenge</p>
                <h2>What needed<br /><em>to be solved.</em></h2>
                <p>{project.problem}</p>
              </div>
            )}
            {project.objectives && (
              <div data-reveal>
                <p className="eyebrow"><span className="eyebrow-rule" />Objectives</p>
                <ul className="case-study-list">
                  {project.objectives.map((objective) => <li key={objective}>{objective}</li>)}
                </ul>
              </div>
            )}
          </section>
        )}

        {project.solution && (
          <section className="case-study-section case-study-solution" data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />The approach</p>
            <h2>A considered<br /><em>way forward.</em></h2>
            <p>{project.solution}</p>
          </section>
        )}

        {project.features && project.features.length > 0 && (
          <section className="case-study-section case-study-features">
            <p className="eyebrow" data-reveal><span className="eyebrow-rule" />Key features</p>
            <ul className="case-feature-grid">
              {project.features.map((feature, index) => (
                <li data-reveal key={feature}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{feature}</h3>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.approach && (
          <section className="case-study-approach" data-reveal>
            <div>
              <p className="eyebrow"><span className="eyebrow-rule" />Design & development</p>
              <h2>Built with<br /><em>intention.</em></h2>
            </div>
            <p>{project.approach}</p>
          </section>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <section className="case-study-tech" data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />Technology</p>
            <div className="technology-tags">
              {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </section>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <section aria-label="Project screenshots" className="case-study-gallery">
            {project.gallery.map((image) => (
              <figure data-reveal key={image.src}>
                <img alt={image.alt} loading="lazy" src={image.src} />
                <figcaption>{image.alt}</figcaption>
              </figure>
            ))}
          </section>
        )}

        {project.video && (
          <section aria-label="Project demonstration" className="case-study-video" data-reveal>
            {project.video.kind === 'file' ? (
              <video controls poster={project.video.poster} preload="none">
                <source src={project.video.src} />
                Your browser does not support embedded video.
              </video>
            ) : (
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                src={project.video.src}
                title={project.video.title}
              />
            )}
          </section>
        )}

        {project.outcomes && project.outcomes.length > 0 && (
          <section className="case-study-section case-study-outcomes" data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />Outcomes</p>
            <ul className="case-study-list">
              {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ul>
          </section>
        )}

        {(project.liveUrl || project.repositoryUrl) && (
          <div className="case-study-links">
            {project.liveUrl && <a href={project.liveUrl} rel="noreferrer" target="_blank">Visit live project <ExternalLink aria-hidden="true" size={15} /></a>}
            {project.repositoryUrl && <a href={project.repositoryUrl} rel="noreferrer" target="_blank">View repository <ExternalLink aria-hidden="true" size={15} /></a>}
          </div>
        )}

        <section aria-labelledby="related-projects-title" className="related-projects">
          <div className="related-projects-heading">
            <p className="eyebrow"><span className="eyebrow-rule" />Continue exploring</p>
            <h2 id="related-projects-title">Related work</h2>
          </div>
          <div className="related-project-grid">
            {relatedProjects.map((related) => (
              <a className="related-project-card" href={`/work/${related.slug}`} key={related.slug}>
                <ProjectArtwork preview={related.preview} title={related.title} />
                <span>{related.category}</span>
                <strong>{related.title}</strong>
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            ))}
          </div>
          <a className="next-project-link" href={`/work/${nextProject.slug}`}>
            Next project <span>{nextProject.title}</span><ArrowRight aria-hidden="true" size={16} />
          </a>
        </section>

        <section className="page-cta-section case-study-cta" data-reveal>
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" />Your next project</p>
            <h2>Let’s build<br /><em>what’s next.</em></h2>
          </div>
          <a className="button button-primary" href="/contact">Start a project <ArrowRight aria-hidden="true" size={17} /></a>
        </section>
      </div>
    </div>
  )
}

export default CaseStudyPage
