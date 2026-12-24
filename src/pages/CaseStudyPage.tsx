import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProjectArtwork from '../components/ProjectArtwork'
import TechnologyIcon from '../components/TechnologyIcon'
import {
  getNextProject,
  getProjectTypeLabel,
  getRelatedProjects,
  type Project,
} from '../data/projects'

function getVideoEmbedUrl(source: string) {
  try {
    const url = new URL(source)
    const host = url.hostname.toLowerCase()
    let videoId: string | undefined

    if (host === 'youtu.be') {
      videoId = url.pathname.split('/').filter(Boolean)[0]
    } else if (host.includes('youtube.com') || host.includes('youtube-nocookie.com')) {
      videoId = url.searchParams.get('v') ?? url.pathname.split('/').filter(Boolean).pop()
    } else if (host === 'vimeo.com' || host.endsWith('.vimeo.com')) {
      videoId = url.pathname.split('/').filter(Boolean).pop()
    }

    if (videoId && (host.includes('youtube') || host === 'youtu.be')) {
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`
    }
    if (videoId && (host === 'vimeo.com' || host.endsWith('.vimeo.com'))) {
      return `https://player.vimeo.com/video/${encodeURIComponent(videoId)}`
    }
  } catch {
    return null
  }
  return null
}

function ProjectVideo({ project }: { project: Project }) {
  if (!project.videoUrl) return null
  const embedUrl = getVideoEmbedUrl(project.videoUrl)
  const title = `${project.title} project demonstration`

  return (
    <section aria-label="Project demonstration" className="case-study-video" data-reveal>
      <p className="eyebrow case-study-video-label"><span className="eyebrow-rule" />Project demonstration</p>
      <div className="case-study-video-frame">
      {embedUrl ? (
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          src={embedUrl}
          title={title}
        />
      ) : (
        <video controls preload="none" poster={project.videoPoster}>
          <source src={project.videoUrl} />
          Your browser does not support embedded video.
        </video>
      )}
      </div>
    </section>
  )
}

