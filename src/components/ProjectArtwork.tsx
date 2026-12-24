import type { Project } from '../data/projects'

type ProjectArtworkProps = {
  preview: Project['preview']
  title: string
}

function ProjectArtwork({ preview, title }: ProjectArtworkProps) {
  return (
    <div
      aria-label={`Illustrative interface artwork for ${title}; project screenshots are not available`}
      className={`project-artwork project-artwork-${preview}`}
      role="img"
    >
      <div aria-hidden="true" className="artwork-window">
        <div className="artwork-window-bar">
          <span><i /><i /><i /></span>
          <span className="artwork-address" />
          <i className="artwork-menu" />
        </div>
        {preview === 'quote' && (
          <div className="artwork-quote">
            <aside>
              <i className="artwork-mark" />
              <i /><i /><i /><i />
            </aside>
            <div className="quote-content">
              <span className="artwork-overline">QUOTE WORKSPACE</span>
              <i className="quote-heading" />
              <div className="quote-cards">
                <i /><i /><i />
              </div>
              <div className="quote-table">
                <span /><span /><span /><span />
                <span /><span /><span /><span />
                <span /><span /><span /><span />
              </div>
            </div>
          </div>
        )}
        {preview === 'commerce' && (
          <div className="artwork-commerce">
            <div className="commerce-nav">
              <i /><span /><span /><span /><i />
            </div>
            <div className="commerce-hero">
              <div>
                <span className="artwork-overline">COLLECTION / 01</span>
                <i /><i /><b />
              </div>
              <span className="commerce-product" />
            </div>
            <div className="commerce-products">
              <i /><i /><i />
            </div>
          </div>
        )}
        {preview === 'studio' && (
          <div className="artwork-studio">
            <div className="studio-nav"><i /><span /><span /><span /></div>
            <div className="studio-hero">
              <div>
                <span className="artwork-overline">DIGITAL ENGINEERING</span>
                <strong>Build what<br />moves you forward.</strong>
                <i />
              </div>
              <div className="studio-shape"><i /><i /><i /></div>
            </div>
            <div className="studio-strip"><i /><i /><i /></div>
          </div>
        )}
      </div>
      <span className="artwork-disclaimer">ILLUSTRATIVE PREVIEW</span>
    </div>
  )
}

export default ProjectArtwork
