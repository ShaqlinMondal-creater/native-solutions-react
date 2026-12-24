import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, PencilLine } from 'lucide-react'
import PageHero from '../components/PageHero'
import ProjectArtwork from '../components/ProjectArtwork'
import TechnologyIcon from '../components/TechnologyIcon'
import {
  getNextProject,
  getProjectPosition,
  getProjectTypeLabel,
  getPublishedProjects,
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
    </section>
  )
}

function CaseStudyPage({ project }: { project: Project }) {
  const relatedProjects = getRelatedProjects(project)
  const nextProject = getNextProject(project)
  const publishedProjects = getPublishedProjects()
  const draft = project.caseStudyDraft
  const overview =
    project.overview ?? project.detailedDescription ?? project.shortDescription
  const objectives = project.businessObjectives?.length
    ? project.businessObjectives
    : draft?.objective
      ? [draft.objective]
      : []
  const challenge = project.challenges ?? draft?.challenge
  const solution = project.solutions ?? draft?.solution
  const featureFocus = project.keyFeatures?.length
    ? project.keyFeatures
    : draft?.featureFocus
  const featureFocusIsDraft = !project.keyFeatures?.length && Boolean(draft?.featureFocus?.length)
  const experience = project.uxDesignApproach ?? draft?.experience
  const approach = project.developmentApproach ?? draft?.approach
  const hasSupplementalScreenshots = Boolean(
    project.gallery?.length ||
    (project.desktopScreenshot &&
      project.desktopScreenshot !== project.coverImage &&
      project.desktopScreenshot !== project.thumbnail) ||
    project.mobileScreenshot,
  )
  const liveProjectAvailable =
    project.liveUrl && project.availability !== 'offline' && project.availability !== 'private'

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
          <span className="case-study-cover-index">
            {String(getProjectPosition(project)).padStart(2, '0')} / {String(publishedProjects.length).padStart(2, '0')}
          </span>
        </div>

        <section aria-labelledby="case-study-overview-title" className="case-study-overview" data-reveal>
          <div className="case-study-overview-copy">
            <p className="eyebrow"><span className="eyebrow-rule" />Project overview</p>
            <h2 id="case-study-overview-title">
              A closer look at<br /><em>{project.title}.</em>
            </h2>
            <p>{overview}</p>
            <p className="case-study-attribution">{project.attribution}</p>
            {draft?.status === 'editable-demo' && (
              <aside className="case-study-draft-note">
                <PencilLine aria-hidden="true" size={15} />
                <div>
                  <strong>Editable case-study draft</strong>
                  <p>Additional narrative is based on available portfolio notes; verify implementation details before publication.</p>
                </div>
              </aside>
            )}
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
            {project.availability === 'private' && (
              <div>
                <span>Access</span>
                <strong>Private · no public demo</strong>
              </div>
            )}
            {project.availability === 'offline' && (
              <div>
                <span>Live site</span>
                <strong>Currently unavailable</strong>
              </div>
            )}
          </aside>
        </section>

        {(objectives.length > 0 || challenge || solution) && (
          <section aria-label="Project narrative" className="case-study-narrative">
            {challenge && (
              <article data-reveal>
                <p className="eyebrow"><span className="eyebrow-rule" />Challenge</p>
                <h2>What needed<br /><em>to be solved.</em></h2>
                <p>{challenge}</p>
              </article>
            )}
            {solution && (
              <article data-reveal>
                <p className="eyebrow"><span className="eyebrow-rule" />Solution</p>
                <h2>A considered<br /><em>way forward.</em></h2>
                <p>{solution}</p>
              </article>
            )}
            {objectives.length > 0 && (
              <article className="case-study-objectives" data-reveal>
                <p className="eyebrow"><span className="eyebrow-rule" />Business objective</p>
                <ul className="case-study-list">
                  {objectives.map((objective) => <li key={objective}>{objective}</li>)}
                </ul>
              </article>
            )}
          </section>
        )}

        {featureFocus && featureFocus.length > 0 && (
          <section aria-labelledby="case-study-features-title" className="case-study-features">
            <div className="case-study-section-heading" data-reveal>
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                {featureFocusIsDraft ? 'Editable feature focus' : 'Project functionality'}
              </p>
              <h2 id="case-study-features-title">
                {featureFocusIsDraft ? 'Scope to confirm.' : 'What it includes.'}
              </h2>
            </div>
            <ul className="case-feature-grid">
              {featureFocus.map((feature, index) => (
                <li data-reveal key={feature}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{feature}</h3>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(experience || approach) && (
          <section aria-label="User experience and development approach" className="case-study-approach" data-reveal>
            {experience && (
              <div className="case-study-approach-panel">
                <p className="eyebrow"><span className="eyebrow-rule" />User experience & interface</p>
                <h2>Designed around<br /><em>the real workflow.</em></h2>
                <p>{experience}</p>
              </div>
            )}
            {approach && (
              <div className="case-study-approach-panel">
                <p className="eyebrow"><span className="eyebrow-rule" />Development approach</p>
                <h3>Implementation notes</h3>
                <p>{approach}</p>
              </div>
            )}
          </section>
        )}

        {hasSupplementalScreenshots && (
          <section aria-labelledby="case-study-gallery-title" className="case-study-gallery">
            <div className="case-study-section-heading" data-reveal>
              <p className="eyebrow"><span className="eyebrow-rule" />Project screens</p>
              <h2 id="case-study-gallery-title">Inside the experience.</h2>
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
            <p className="eyebrow"><span className="eyebrow-rule" />Outcomes</p>
            <div>
              <h2 id="case-study-outcomes-title">What changed.</h2>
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
              <h2 id="related-projects-title">Related work</h2>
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
                Next project <span>{nextProject.title}</span><ArrowRight aria-hidden="true" size={16} />
              </a>
            )}
          </section>
        )}

        <section className="page-cta-section case-study-cta" data-reveal>
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" />Have a related challenge?</p>
            <h2>Let’s talk about<br /><em>your next project.</em></h2>
          </div>
          <a className="button button-primary" href="/contact">
            Start a project <ArrowRight aria-hidden="true" size={17} />
          </a>
        </section>
      </div>
    </div>
  )
}

export default CaseStudyPage