function CaseStudyPage({ project }: { project: Project }) {
  const relatedProjects = getRelatedProjects(project)
  const nextProject = getNextProject(project)
  const overview =
    project.overview ?? project.detailedDescription ?? project.shortDescription
  const objectives = project.businessObjectives ?? []
  const featureFocus = project.keyFeatures ?? []
  const experience = project.uxDesignApproach
  const approach = project.developmentApproach
  const hasSupplementalScreenshots = Boolean(
    project.gallery?.length ||
    (project.desktopScreenshot &&
      project.desktopScreenshot !== project.coverImage &&
      project.desktopScreenshot !== project.thumbnail) ||
    project.mobileScreenshot,
  )
  const liveProjectAvailable =
    project.liveUrl && project.availability !== 'offline' && project.availability !== 'private'
  const accessLabel = project.availability === 'private'
    ? 'Private · no public demo'
    : project.availability === 'offline'
      ? 'Archived · live site unavailable'
      : undefined

  return (
    <div className="inner-page case-study-page">
      <PageHero
        className="case-study-hero"
        description={project.shortDescription}
        eyebrow={`Our work / ${project.category}`}
        title={project.title}
      />

      <div className="page-container case-study-content">
        <a className="back-link" href="/work">
          <ArrowLeft aria-hidden="true" size={15} /> All projects
        </a>

        <div className="case-study-cover" data-reveal>
          <ProjectArtwork
            imageType="cover"
            loading="eager"
            project={project}
            sizes="(min-width: 1280px) 1180px, 92vw"
          />
        </div>

        <section aria-labelledby="case-study-overview-title" className="case-study-overview" data-reveal>
          <div className="case-study-overview-copy">
            <p className="eyebrow"><span className="eyebrow-rule" />Project overview</p>
            <h2 id="case-study-overview-title">About <em>{project.title}</em></h2>
            <p>{overview}</p>
            <p className="case-study-attribution">{project.attribution}</p>
          </div>
          <aside aria-label="Project summary" className="case-study-facts">
            <div>
              <span>Project type</span>
              <strong>{getProjectTypeLabel(project.projectType)}</strong>
            </div>
            <div>
              <span>Category</span>
              <strong>{project.category}</strong>
            </div>
            {accessLabel && (
              <div>
                <span>Access</span>
                <strong>{accessLabel}</strong>
              </div>
            )}
            {liveProjectAvailable && (
              <div>
                <span>Live site</span>
                <strong>Available</strong>
              </div>
            )}
          </aside>
        </section>

        {(objectives.length > 0 || project.challenges || project.solutions) && (
          <section aria-label="Project narrative" className="case-study-narrative">
            {project.challenges && (
              <article data-reveal>
                <p className="eyebrow"><span className="eyebrow-rule" />Design consideration</p>
                <h2>The problem space.</h2>
                <p>{project.challenges}</p>
              </article>
            )}
            {project.solutions && (
              <article data-reveal>
                <p className="eyebrow"><span className="eyebrow-rule" />Project scope</p>
                <h2>What the project covers.</h2>
                <p>{project.solutions}</p>
              </article>
            )}
            {objectives.length > 0 && (
              <article className="case-study-objectives" data-reveal>
                <p className="eyebrow"><span className="eyebrow-rule" />Product goals</p>
                <h2>Product goals.</h2>
                <ul className="case-study-list">
                  {objectives.map((objective) => <li key={objective}>{objective}</li>)}
                </ul>
              </article>
            )}
          </section>
        )}

        {featureFocus.length > 0 && (
          <section aria-labelledby="case-study-features-title" className="case-study-features">
            <div className="case-study-section-heading" data-reveal>
              <p className="eyebrow"><span className="eyebrow-rule" />Core functionality</p>
              <h2 id="case-study-features-title">What’s included.</h2>
            </div>
            <ul className={`case-feature-grid${featureFocus.length <= 2 ? ' is-compact' : ''}`}>
              {featureFocus.map((feature) => (
                <li data-reveal key={feature}>
                  <h3>{feature}</h3>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(experience || approach) && (
          <section
            aria-label="User experience and development approach"
            className={`case-study-approach${experience && approach ? '' : ' is-single'}`}
            data-reveal
          >
            {experience && (
              <div className="case-study-approach-panel">
                <p className="eyebrow"><span className="eyebrow-rule" />User experience</p>
                <h2>How the work is organized.</h2>
                <p>{experience}</p>
              </div>
            )}
            {approach && (
              <div className="case-study-approach-panel">
                <p className="eyebrow"><span className="eyebrow-rule" />Development approach</p>
                <h2>Technical foundations.</h2>
                <p>{approach}</p>
              </div>
            )}
          </section>
        )}

        {hasSupplementalScreenshots && (
          <section aria-labelledby="case-study-gallery-title" className="case-study-gallery">
            <div className="case-study-section-heading" data-reveal>
              <p className="eyebrow"><span className="eyebrow-rule" />Project screens</p>
              <h2 id="case-study-gallery-title">Inside the project.</h2>
            </div>
            <div className="case-study-gallery-grid">
              {project.desktopScreenshot &&
                project.desktopScreenshot !== project.coverImage &&
                project.desktopScreenshot !== project.thumbnail && (
                  <figure data-reveal>
                    <img
                      alt={`${project.title} desktop screenshot`}
                      loading="lazy"
                      src={project.desktopScreenshot}
                    />
                    <figcaption>Desktop experience</figcaption>
                  </figure>
                )}
              {project.mobileScreenshot && (
                <figure className="case-study-mobile-screen" data-reveal>
                  <div className="case-study-phone-frame">
                    <img
                      alt={`${project.title} mobile screenshot`}
                      loading="lazy"
                      src={project.mobileScreenshot}
                    />
                  </div>
                  <figcaption>Mobile experience</figcaption>
                </figure>
              )}
              {project.gallery?.map((image) => (
                <figure data-reveal key={image.src}>
                  <img alt={image.alt} loading="lazy" src={image.src} />
                  <figcaption>{image.alt}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <section aria-label="Technology stack" className="case-study-tech" data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />Technology stack</p>
            <ul className="technology-tags technology-icon-grid">
              {project.technologies.map((technology) => (
                <li key={technology}><TechnologyIcon name={technology} /></li>
              ))}
            </ul>
          </section>
        )}

        {project.outcomes && project.outcomes.length > 0 && (
          <section aria-labelledby="case-study-outcomes-title" className="case-study-outcomes" data-reveal>
            <p className="eyebrow"><span className="eyebrow-rule" />Project outcomes</p>
            <div>
              <h2 id="case-study-outcomes-title">Documented results.</h2>
              <ul className="case-study-list">
                {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
            </div>
          </section>
        )}

        <ProjectVideo project={project} />

        {(liveProjectAvailable || project.githubUrl) && (
          <div aria-label="Project links" className="case-study-links">
            {liveProjectAvailable && (
              <a href={project.liveUrl} rel="noreferrer" target="_blank">
                Visit live project <ExternalLink aria-hidden="true" size={15} />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} rel="noreferrer" target="_blank">
                View repository <ExternalLink aria-hidden="true" size={15} />
              </a>
            )}
          </div>
        )}

        {(relatedProjects.length > 0 || nextProject) && (
          <section aria-labelledby="related-projects-title" className="related-projects">
            <div className="related-projects-heading">
              <p className="eyebrow"><span className="eyebrow-rule" />Continue exploring</p>
              <h2 id="related-projects-title">Related projects</h2>
            </div>
            <div className="related-project-grid">
              {relatedProjects.map((related) => (
                <a className="related-project-card" href={`/work/${related.slug}`} key={related.id}>
                  <ProjectArtwork project={related} />
                  <span>{related.category}</span>
                  <strong>{related.title}</strong>
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              ))}
            </div>
            {nextProject && nextProject.id !== project.id && (
              <a className="next-project-link" href={`/work/${nextProject.slug}`}>
                Next project — <span>{nextProject.title}</span><ArrowRight aria-hidden="true" size={16} />
              </a>
            )}
          </section>
        )}

        <section className="page-cta-section case-study-cta" data-reveal>
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" />Your next project</p>
            <h2>Let’s build something that<br /><em>fits your business.</em></h2>
          </div>
          <a className="button button-primary" href="/contact">
            Discuss your project <ArrowRight aria-hidden="true" size={17} />
          </a>
        </section>
      </div>
    </div>
  )
}

export default CaseStudyPage
