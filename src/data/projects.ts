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
  thumbnail: string | undefined
  thumbnailPosition?: string
  thumbnailFit?: 'cover' | 'contain'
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
  uxDesignApproach?: string
  outcomes?: string[]
  projectType: ProjectType
  attribution: string
  videoUrl?: string
  videoPoster?: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  isPublished: boolean
  displayOrder: number
  availability?: ProjectAvailability
}

const professionalAttribution =
  'Professional portfolio work by Shaqlin Mondal; not a Native Solutions client engagement.'
const personalAttribution = 'Independent project by Shaqlin Mondal.'

// Keep this file as the source of truth for portfolio pages. Add one record per
// project and place approved assets in /public/projects. Thumbnail, cover,
// gallery, and video media are independent; categories, publication, featured
// status, and display order drive the public listings.
export const projects: Project[] = [
  {
    id: 'liwaas',
    slug: 'liwaas',
    title: 'Liwaas',
    category: 'E-commerce',
    shortDescription: 'A fashion e-commerce platform connecting a storefront, online payments, shipping and site administration.',
    detailedDescription: 'Liwaas is an independent fashion commerce project that combines the customer-facing store with payment and shipping integrations and an administration panel for site configuration. The project demonstrates how the storefront and its supporting operations can be brought into one digital product.',
    thumbnail: '/projects/liwaas.webp',
    coverImage: '/projects/liwaas.webp',
    desktopScreenshot: '/projects/liwaas.webp',
    technologies: ['Laravel', 'React', 'MySQL', 'Razorpay'],
    overview: 'Liwaas is an independent fashion commerce project that combines the customer-facing store with payment and shipping integrations and an administration panel for site configuration. The project demonstrates how the storefront and its supporting operations can be brought into one digital product.',
    keyFeatures: [
      'Fashion e-commerce storefront',
      'Razorpay payment integration',
      'Shipping integration',
      'Site configuration administration panel',
    ],
    businessObjectives: [
      'Connect the fashion storefront to purchase and fulfilment processes.',
      'Keep site configuration within a dedicated administrative interface.',
    ],
    challenges: 'A fashion storefront needs to balance visual product presentation with a clear path to purchase, while payments, shipping and administrative controls must fit together behind the scenes.',
    solutions: 'The project includes Razorpay payment integration, shipping integration and an admin panel for site configuration.',
    uxDesignApproach: 'The public store is oriented around product discovery and purchasing, while the administration area serves a different operational purpose.',
    developmentApproach: 'The recorded stack combines Laravel, React, MySQL and Razorpay for the commerce application and its payment integration.',
    projectType: 'personal',
    attribution: personalAttribution,
    liveUrl: 'https://liwaas.com',
    featured: true,
    isPublished: true,
    displayOrder: 1,
  },
  {
    id: 'haneri',
    slug: 'haneri',
    title: 'Haneri',
    category: 'E-commerce',
    shortDescription: 'A Laravel e-commerce store with backend setup and selected frontend development contributions.',
    detailedDescription: 'Haneri is professional portfolio work on a Laravel-based e-commerce store. Shaqlin Mondal\'s contribution covered backend setup and part of the frontend. The project is presented within that contribution boundary, rather than as a claim to the entire store.',
    thumbnail: '/projects/haneri.webp',
    coverImage: '/projects/haneri.webp',
    desktopScreenshot: '/projects/haneri.webp',
    technologies: ['Laravel', 'MySQL'],
    gallery: [{ src: '/projects/haneri-02.jpg', alt: 'Additional Haneri project screenshot' }],
    overview: 'Haneri is professional portfolio work on a Laravel-based e-commerce store. Shaqlin Mondal\'s contribution covered backend setup and part of the frontend. The project is presented within that contribution boundary, rather than as a claim to the entire store.',
    businessObjectives: [
      'Establish the backend foundation for the e-commerce store.',
      'Contribute to the storefront interface within the assigned scope.',
    ],
    challenges: 'A commerce application relies on the connection between storefront interactions and the backend that supports them.',
    solutions: 'The recorded contribution involved Laravel backend setup and selected frontend implementation.',
    keyFeatures: [
      'Laravel e-commerce foundation',
      'Backend setup',
      'Partial frontend development',
    ],
    developmentApproach: 'Laravel and MySQL form the recorded technical stack for the project.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://haneri.com',
    featured: false,
    isPublished: true,
    displayOrder: 2,
  },
  {
    id: 'stockout',
    slug: 'stockout',
    title: 'Stockout',
    category: 'E-commerce',
    shortDescription: 'A multi-vendor marketplace using Laravel, REST APIs and Razorpay.',
    thumbnail: '/projects/stockout.webp',
    coverImage: '/projects/stockout.webp',
    desktopScreenshot: '/projects/stockout.webp',
    technologies: ['Laravel', 'REST API', 'Razorpay'],
    gallery: [
      { src: '/projects/stockout-02.jpg', alt: 'Stockout marketplace screenshot 2' },
      { src: '/projects/stockout-03.jpg', alt: 'Stockout marketplace screenshot 3' },
      { src: '/projects/stockout-04.jpg', alt: 'Stockout marketplace screenshot 4' },
    ],
    overview: 'Stockout is a professional marketplace project in the portfolio. Its multi-vendor model brings commerce into a shared digital platform, with Laravel, REST APIs and Razorpay identified in the project stack.',
    businessObjectives: [
      'Support a marketplace rather than a single-store model.',
      'Use API-connected functionality and payment integration within the marketplace scope.',
    ],
    challenges: 'Multi-vendor commerce introduces distinct buyer and seller needs. Clear separation of marketplace functionality is important to the product experience.',
    solutions: 'The documented project is a multi-vendor marketplace with REST API and Razorpay integration.',
    keyFeatures: [
      'Multi-vendor marketplace',
      'REST API integration',
      'Razorpay payment integration',
    ],
    developmentApproach: 'The documented stack includes Laravel, REST API and Razorpay. Specific seller administration, order-state and settlement rules are not represented here.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://stockoutindia.com',
    featured: true,
    isPublished: true,
    displayOrder: 3,
  },
  {
    id: 'anhussanally',
    slug: 'anhussanally',
    title: 'Anhussanally',
    category: 'WooCommerce',
    shortDescription: 'A business product catalogue website presenting its product range online.',
    thumbnail: '/projects/anhussanally.webp',
    coverImage: '/projects/anhussanally.webp',
    desktopScreenshot: '/projects/anhussanally.webp',
    technologies: ['PHP'],
    gallery: [
      { src: '/projects/anhussanally-01.jpg', alt: 'Anhussanally product catalogue screenshot 1' },
      { src: '/projects/anhussanally-02.jpg', alt: 'Anhussanally product catalogue screenshot 2' },
    ],
    overview: 'Anhussanally is professional portfolio work centered on a digital product catalogue. The website provides a public-facing place for the business to present its product range, with retained project screens illustrating the catalogue experience.',
    businessObjectives: [
      'Make the business\'s product range available to explore online.',
      'Organize product presentation around a catalogue-led experience.',
    ],
    keyFeatures: [
      'Product catalogue website',
      'Public product presentation',
    ],
    developmentApproach: 'PHP is the recorded technology for the project.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://anhussunally.com',
    featured: false,
    isPublished: true,
    displayOrder: 4,
  },
  {
    id: 'johar-traders',
    slug: 'johar-traders',
    title: 'Johar Traders',
    category: 'WooCommerce',
    shortDescription: 'An archived digital product catalogue for Johar Traders.',
    thumbnail: '/projects/johar.webp',
    coverImage: '/projects/johar.webp',
    desktopScreenshot: '/projects/johar.webp',
    technologies: ['PHP'],
    gallery: [
      { src: '/projects/johar-traders-01.jpg', alt: 'Johar Traders catalogue screenshot 1' },
      { src: '/projects/johar-traders-02.jpg', alt: 'Johar Traders catalogue screenshot 2' },
    ],
    overview: 'Johar Traders is a professional catalogue website from the earlier portfolio. Its focus is on presenting the business\'s products through a dedicated online catalogue. The retained screenshots document the project; the live website is currently unavailable.',
    businessObjectives: [
      'Present the product range in a dedicated digital space.',
    ],
    keyFeatures: [
      'Business product catalogue',
      'Public-facing product presentation',
    ],
    developmentApproach: 'The project portfolio records PHP as the underlying technology.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://johartraders.in',
    featured: false,
    isPublished: true,
    displayOrder: 5,
    availability: 'offline',
  },
  {
    id: 'sakberally',
    slug: 'sakberally',
    title: 'Sakberally',
    category: 'WooCommerce',
    shortDescription: 'An archived business catalogue website focused on product presentation.',
    thumbnail: '/projects/sakberally.webp',
    coverImage: '/projects/sakberally.webp',
    desktopScreenshot: '/projects/sakberally.webp',
    technologies: ['PHP'],
    overview: 'Sakberally is professional portfolio work for a business product catalogue. The retained project material shows its online catalogue presence. As the live site is currently unavailable, the portfolio presents the archived project rather than a live demonstration.',
    businessObjectives: [
      'Create a public-facing digital catalogue for the business.',
    ],
    keyFeatures: [
      'Product catalogue presentation',
    ],
    developmentApproach: 'PHP is the listed technology.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://sakberally.com/',
    featured: false,
    isPublished: true,
    displayOrder: 6,
    availability: 'offline',
  },
  {
    id: 'frosty-business',
    slug: 'frosty-business',
    title: 'Frosty Business',
    category: 'WooCommerce',
    shortDescription: 'A product catalogue website for Frosty Business.',
    thumbnail: '/projects/frosty.webp',
    coverImage: '/projects/frosty.webp',
    desktopScreenshot: '/projects/frosty.webp',
    technologies: ['PHP'],
    gallery: [
      { src: '/projects/frosty-business-01.jpg', alt: 'Frosty Business catalogue screenshot 1' },
      { src: '/projects/frosty-business-02.jpg', alt: 'Frosty Business catalogue screenshot 2' },
    ],
    overview: 'Frosty Business is professional portfolio work centered on the presentation of a business\'s products through its website. The project illustrates catalogue-oriented web development rather than a claim to a complete online retail system.',
    businessObjectives: [
      'Present products in an online catalogue.',
    ],
    keyFeatures: [
      'Public product catalogue',
    ],
    developmentApproach: 'PHP is the recorded technology.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://frostybusiness.com',
    featured: false,
    isPublished: true,
    displayOrder: 7,
  },
  {
    id: 'saifee-school',
    slug: 'saifee-school',
    title: 'Saifee School',
    category: 'Institution portal',
    shortDescription: 'A school portal bringing student records, academic documents, administration and public admissions into one system.',
    detailedDescription: 'Saifee School is professional development work on an institution portal. Its documented scope covers an administration panel, student profiles, report cards, admit cards, payment setup and the public admission process. It illustrates a combination of institutional operations and public-facing services.',
    thumbnail: '/projects/saifee.webp',
    coverImage: '/projects/saifee.webp',
    desktopScreenshot: '/projects/saifee.webp',
    technologies: ['Laravel', 'MySQL'],
    keyFeatures: [
      'School administration panel',
      'Student profiles',
      'Report cards and admit cards',
      'Payment setup',
      'Public admission process',
    ],
    overview: 'Saifee School is professional development work on an institution portal. Its documented scope covers an administration panel, student profiles, report cards, admit cards, payment setup and the public admission process. It illustrates a combination of institutional operations and public-facing services.',
    businessObjectives: [
      'Support school administration and student record management.',
      'Provide workflows for report cards and admit cards.',
      'Connect the public admission process and payment setup to the portal\'s scope.',
    ],
    challenges: 'School software has to distinguish public-facing admissions from internal record management and academic document tasks. The interface should serve these different needs without mixing unrelated workflows.',
    solutions: 'The portal brings student profiles, academic documents, administration, payment setup and the admission process together within an institution-focused application.',
    uxDesignApproach: 'The public admission path and internal school workflows serve different audiences, with distinct responsibilities around records and documents.',
    developmentApproach: 'The project uses Laravel and MySQL to support its web application and structured information.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://www.saifeeschool.in',
    featured: true,
    isPublished: true,
    displayOrder: 8,
  },
  {
    id: 'raj-interiors',
    slug: 'raj-interiors',
    title: 'Raj Interiors',
    category: 'Company site',
    shortDescription: 'An archived company website for presenting services and contact information.',
    thumbnail: '/projects/raj.webp',
    coverImage: '/projects/raj.webp',
    desktopScreenshot: '/projects/raj.webp',
    technologies: ['Tailwind CSS', 'PHP'],
    overview: 'Raj Interiors is professional work on a company website centered on introducing the business, presenting its services and providing a contact path for prospective customers. The portfolio preserves the project as an archived example of a service-led business website.',
    businessObjectives: [
      'Help visitors understand the company\'s services.',
      'Provide a clear route from service information to contact.',
    ],
    keyFeatures: [
      'Company website',
      'Service presentation',
      'Contact flow',
    ],
    developmentApproach: 'Tailwind CSS and PHP are the recorded technologies.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://rajinteriors.in',
    featured: false,
    isPublished: true,
    displayOrder: 9,
    availability: 'offline',
  },
  {
    id: 'safe-technical-india',
    slug: 'safe-technical-india',
    title: 'Safe Technical India',
    category: 'Company site',
    shortDescription: 'A WordPress company website connecting service information with a contact path.',
    thumbnail: '/projects/safetech-india.webp',
    coverImage: '/projects/safetech-india.webp',
    desktopScreenshot: '/projects/safetech-india.webp',
    technologies: ['WordPress'],
    overview: 'Safe Technical India is professional work on a WordPress company website. The recorded scope is focused on presenting the business and its services, with contact functionality providing a route for prospective customers.',
    businessObjectives: [
      'Present the company\'s service offering online.',
      'Make contact information accessible within the website.',
    ],
    keyFeatures: [
      'Company website',
      'Services presentation',
      'Contact flow',
    ],
    developmentApproach: 'WordPress is the recorded platform.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://www.safetechnicalindia.in',
    featured: false,
    isPublished: true,
    displayOrder: 10,
  },
  {
    id: 'safe-technical',
    slug: 'safe-technical',
    title: 'Safe Technical',
    category: 'Company site',
    shortDescription: 'An archived WordPress business website with services and contact flows.',
    thumbnail: '/projects/safetech.webp',
    coverImage: '/projects/safetech.webp',
    desktopScreenshot: '/projects/safetech.webp',
    technologies: ['WordPress'],
    overview: 'Safe Technical is professional portfolio work on a company website built with WordPress. The documented scope covers service presentation and contact flows. Its retained screenshots provide a view of the project while the live website is unavailable.',
    businessObjectives: [
      'Establish a digital place for company and service information.',
      'Support a straightforward route to contact.',
    ],
    keyFeatures: [
      'Business website',
      'Services presentation',
      'Contact flow',
    ],
    developmentApproach: 'WordPress is the recorded platform.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://www.safetechnical.in',
    featured: false,
    isPublished: true,
    displayOrder: 11,
    availability: 'offline',
  },
  {
    id: 'fluidtech',
    slug: 'fluidtech',
    title: 'Fluidtech',
    category: 'Company site',
    shortDescription: 'A WordPress company website with service information and a contact journey.',
    thumbnail: '/projects/fluidtech.webp',
    coverImage: '/projects/fluidtech.webp',
    desktopScreenshot: '/projects/fluidtech.webp',
    technologies: ['WordPress'],
    gallery: [{ src: '/projects/fluidtech-01.jpg', alt: 'Fluidtech company site screenshot' }],
    overview: 'Fluidtech is a professional company-website project. It brings the business\'s public service presentation and contact flows into a WordPress-led website.',
    businessObjectives: [
      'Communicate the business\'s service offering.',
      'Connect browsing with an accessible contact path.',
    ],
    keyFeatures: [
      'Company website',
      'Service information',
      'Contact flow',
    ],
    developmentApproach: 'The recorded platform is WordPress.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://fluidtech.co',
    featured: true,
    isPublished: true,
    displayOrder: 12,
  },
  {
    id: 'alamdar-international',
    slug: 'alamdar-international',
    title: 'Alamdar International',
    category: 'WooCommerce',
    shortDescription: 'A business product catalogue website for Alamdar International.',
    thumbnail: '/projects/alamdar.webp',
    coverImage: '/projects/alamdar.webp',
    desktopScreenshot: '/projects/alamdar.webp',
    technologies: ['PHP'],
    overview: 'Alamdar International is professional portfolio work on a product catalogue website. Its recorded scope focuses on the public presentation of the company\'s product range.',
    businessObjectives: [
      'Give visitors a dedicated place to explore the business catalogue.',
    ],
    keyFeatures: [
      'Product catalogue website',
      'Public product presentation',
    ],
    developmentApproach: 'PHP is the technology listed in the portfolio.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://alamdarinternational.com',
    featured: false,
    isPublished: true,
    displayOrder: 13,
  },
  {
    id: 'supersteel',
    slug: 'supersteel',
    title: 'Supersteel',
    category: 'WooCommerce',
    shortDescription: 'A digital catalogue website for a power tools brand.',
    thumbnail: '/projects/supersteel.webp',
    coverImage: '/projects/supersteel.webp',
    desktopScreenshot: '/projects/supersteel.webp',
    technologies: ['PHP'],
    overview: 'Supersteel is a professional project focused on product presentation for a power tools brand. Its online catalogue provides a place to showcase the range, with available project materials documenting the website.',
    businessObjectives: [
      'Present the brand\'s power tools in an online catalogue.',
    ],
    keyFeatures: [
      'Power tools product catalogue',
      'Brand-oriented product presentation',
    ],
    developmentApproach: 'PHP is the recorded technology.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://supersteel.in',
    featured: false,
    isPublished: true,
    displayOrder: 14,
  },
  {
    id: 'taraktube',
    slug: 'taraktube',
    title: 'Taraktube',
    category: 'Company site',
    shortDescription: 'A public company website for Taraktube.',
    thumbnail: '/projects/taraktube.webp',
    coverImage: '/projects/taraktube.webp',
    desktopScreenshot: '/projects/taraktube.webp',
    technologies: ['PHP'],
    overview: 'Taraktube is professional portfolio work on a company website. The project represents the business\'s digital presence and is presented through the available portfolio material.',
    businessObjectives: [
      'Provide a dedicated public website for the company.',
    ],
    keyFeatures: [
      'Company website',
    ],
    developmentApproach: 'PHP is the technology recorded for the project.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://taraktubeco.com',
    featured: false,
    isPublished: true,
    displayOrder: 15,
  },
  {
    id: 'topgrip',
    slug: 'topgrip',
    title: 'Topgrip',
    category: 'Company site',
    shortDescription: 'A company website presenting service information and contact pages.',
    thumbnail: '/projects/topgrip.webp',
    coverImage: '/projects/topgrip.webp',
    desktopScreenshot: '/projects/topgrip.webp',
    technologies: ['PHP'],
    overview: 'Topgrip is professional portfolio work on a public business website. The documented scope includes service and contact pages, bringing the company\'s offering and an enquiry path into its online presence.',
    businessObjectives: [
      'Present the company\'s services to prospective customers.',
      'Provide a clear path to its contact information.',
    ],
    keyFeatures: [
      'Company website',
      'Service pages',
      'Contact pages',
    ],
    developmentApproach: 'PHP is the recorded technology.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://topgrip.co.in',
    featured: false,
    isPublished: true,
    displayOrder: 16,
  },
  {
    id: 'tbl-industrial',
    slug: 'tbl-industrial',
    title: 'TBL Industrial',
    category: 'Company site',
    shortDescription: 'A business website with service and contact pages for TBL Industrial.',
    thumbnail: '/projects/tbl.webp',
    coverImage: '/projects/tbl.webp',
    desktopScreenshot: '/projects/tbl.webp',
    technologies: ['PHP'],
    overview: 'TBL Industrial is a professional website project centered on communicating the business\'s service offering. The documented pages connect service information with contact details, providing a public-facing digital presence.',
    businessObjectives: [
      'Communicate the company\'s service offering.',
      'Make the contact route easy to locate.',
    ],
    keyFeatures: [
      'Company website',
      'Service pages',
      'Contact pages',
    ],
    developmentApproach: 'PHP is the technology recorded for the project.',
    projectType: 'professional',
    attribution: professionalAttribution,
    liveUrl: 'https://tblindustrial.com',
    featured: false,
    isPublished: true,
    displayOrder: 17,
  },
  {
    id: 'smart-quote-saas',
    slug: 'smart-quote-saas',
    title: 'Smart Quote',
    category: 'SaaS',
    shortDescription: 'A subscription-based quotation platform with admin and seller workspaces.',
    detailedDescription: 'Smart Quote is an independent SaaS product for quotation management. It separates platform administration from seller workspaces. Each seller manages their own products, customers and quotations, while subscription access and Razorpay integration form part of the business model.',
    thumbnail: '/projects/smartquote.webp',
    coverImage: '/projects/smartquote.webp',
    desktopScreenshot: '/projects/smartquote.webp',
    technologies: ['React', 'Laravel', 'MySQL', 'Razorpay'],
    overview: 'Smart Quote is an independent SaaS product for quotation management. It separates platform administration from seller workspaces. Each seller manages their own products, customers and quotations, while subscription access and Razorpay integration form part of the business model.',
    keyFeatures: [
      'Admin and seller panels',
      'Seller-managed product records',
      'Seller-managed customer records',
      'Quotation management',
      'Subscription-based access',
      'Razorpay integration',
    ],
    businessObjectives: [
      'Bring quotation-related records and workflows into a single product.',
      'Organize administration and seller workflows into distinct workspaces.',
      'Support subscription-based product access.',
    ],
    challenges: 'A quotation SaaS must distinguish platform-level administration from a seller\'s everyday work. Products, customers, quotations and subscription access need a coherent structure without exposing unrelated workspace data.',
    solutions: 'Smart Quote combines admin and seller panels, seller-specific products and customers, quotation management, subscription-based access and Razorpay integration.',
    uxDesignApproach: 'Sellers work with their own product, customer and quotation records, while administration is handled separately. The product gives each role a distinct area of responsibility.',
    developmentApproach: 'The stack includes React, Laravel, MySQL and Razorpay, connecting a web application, backend services and payment integration.',
    projectType: 'personal',
    attribution: personalAttribution,
    liveUrl: 'https://smart-quote-three.vercel.app',
    featured: true,
    isPublished: true,
    displayOrder: 18,
  },
  {
    id: 'bhuribhoj',
    slug: 'bhuribhoj',
    title: 'BhuriBhoj',
    category: 'SaaS',
    shortDescription: 'A mess-management SaaS with role-specific panels and subscriptions for each mess.',
    detailedDescription: 'BhuriBhoj is an independent SaaS product for mess management. The application is organized around admin, president, manager and member panels, with subscription access structured for each mess.',
    thumbnail: '/projects/bhuribhoj.webp',
    coverImage: '/projects/bhuribhoj.webp',
    desktopScreenshot: '/projects/bhuribhoj.webp',
    technologies: ['React', 'Laravel', 'MySQL', 'Razorpay'],
    gallery: [
      { src: '/projects/bhuribhoj-01.jpg', alt: 'BhuriBhoj project screenshot 1' },
      { src: '/projects/bhuribhoj-02.jpg', alt: 'BhuriBhoj project screenshot 2' },
      { src: '/projects/bhuribhoj-03.jpg', alt: 'BhuriBhoj project screenshot 3' },
      { src: '/projects/bhuribhoj-04.jpg', alt: 'BhuriBhoj project screenshot 4' },
    ],
    overview: 'BhuriBhoj is an independent SaaS product for mess management. The application is organized around admin, president, manager and member panels, with subscription access structured for each mess.',
    keyFeatures: [
      'Admin panel',
      'President and manager panels',
      'Member panel',
      'Per-mess subscription',
    ],
    businessObjectives: [
      'Organize mess management around the people involved in its operation.',
      'Provide distinct panels for administrative and member-facing responsibilities.',
      'Support subscriptions on a per-mess basis.',
    ],
    challenges: 'A shared mess-management application involves several user roles with different responsibilities. The interface structure needs to make those responsibilities understandable.',
    solutions: 'BhuriBhoj organizes the product around admin, president, manager and member panels, with a subscription for each mess.',
    uxDesignApproach: 'The role-specific panel structure provides different entry points into the product, reflecting the distinct responsibilities of those who operate and use a mess.',
    developmentApproach: 'The project stack includes React, Laravel, MySQL and Razorpay.',
    projectType: 'personal',
    attribution: personalAttribution,
    liveUrl: 'https://bhuribhoj-v1.vercel.app',
    featured: true,
    isPublished: true,
    displayOrder: 19,
  },
  {
    id: 'business-admin-panels',
    slug: 'business-admin-panels',
    title: 'Business admin panels',
    category: 'Business systems',
    shortDescription: 'Private business administration tools for quotations, sales orders and sales invoices.',
    detailedDescription: 'This professional portfolio entry covers administration panels developed for business-document workflows at Dotcom Solutions. The recorded scope includes generating quotations, sales orders and sales invoices. The work is private; no customer records, confidential screenshots or internal business rules are published.',
    thumbnail: undefined,
    technologies: ['React', 'Laravel', 'MySQL'],
    overview: 'This professional portfolio entry covers administration panels developed for business-document workflows at Dotcom Solutions. The recorded scope includes generating quotations, sales orders and sales invoices. The work is private; no customer records, confidential screenshots or internal business rules are published.',
    keyFeatures: [
      'Quotation generation',
      'Sales order generation',
      'Sales invoice generation',
    ],
    businessObjectives: [
      'Support the preparation of common sales documents.',
      'Organize related document-generation tasks in administration interfaces.',
    ],
    challenges: 'Quotations, orders and invoices are different business documents, but each needs a clear data-entry and generation workflow.',
    solutions: 'The recorded professional contribution includes administration panels for quotation generation, sales order generation and sales invoice generation.',
    developmentApproach: 'The documented stack is React, Laravel and MySQL.',
    projectType: 'professional',
    attribution:
      'Professional work at Dotcom Solutions; not a Native Solutions client engagement.',
    featured: false,
    isPublished: true,
    displayOrder: 20,
    availability: 'private',
  },
  {
    id: 'northline',
    slug: 'northline',
    title: 'Northline',
    category: 'Task management',
    shortDescription: 'A private independent task-management application built with a JavaScript full-stack architecture.',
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
    overview: 'Northline is an independent task-management project by Shaqlin Mondal. The project is focused on organizing tasks within a web application and is documented through the available portfolio screenshots. The project is private and does not provide a public demo.',
    businessObjectives: [
      'Provide a dedicated digital space for task management.',
    ],
    keyFeatures: [
      'Task-management application',
    ],
    developmentApproach: 'The recorded architecture uses React, Node.js, Express and MongoDB.',
    projectType: 'personal',
    attribution: 'Private personal project by Shaqlin Mondal.',
    featured: false,
    isPublished: true,
    displayOrder: 21,
    availability: 'private',
  },
  {
    id: 'native-solutions-website',
    slug: 'native-solutions-website',
    title: 'Native Solutions Website',
    category: 'Digital experience',
    shortDescription: 'Native Solutions\' own responsive website, bringing services, portfolio work and project enquiries together.',
    detailedDescription: 'This is the studio\'s own digital presence. It presents the capabilities of Native Solutions through service pages, a project portfolio and a consistent visual experience. The website is built around reusable content and components so its services and case studies can be maintained as the studio grows.',
    thumbnail: undefined,
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis', 'Vite'],
    overview: 'This is the studio\'s own digital presence. It presents the capabilities of Native Solutions through service pages, a project portfolio and a consistent visual experience. The website is built around reusable content and components so its services and case studies can be maintained as the studio grows.',
    keyFeatures: [
      'Responsive website and service detail pages',
      'Centralized content and publish-controlled portfolio',
      'Reusable project case-study pages',
      'Technology stack icons',
      'Navigation and reduced-motion support',
      'Frontend-ready project enquiry form',
    ],
    developmentApproach: 'React, TypeScript and Vite power the application, with Tailwind CSS, GSAP and Lenis contributing to the interface and motion. Shared typed content supports future manual updates.',
    businessObjectives: [
      'Make the studio\'s capabilities easy to understand.',
      'Showcase portfolio work with clear attribution and configurable publication.',
      'Create a foundation for a future connected project enquiry system.',
    ],
    challenges: 'A studio website has to demonstrate visual craft without sacrificing clarity, accessibility or usability. It also needs to keep genuine prior work distinct from agency client engagements.',
    solutions: 'The website combines routed service pages, a filterable portfolio, reusable case-study pages, responsive interface compositions and cinematic motion. The enquiry form is prepared for future backend integration, but it does not send submissions yet.',
    uxDesignApproach: 'The design combines an Arctic White and Titanium palette with Electric Blue accents, responsive layouts and restrained cinematic motion. The navigation and project filters help visitors explore the work and services.',
    projectType: 'internal',
    attribution: 'Native Solutions studio-owned digital experience.',
    liveUrl: 'https://native-solutions-react.vercel.app/',
    featured: false,
    isPublished: true,
    displayOrder: 22,
  },
]

