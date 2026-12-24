import type { Project } from '../data/projects'

type ProjectArtworkProps = {
  project: Project
  imageType?: 'thumbnail' | 'cover'
  loading?: 'eager' | 'lazy'
  sizes?: string
}

function ProjectArtwork({
  project,
  imageType = 'thumbnail',
  loading = 'lazy',
  sizes = '(min-width: 1050px) 33vw, (min-width: 760px) 50vw, 100vw',
}: ProjectArtworkProps) {
  const image = imageType === 'cover'
    ? project.coverImage ?? project.thumbnail
    : project.thumbnail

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
        height={900}
        loading={loading}
        sizes={sizes}
        src={image}
        style={imageType === 'thumbnail' ? {
          objectFit: project.thumbnailFit,
          objectPosition: project.thumbnailPosition,
        } : undefined}
        width={1600}
      />
      <span className="project-artwork-caption">Project screenshot</span>
    </div>
  )
}

export default ProjectArtwork
