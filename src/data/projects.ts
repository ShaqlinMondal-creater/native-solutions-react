export type ProjectCategory =
  | 'E-commerce'
  | 'WooCommerce'
  | 'Institution portal'
  | 'Company site'
  | 'SaaS'
  | 'Business systems'
  | 'Task management'
  | 'Digital experience'

export type ProjectType = 'personal' | 'professional' | 'internal'
export type ProjectAvailability = 'offline' | 'private' | 'in-progress'

export type ProjectImage = {
  src: string
  alt: string
}

export type Project = {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  shortDescription: string
  detailedDescription?: string
  thumbnail?: string
  coverImage?: string
  desktopScreenshot?: string
  mobileScreenshot?: string
  gallery?: ProjectImage[]
  technologies?: string[]
  overview?: string
  businessObjectives?: string[]
  challenges?: string
  solutions?: string
  keyFeatures?: string[]
  developmentApproach?: string
  outcomes?: string[]
  projectType: ProjectType
  attribution: string
  videoUrl?: string
  videoPoster?: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  displayOrder: number
  availability?: ProjectAvailability
}

const screenshotSet = (assetName: string) => {
  const image = `/projects/${assetName}.webp`
  return { thumbnail: image, coverImage: image, desktopScreenshot: image }
}

const professionalAttribution =
  'Professional portfolio work by Shaqlin Mondal; not a Native Solutions client engagement.'
const personalAttribution = 'Independent project by Shaqlin Mondal.'