projects.sort((a, b) => a.displayOrder - b.displayOrder)

export const getPublishedProjects = () =>
  projects.filter((project) => project.isPublished)

export const getProjectsByCategory = (category?: ProjectCategory) =>
  getPublishedProjects().filter((project) => !category || project.category === category)

export const getProjectBySlug = (slug: string) =>
  getPublishedProjects().find((project) => project.slug === slug)

export const getFeaturedProjects = () =>
  getPublishedProjects().filter((project) => project.featured).slice(0, 6)

export const getProjectCategories = () =>
  [...new Set(getPublishedProjects().map((project) => project.category))]

export const getProjectTypeLabel = (type: ProjectType) => {
  const labels: Record<ProjectType, string> = {
    personal: 'Independent project',
    professional: 'Professional work · personal portfolio',
    internal: 'Studio project',
  }
  return labels[type]
}

export const getRelatedProjects = (project: Project, limit = 2) => {
  const otherProjects = getPublishedProjects().filter((item) => item.slug !== project.slug)
  const sameCategory = otherProjects.filter((item) => item.category === project.category)
  const otherCategories = otherProjects.filter((item) => item.category !== project.category)
  return [...sameCategory, ...otherCategories].slice(0, limit)
}

export const getNextProject = (project: Project) => {
  const publishedProjects = getPublishedProjects()
  const index = publishedProjects.findIndex((item) => item.id === project.id)
  if (index < 0 || publishedProjects.length < 2) return undefined
  return publishedProjects[(index + 1) % publishedProjects.length]
}
