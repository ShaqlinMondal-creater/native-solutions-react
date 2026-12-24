export type ProjectCategory = 'SaaS' | 'E-commerce' | 'Digital experience'

export type Project = {
  slug: string
  title: string
  category: ProjectCategory
  description: string
  statusNote?: string
  preview: 'quote' | 'commerce' | 'studio'
  featured: boolean
  overview?: string
  problem?: string
  objectives?: string[]
  solution?: string
  features?: string[]
  approach?: string
  technologies?: string[]
  gallery?: { src: string; alt: string }[]
  video?: { kind: 'file' | 'embed'; src: string; poster?: string; title: string }
  outcomes?: string[]
  liveUrl?: string
  repositoryUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'smart-quote-saas',
    title: 'Smart Quote SaaS',
    category: 'SaaS',
    description:
      'A SaaS product entry prepared for a quote-focused workflow. Further project details are not yet available for publication.',
    statusNote: 'Case study details pending',
    preview: 'quote',
    featured: true,
  },
  {
    slug: 'ecommerce-platform',
    title: 'E-commerce Platform',
    category: 'E-commerce',
    description:
      'An e-commerce platform entry. Project-specific scope, screenshots, and implementation details are not yet available for publication.',
    statusNote: 'Case study details pending',
    preview: 'commerce',
    featured: true,
  },
  {
    slug: 'native-solutions-website',
    title: 'Native Solutions Website',
    category: 'Digital experience',
    description:
      'The studio’s own responsive digital presence, built to introduce its services and engineering approach.',
    preview: 'studio',
    featured: true,
    overview:
      'A self-initiated digital experience for Native Solutions, presenting the studio’s service offering through a responsive, component-based React website.',
    problem:
      'The studio needed a clear digital home that could explain its engineering services and give prospective clients a direct way to explore capabilities.',
    objectives: [
      'Present the agency as a digital engineering partner.',
      'Make service information easy to explore across screen sizes.',
      'Provide a clear route from discovery to project enquiry.',
    ],
    solution:
      'A custom React and TypeScript experience with editorial layouts, service-led content, responsive interface compositions, and a reusable page structure.',
    features: [
      'Responsive homepage and service pages',
      'Reusable project and service content structures',
      'Accessible navigation and enquiry form',
      'Reduced-motion-aware interaction patterns',
    ],
    approach:
      'The experience pairs clear content hierarchy with reusable React components. GSAP and Lenis support restrained motion while the interface remains usable without animation.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis', 'Vite'],
  },
]

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug)

export const getRelatedProjects = (project: Project, limit = 2) =>
  projects.filter((item) => item.slug !== project.slug).slice(0, limit)