// Keep this file as the source of truth for portfolio pages. Add one record per
// project and place its assets in /public/projects; categories, featured status,
// and display order automatically drive filters and project listings. Only fill
// narrative, video, outcome, mobile, or repository fields when verified.
export const projects: Project[] = [
  {
    id: 'liwaas',
    slug: 'liwaas',
    title: 'Liwaas',
    category: 'E-commerce',
    shortDescription: 'Fashion e-commerce platform with payments, shipping integration, and site configuration tools.',
    detailedDescription:
      'Personal project: a fashion e-commerce platform with Razorpay, shipping integration, and an admin panel for site configuration.',
    ...screenshotSet('liwaas'),
    technologies: ['Laravel', 'React', 'MySQL', 'Razorpay'],
    overview:
      'A personal fashion commerce project bringing the storefront, payment flow, shipping integration, and site configuration into one platform.',
    keyFeatures: ['Razorpay payment integration', 'Shipping integration', 'Admin panel for site configuration'],
    projectType: 'personal',
    attribution: personalAttribution,
    liveUrl: 'https://liwaas.com',
    featured: true,
    displayOrder: 1,
  },
  {
    id: 'haneri',
    slug: 'haneri',
    title: 'Haneri',
    category: 'E-commerce',
    shortDescription: 'Laravel e-commerce store; portfolio notes describe backend setup and a partial frontend contribution.',
    detailedDescription: 'E-commerce store built in Laravel. Backend setup and part of the frontend.',
    ...screenshotSet('haneri'),
    technologies: ['Laravel', 'MySQL'],
    gallery: [{ src: '/projects/haneri-02.jpg', alt: 'Additional Haneri project screenshot' }],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://haneri.com',
    featured: false,
    displayOrder: 2,
  },
  {
    id: 'stockout',
    slug: 'stockout',
    title: 'Stockout',
    category: 'E-commerce',
    shortDescription: 'Multi-vendor marketplace.',
    ...screenshotSet('stockout'),
    technologies: ['Laravel', 'REST API', 'Razorpay'],
    gallery: [
      { src: '/projects/stockout-02.jpg', alt: 'Stockout marketplace screenshot 2' },
      { src: '/projects/stockout-03.jpg', alt: 'Stockout marketplace screenshot 3' },
      { src: '/projects/stockout-04.jpg', alt: 'Stockout marketplace screenshot 4' },
    ],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://stockoutindia.com',
    featured: true,
    displayOrder: 3,
  },
  {
    id: 'anhussanally',
    slug: 'anhussanally',
    title: 'Anhussanally',
    category: 'WooCommerce',
    shortDescription: 'Product catalogue website for a business.',
    ...screenshotSet('anhussanally'),
    technologies: ['PHP'],
    gallery: [
      { src: '/projects/anhussanally-01.jpg', alt: 'Anhussanally product catalogue screenshot 1' },
      { src: '/projects/anhussanally-02.jpg', alt: 'Anhussanally product catalogue screenshot 2' },
    ],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://anhussunally.com',
    featured: false,
    displayOrder: 4,
  },
  {
    id: 'johar-traders',
    slug: 'johar-traders',
    title: 'Johar Traders',
    category: 'WooCommerce',
    shortDescription: 'Product catalogue website for a business.',
    ...screenshotSet('johar'),
    technologies: ['PHP'],
    gallery: [
      { src: '/projects/johar-traders-01.jpg', alt: 'Johar Traders catalogue screenshot 1' },
      { src: '/projects/johar-traders-02.jpg', alt: 'Johar Traders catalogue screenshot 2' },
    ],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://johartraders.in',
    featured: false,
    displayOrder: 5,
    availability: 'offline',
  },
  {
    id: 'sakberally',
    slug: 'sakberally',
    title: 'Sakberally',
    category: 'WooCommerce',
    shortDescription: 'Product catalogue website for a business.',
    ...screenshotSet('sakberally'),
    technologies: ['PHP'],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://sakberally.com/',
    featured: false,
    displayOrder: 6,
    availability: 'offline',
  },
  {
    id: 'frosty-business',
    slug: 'frosty-business',
    title: 'Frosty Business',
    category: 'WooCommerce',
    shortDescription: 'Product catalogue website for a business.',
    ...screenshotSet('frosty'),
    technologies: ['PHP'],
    gallery: [
      { src: '/projects/frosty-business-01.jpg', alt: 'Frosty Business catalogue screenshot 1' },
      { src: '/projects/frosty-business-02.jpg', alt: 'Frosty Business catalogue screenshot 2' },
    ],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://frostybusiness.com',
    featured: false,
    displayOrder: 7,
  },
  {
    id: 'saifee-school',
    slug: 'saifee-school',
    title: 'Saifee School',
    category: 'Institution portal',
    shortDescription: 'Institution portal with student profiles, academic records, payment setup, and an online admission process.',
    detailedDescription:
      'Institution portal with an admin panel, student profiles, report cards, admit cards, payment setup, and a public admission process.',
    ...screenshotSet('saifee'),
    technologies: ['Laravel', 'MySQL'],
    keyFeatures: [
      'Admin panel',
      'Student profiles and report cards',
      'Admit cards and payment setup',
      'Public admission process',
    ],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://www.saifeeschool.in',
    featured: true,
    displayOrder: 8,
  },
  {
    id: 'raj-interiors',
    slug: 'raj-interiors',
    title: 'Raj Interiors',
    category: 'Company site',
    shortDescription: 'Company site with services and contact flows.',
    ...screenshotSet('raj'),
    technologies: ['Tailwind CSS', 'PHP'],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://rajinteriors.in',
    featured: false,
    displayOrder: 9,
    availability: 'offline',
  },
  {
    id: 'safe-technical-india',
    slug: 'safe-technical-india',
    title: 'Safe Technical India',
    category: 'Company site',
    shortDescription: 'WordPress company site with services and contact flows.',
    ...screenshotSet('safetech-india'),
    technologies: ['WordPress'],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://www.safetechnicalindia.in',
    featured: false,
    displayOrder: 10,
  },
  {
    id: 'safe-technical',
    slug: 'safe-technical',
    title: 'Safe Technical',
    category: 'Company site',
    shortDescription: 'WordPress company site with services and contact flows.',
    ...screenshotSet('safetech'),
    technologies: ['WordPress'],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://www.safetechnical.in',
    featured: false,
    displayOrder: 11,
    availability: 'offline',
  },
  {
    id: 'fluidtech',
    slug: 'fluidtech',
    title: 'Fluidtech',
    category: 'Company site',
    shortDescription: 'WordPress company site with services and contact flows.',
    ...screenshotSet('fluidtech'),
    technologies: ['WordPress'],
    gallery: [{ src: '/projects/fluidtech-01.jpg', alt: 'Fluidtech company site screenshot' }],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://fluidtech.co',
    featured: false,
    displayOrder: 12,
  },
  {
    id: 'alamdar-international',
    slug: 'alamdar-international',
    title: 'Alamdar International',
    category: 'WooCommerce',
    shortDescription: 'Product catalogue website for a business.',
    ...screenshotSet('alamdar'),
    technologies: ['PHP'],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://alamdarinternational.com',
    featured: false,
    displayOrder: 13,
  },
  {
    id: 'supersteel',
    slug: 'supersteel',
    title: 'Supersteel',
    category: 'WooCommerce',
    shortDescription: 'Product catalogue website for a power tools brand.',
    ...screenshotSet('supersteel'),
    technologies: ['PHP'],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://supersteel.in',
    featured: false,
    displayOrder: 14,
  },
  {
    id: 'taraktube',
    slug: 'taraktube',
    title: 'Taraktube',
    category: 'Company site',
    shortDescription: 'Company website.',
    ...screenshotSet('taraktube'),
    technologies: ['PHP'],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://taraktubeco.com',
    featured: false,
    displayOrder: 15,
  },
  {
    id: 'topgrip',
    slug: 'topgrip',
    title: 'Topgrip',
    category: 'Company site',
    shortDescription: 'Company website with services and contact pages.',
    ...screenshotSet('topgrip'),
    technologies: ['PHP'],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://topgrip.co.in',
    featured: false,
    displayOrder: 16,
  },
  {
    id: 'tbl-industrial',
    slug: 'tbl-industrial',
    title: 'TBL Industrial',
    category: 'Company site',
    shortDescription: 'Company website with services and contact pages.',
    ...screenshotSet('tbl'),
    technologies: ['PHP'],
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://tblindustrial.com',
    featured: false,
    displayOrder: 17,
  },
  {
    id: 'smart-quote-saas',
    slug: 'smart-quote-saas',
    title: 'Smart Quote',
    category: 'SaaS',
    shortDescription: 'Quotation management SaaS with admin and seller panels, subscription access, and Razorpay.',
    detailedDescription:
      'Personal SaaS: quotation management with admin and seller panels, subscription-based access, and Razorpay. Each seller manages their own products, customers, and quotations.',
    ...screenshotSet('smartquote'),
    technologies: ['React', 'Laravel', 'MySQL', 'Razorpay'],
    overview:
      'A personal SaaS project for quotation management, with distinct admin and seller workspaces and subscription-based access.',
    keyFeatures: [
      'Admin and seller panels',
      'Subscription-based access',
      'Seller-managed products and customers',
      'Quotation management',
      'Razorpay integration',
    ],
    projectType: 'personal',
    attribution: personalAttribution,
    liveUrl: 'https://smart-quote-three.vercel.app',
    featured: true,
    displayOrder: 18,
  },
  {
    id: 'bhuribhoj',
    slug: 'bhuribhoj',
    title: 'BhuriBhoj',
    category: 'SaaS',
    shortDescription: 'Mess management SaaS with role-specific panels and subscriptions for each mess.',
    detailedDescription:
      'Personal SaaS: mess management with admin, president, manager, and member panels, and a subscription for each mess.',
    ...screenshotSet('bhuribhoj'),
    technologies: ['React', 'Laravel', 'MySQL', 'Razorpay'],
    gallery: [
      { src: '/projects/bhuribhoj-01.jpg', alt: 'BhuriBhoj project screenshot 1' },
      { src: '/projects/bhuribhoj-02.jpg', alt: 'BhuriBhoj project screenshot 2' },
      { src: '/projects/bhuribhoj-03.jpg', alt: 'BhuriBhoj project screenshot 3' },
      { src: '/projects/bhuribhoj-04.jpg', alt: 'BhuriBhoj project screenshot 4' },
    ],
    overview:
      'A personal SaaS project for mess management, organized around admin, president, manager, and member roles.',
    keyFeatures: [
      'Admin, president, manager, and member panels',
      'Subscription for each mess',
    ],
    projectType: 'personal',
    attribution: personalAttribution,
    liveUrl: 'https://bhuribhoj-v1.vercel.app',
    featured: false,
    displayOrder: 19,
  },
  {
    id: 'business-admin-panels',
    slug: 'business-admin-panels',
    title: 'Business admin panels',
    category: 'Business systems',
    shortDescription: 'Admin panels for quotation, sales order, and sales invoice generation.',
    detailedDescription:
      'Professional work building admin panels for quotation, sales order, and sales invoice generation for businesses.',
    technologies: ['React', 'Laravel', 'MySQL'],
    overview:
      'A set of business-facing admin panels for preparing quotations, sales orders, and sales invoices.',
    keyFeatures: ['Quotation generation', 'Sales order generation', 'Sales invoice generation'],
    projectType: 'professional',
    attribution:
      'Professional work at Dotcom Solutions; not a Native Solutions client engagement.',
    featured: false,
    displayOrder: 20,
    availability: 'private',
  },
  {
    id: 'northline',
    slug: 'northline',
    title: 'Northline',
    category: 'Task management',
    shortDescription: 'Personal task management system.',
    thumbnail: '/projects/northline-01.jpg',
    coverImage: '/projects/northline-01.jpg',
    desktopScreenshot: '/projects/northline-01.jpg',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    gallery: [
      { src: '/projects/northline-02.jpg', alt: 'Northline task management screenshot 2' },
      { src: '/projects/northline-03.jpg', alt: 'Northline task management screenshot 3' },
      { src: '/projects/northline-04.jpg', alt: 'Northline task management screenshot 4' },
      { src: '/projects/northline-05.jpg', alt: 'Northline task management screenshot 5' },
      { src: '/projects/northline-06.jpg', alt: 'Northline task management screenshot 6' },
      { src: '/projects/northline-07.jpg', alt: 'Northline task management screenshot 7' },
    ],
    projectType: 'personal',
    attribution: 'Private personal project by Shaqlin Mondal.',
    featured: false,
    displayOrder: 21,
    availability: 'private',
  },
  {
    id: 'native-solutions-website',
    slug: 'native-solutions-website',
    title: 'Native Solutions Website',
    category: 'Digital experience',
    shortDescription: 'Responsive digital presence for Native Solutions and its engineering services.',
    detailedDescription:
      'The studio’s own responsive website, built with React and TypeScript to present its services, project work, and enquiry experience.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis', 'Vite'],
    overview:
      'A studio-owned digital experience with routed service and project pages, responsive interface compositions, and a frontend-ready project enquiry flow.',
    keyFeatures: [
      'Responsive homepage, service pages, and project case studies',
      'Centralized service and project content',
      'Accessible navigation and reduced-motion support',
      'Frontend-ready enquiry form',
    ],
    developmentApproach:
      'Built as a React and TypeScript application with Vite, reusable components, and GSAP/Lenis motion patterns. Enquiry submission remains intentionally unconnected until a backend is available.',
    projectType: 'internal',
    attribution: 'Native Solutions studio-owned digital experience.',
    liveUrl: 'https://nativesolutions.live',
    featured: false,
    displayOrder: 22,
  },
]

projects.sort((a, b) => a.displayOrder - b.displayOrder)

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug)

export const getFeaturedProjects = () =>
  projects.filter((project) => project.featured)

export const getProjectCategories = () =>
  [...new Set(projects.map((project) => project.category))]

export const getProjectTypeLabel = (type: ProjectType) => {
  const labels: Record<ProjectType, string> = {
    personal: 'Independent project',
    professional: 'Professional work · personal portfolio',
    internal: 'Studio project',
  }
  return labels[type]
}

export const getRelatedProjects = (project: Project, limit = 2) => {
  const otherProjects = projects.filter((item) => item.slug !== project.slug)
  const sameCategory = otherProjects.filter((item) => item.category === project.category)
  const otherCategories = otherProjects.filter((item) => item.category !== project.category)
  return [...sameCategory, ...otherCategories].slice(0, limit)
}

export const getNextProject = (project: Project) => {
  const index = projects.findIndex((item) => item.id === project.id)
  return projects[(index + 1) % projects.length]
}
