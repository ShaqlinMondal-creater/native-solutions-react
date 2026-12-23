import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Compass,
  Layers3,
  Sparkles,
} from 'lucide-react'
import heroImg from './assets/hero.png'
import './App.css'

const services = [
  {
    number: '01',
    icon: Compass,
    title: 'Find the right direction',
    description:
      'Turn an early idea into a clear, considered plan for what comes next.',
    tags: ['Strategy', 'Discovery', 'Product thinking'],
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Make it feel unmistakable',
    description:
      'Build a distinctive identity and an experience people understand.',
    tags: ['Brand systems', 'UX & UI', 'Art direction'],
  },
  {
    number: '03',
    icon: Blocks,
    title: 'Bring it to life',
    description:
      'Create useful, responsive digital products made to grow with you.',
    tags: ['Websites', 'Digital products', 'Development'],
  },
]

const process = [
  {
    number: '01',
    title: 'Listen',
    description: 'Get close to the people, purpose, and problem.',
  },
  {
    number: '02',
    title: 'Shape',
    description: 'Find a clear direction and make a plan together.',
  },
  {
    number: '03',
    title: 'Make',
    description: 'Design and build with care, from first draft to launch.',
  },
  {
    number: '04',
    title: 'Grow',
    description: 'Learn from what works and keep making it better.',
  },
]

function App() {
  return (
    <div className="site-shell">
      <header className="site-header page-gutter">
        <a aria-label="Native Solutions home" className="wordmark" href="#top">
          <span className="wordmark-symbol" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="wordmark-name">
            native<span>solutions</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="main-nav">
          <a href="#services">What we do</a>
          <a href="#approach">How we work</a>
        </nav>

        <a className="header-link" href="#contact">
          Let’s talk <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero-section page-gutter" id="top">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" />
              A digital studio in the making
            </p>
            <h1 id="hero-title">
              Good ideas
              <br />
              deserve <span>good form.</span>
            </h1>
            <p className="hero-description">
              We’re building a thoughtful digital studio for brands, products,
              and the people behind them.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#contact">
                Start a conversation <ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <a className="text-link hero-secondary-link" href="#services">
                Get to know us <ArrowDown aria-hidden="true" size={15} />
              </a>
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract layered forms" role="img">
            <div className="art-glow" />
            <div className="art-orbit art-orbit-one" />
            <div className="art-orbit art-orbit-two" />
            <img src={heroImg} alt="" className="hero-image" />
            <div className="art-caption">
              <span className="caption-mark">N.</span>
              <span>Space for what’s next</span>
            </div>
          </div>

          <div className="hero-footnote">
            <span>Independent thinking. Intentional making.</span>
            <span className="footnote-line" />
            <span>01 — 04</span>
          </div>
        </section>

        <section aria-labelledby="services-title" className="services-section page-gutter" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A little of what we do</p>
              <h2 id="services-title">
                From first thought
                <br />
                to <em>fully formed.</em>
              </h2>
            </div>
            <p className="section-intro">
              The best work happens when the thinking and the making happen
              together. Here’s where we can help.
            </p>
          </div>

          <div className="service-grid">
            {services.map(({ number, icon: Icon, title, description, tags }) => (
              <article className="service-card" key={number}>
                <div className="service-card-top">
                  <span className="card-number">{number}</span>
                  <Icon aria-hidden="true" className="service-icon" size={22} strokeWidth={1.5} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul aria-label={`${title} services`} className="service-tags">
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="approach-title" className="approach-section page-gutter" id="approach">
          <div className="approach-heading">
            <p className="eyebrow">A clear path, made together</p>
            <h2 id="approach-title">
              Thoughtful at
              <br />
              <em>every step.</em>
            </h2>
            <p>
              No mystery process. Just good questions, shared decisions, and
              care in the details.
            </p>
          </div>

          <ol className="process-list">
            {process.map(({ number, title, description }) => (
              <li className="process-step" key={number}>
                <span className="process-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="process-arrow" size={18} />
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="contact-title" className="contact-section page-gutter" id="contact">
          <div className="contact-card">
            <div className="contact-decoration" aria-hidden="true">
              <Layers3 size={126} strokeWidth={0.75} />
            </div>
            <p className="eyebrow">The beginning of something good</p>
            <h2 id="contact-title">
              Have an idea
              <br />
              taking shape?
            </h2>
            <p className="contact-copy">
              We’re putting the finishing touches on our studio. Contact
              details will be shared here soon.
            </p>
            <span className="button button-dark contact-button">
              Contact details coming soon
              <ArrowRight aria-hidden="true" size={17} />
            </span>
            <span className="contact-note">Native Solutions · Launching soon</span>
          </div>
        </section>
      </main>

      <footer className="site-footer page-gutter">
        <a aria-label="Native Solutions home" className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-symbol" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="wordmark-name">
            native<span>solutions</span>
          </span>
        </a>
        <p>Independent by nature. Thoughtful by design.</p>
        <span>© {new Date().getFullYear()} Native Solutions</span>
      </footer>
    </div>
  )
}

export default App
