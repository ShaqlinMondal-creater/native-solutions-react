import type { Project } from '../data/projects'

type ProjectArtworkProps = {
  project: Project
  loading?: 'eager' | 'lazy'
  sizes?: string
}

function ProjectArtwork({
  project,
  loading = 'lazy',
  sizes = '(min-width: 760px) 50vw, 100vw',
}: ProjectArtworkProps) {
  const image = project.coverImage ?? project.thumbnail

  if (!image) {
    const label = project.availability === 'private'
      ? 'Private project'
      : 'Project image not provided'

    return (
      <div
        aria-label={`${project.title}; ${label.toLowerCase()}.`}
        className="project-artwork project-artwork-placeholder"
        role="img"
      >
        <span>{label}</span>
        <strong>{project.title}</strong>
        <small>{project.category}</small>
      </div>
    )
  }

  return (
    <div className="project-artwork">
      <img
        alt={`${project.title} project screenshot`}
        className="project-artwork-image"
        decoding="async"
        fetchPriority={loading === 'eager' ? 'high' : 'auto'}
        loading={loading}
        sizes={sizes}
        src={image}
      />
      <span className="project-artwork-caption">Project screenshot</span>
    </div>
  )
}

export default ProjectArtwork
