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
  caseStudyDraft?: {
    status: 'editable-demo'
    objective: string
    challenge: string
    solution: string
    experience: string
    approach: string
    featureFocus?: string[]
  }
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
// project and place its assets in /public/projects. Thumbnail, cover, gallery,
// and video media are independent; categories, publication, featured status,
// and display order drive the public listings. Keep editable demo narratives
// clearly marked and verify factual details before replacing them with final copy.
export const projects: Project[] = [
  {
    id: 'liwaas',
    slug: 'liwaas',
    title: 'Liwaas',
    category: 'E-commerce',
    shortDescription: 'Fashion e-commerce platform with payments, shipping integration, and site configuration tools.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Explain how the storefront, payment, shipping, and site configuration fit the recorded fashion-commerce scope.',
      challenge: 'Available notes identify Razorpay and shipping integrations, but do not capture checkout rules or the original business constraints.',
      solution: 'The documented storefront includes Razorpay, shipping integration, and site configuration tools; specific purchase and admin flows remain to be verified.',
      experience: 'Product discovery and purchase are the relevant experience threads; exact responsive behavior should be checked against the live or archived screens.',
      approach: 'The recorded stack is Laravel, React, MySQL, and Razorpay. Shipping integration details should be added only when documented.',
    },
    detailedDescription:
      'Personal project: a fashion e-commerce platform with Razorpay, shipping integration, and an admin panel for site configuration.',
    thumbnail: '/projects/liwaas.webp',
    coverImage: '/projects/liwaas.webp',
    desktopScreenshot: '/projects/liwaas.webp',
    technologies: ['Laravel', 'React', 'MySQL', 'Razorpay'],
    overview:
      'A personal fashion commerce project bringing the storefront, payment flow, shipping integration, and site configuration into one platform.',
    keyFeatures: ['Razorpay payment integration', 'Shipping integration', 'Admin panel for site configuration'],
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
    shortDescription: 'Laravel e-commerce store; portfolio notes describe backend setup and a partial frontend contribution.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Present the Laravel commerce work while making the recorded contribution boundaries clear.',
      challenge: 'Portfolio notes mention backend setup and part of the frontend, but do not document the full project scope or ownership of other features.',
      solution: 'The recorded work covers backend setup and part of the frontend, giving the case study a clear contribution boundary without attributing undocumented features.',
      experience: 'Available storefront imagery can illustrate product discovery, but checkout and account flows are not confirmed in the notes.',
      approach: 'Laravel and MySQL are listed for the project; architecture beyond the documented backend setup and frontend contribution remains unspecified.',
      featureFocus: ['Laravel e-commerce foundation', 'Backend setup', 'Partial frontend contribution'],
    },
    detailedDescription: 'E-commerce store built in Laravel. Backend setup and part of the frontend.',
    thumbnail: '/projects/haneri.webp',
    coverImage: '/projects/haneri.webp',
    desktopScreenshot: '/projects/haneri.webp',
    technologies: ['Laravel', 'MySQL'],
    gallery: [{ src: '/projects/haneri-02.jpg', alt: 'Additional Haneri project screenshot' }],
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
    shortDescription: 'Multi-vendor marketplace.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Show how the marketplace concept is represented in the available project materials.',
      challenge: 'A multi-vendor product requires clear marketplace roles, while the original vendor, order, and payment rules are not recorded here.',
      solution: 'The available materials position Stockout as a multi-vendor marketplace using REST API and Razorpay; exact seller and buyer flows remain unconfirmed.',
      experience: 'The interface story can distinguish seller and customer needs, while specific permissions, order states, and navigation should be verified.',
      approach: 'The recorded stack lists Laravel, REST API, and Razorpay; implementation boundaries should remain limited to documented details.',
      featureFocus: ['Multi-vendor marketplace', 'REST API integration', 'Razorpay payment integration'],
    },
    thumbnail: '/projects/stockout.webp',
    coverImage: '/projects/stockout.webp',
    desktopScreenshot: '/projects/stockout.webp',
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
    isPublished: true,
    displayOrder: 3,
  },
  {
    id: 'anhussanally',
    slug: 'anhussanally',
    title: 'Anhussanally',
    category: 'WooCommerce',
    shortDescription: 'Product catalogue website for a business.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Present the business catalogue in a way that makes its product range straightforward to explore.',
      challenge: 'The portfolio record identifies a catalogue website but does not specify inventory, checkout, or catalogue-management behavior.',
      solution: 'The case study is centered on the recorded catalogue site; checkout and inventory functions remain unverified and are not presented as delivered features.',
      experience: 'The available imagery can anchor discussion of catalogue hierarchy and product browsing; further interaction details are not part of the project record.',
      approach: 'PHP is the technology listed in the portfolio. Framework, platform, and integration details remain unspecified.',
      featureFocus: ['Product catalogue presentation'],
    },
    thumbnail: '/projects/anhussanally.webp',
    coverImage: '/projects/anhussanally.webp',
    desktopScreenshot: '/projects/anhussanally.webp',
    technologies: ['PHP'],
    gallery: [
      { src: '/projects/anhussanally-01.jpg', alt: 'Anhussanally product catalogue screenshot 1' },
      { src: '/projects/anhussanally-02.jpg', alt: 'Anhussanally product catalogue screenshot 2' },
    ],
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
    shortDescription: 'Product catalogue website for a business.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Give the business catalogue a clear digital presentation using the project material available for Johar Traders.',
      challenge: 'The current portfolio notes confirm a product catalogue, but not its buying, stock, or administration workflows.',
      solution: 'The site is documented as a product catalogue; no purchasing or inventory tools are claimed without source evidence.',
      experience: 'The available project imagery provides context for product browsing, while specific interaction details remain unverified.',
      approach: 'PHP is the technology recorded for this project; framework and commerce-platform details are not documented here.',
      featureFocus: ['Product catalogue presentation'],
    },
    thumbnail: '/projects/johar.webp',
    coverImage: '/projects/johar.webp',
    desktopScreenshot: '/projects/johar.webp',
    technologies: ['PHP'],
    gallery: [
      { src: '/projects/johar-traders-01.jpg', alt: 'Johar Traders catalogue screenshot 1' },
      { src: '/projects/johar-traders-02.jpg', alt: 'Johar Traders catalogue screenshot 2' },
    ],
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
    shortDescription: 'Product catalogue website for a business.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Explain the catalogue experience and its role in the Sakberally business presence.',
      challenge: 'The source record is brief and does not establish whether the catalogue includes online purchasing or inventory tools.',
      solution: 'The case study stays with the catalogue pages in the project record; no online checkout or inventory features are asserted.',
      experience: 'The available screens can illustrate product presentation and navigation, with additional interaction details left unclaimed.',
      approach: 'The portfolio lists PHP; the framework and platform details remain unspecified.',
      featureFocus: ['Product catalogue presentation'],
    },
    thumbnail: '/projects/sakberally.webp',
    coverImage: '/projects/sakberally.webp',
    desktopScreenshot: '/projects/sakberally.webp',
    technologies: ['PHP'],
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
    shortDescription: 'Product catalogue website for a business.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Make the Frosty Business product catalogue easy to understand from its available project screens.',
      challenge: 'Portfolio notes identify the catalogue format but leave product-management and order-handling details unspecified.',
      solution: 'The documented scope is a product catalogue, with order and product-management behavior left open until confirmed.',
      experience: 'Project imagery provides a basis for discussing product presentation; any interactions beyond the recorded pages remain unverified.',
      approach: 'PHP is the recorded technology. Additional platform and integration details are not present in the portfolio notes.',
      featureFocus: ['Product catalogue presentation'],
    },
    thumbnail: '/projects/frosty.webp',
    coverImage: '/projects/frosty.webp',
    desktopScreenshot: '/projects/frosty.webp',
    technologies: ['PHP'],
    gallery: [
      { src: '/projects/frosty-business-01.jpg', alt: 'Frosty Business catalogue screenshot 1' },
      { src: '/projects/frosty-business-02.jpg', alt: 'Frosty Business catalogue screenshot 2' },
    ],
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
    shortDescription: 'Institution portal with student profiles, academic records, payment setup, and an online admission process.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Explain how student records, academic documents, payment setup, and admissions are represented in one school portal.',
      challenge: 'The recorded scope spans administrative and public-facing tasks, while role permissions and the exact payment flow need source verification.',
      solution: 'The recorded portal brings an admin panel, student records, academic documents, payment setup, and public admissions into one institution-focused experience.',
      experience: 'The experience separates school administration from the public admissions journey; roles and payment states remain subject to source verification.',
      approach: 'Laravel and MySQL are the documented technologies; integrations and data boundaries require project-level verification.',
    },
    detailedDescription:
      'Institution portal with an admin panel, student profiles, report cards, admit cards, payment setup, and a public admission process.',
    thumbnail: '/projects/saifee.webp',
    coverImage: '/projects/saifee.webp',
    desktopScreenshot: '/projects/saifee.webp',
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
    isPublished: true,
    displayOrder: 8,
  },
  {
    id: 'raj-interiors',
    slug: 'raj-interiors',
    title: 'Raj Interiors',
    category: 'Company site',
    shortDescription: 'Company site with services and contact flows.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Show how the site introduces Raj Interiors services and gives visitors a clear route to make contact.',
      challenge: 'The project is currently marked offline, so its original pages and contact behavior should be described only from archived material.',
      solution: 'The available project notes describe a company site with services and contact flows; the site is currently marked offline.',
      experience: 'Archived material can show service discovery and contact placement without implying current availability.',
      approach: 'PHP and Tailwind CSS are the listed technologies; the archived project record does not confirm additional implementation details.',
      featureFocus: ['Services information', 'Contact flows'],
    },
    thumbnail: '/projects/raj.webp',
    coverImage: '/projects/raj.webp',
    desktopScreenshot: '/projects/raj.webp',
    technologies: ['Tailwind CSS', 'PHP'],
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
    shortDescription: 'WordPress company site with services and contact flows.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Present the company and its services with a direct path to contact.',
      challenge: 'The source confirms a WordPress site and service/contact flows, but does not record content governance or plugin-level details.',
      solution: 'The documented WordPress site presents the company, its services, and contact flows; plugin and governance details are not recorded.',
      experience: 'The visitor path centers on service information and the contact route described in the portfolio record.',
      approach: 'WordPress is the documented platform; theme and integration details remain unspecified.',
      featureFocus: ['Company information', 'Services overview', 'Contact flows'],
    },
    thumbnail: '/projects/safetech-india.webp',
    coverImage: '/projects/safetech-india.webp',
    desktopScreenshot: '/projects/safetech-india.webp',
    technologies: ['WordPress'],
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
    shortDescription: 'WordPress company site with services and contact flows.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Clarify the company’s service offering and contact route through its WordPress site.',
      challenge: 'The site is marked offline; the available record does not confirm its former content structure or current replacement.',
      solution: 'The former WordPress site is documented around services and contact flows; its current availability is offline.',
      experience: 'Archived screens can show how service information and contact details were arranged, without implying current accessibility.',
      approach: 'WordPress is the recorded platform; no theme or plugin claims are included without project evidence.',
      featureFocus: ['Company information', 'Services overview', 'Contact flows'],
    },
    thumbnail: '/projects/safetech.webp',
    coverImage: '/projects/safetech.webp',
    desktopScreenshot: '/projects/safetech.webp',
    technologies: ['WordPress'],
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
    shortDescription: 'WordPress company site with services and contact flows.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Show how Fluidtech’s company information, services, and contact route come together on the site.',
      challenge: 'The portfolio notes establish the WordPress site and its service/contact focus, but not the original content or conversion goals.',
      solution: 'The documented WordPress site brings company information, service content, and contact flows together; no business results are asserted.',
      experience: 'The additional screenshot offers context for the service presentation and contact path visible in the site.',
      approach: 'WordPress is the listed platform; the available portfolio record does not detail custom themes or integrations.',
      featureFocus: ['WordPress company site', 'Services overview', 'Contact flows'],
    },
    thumbnail: '/projects/fluidtech.webp',
    coverImage: '/projects/fluidtech.webp',
    desktopScreenshot: '/projects/fluidtech.webp',
    technologies: ['WordPress'],
    gallery: [{ src: '/projects/fluidtech-01.jpg', alt: 'Fluidtech company site screenshot' }],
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
    shortDescription: 'Product catalogue website for a business.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Present Alamdar International’s catalogue clearly for visitors exploring its business offerings.',
      challenge: 'The portfolio record confirms a product catalogue but does not describe stock, order, or catalogue administration.',
      solution: 'The project is documented as a PHP product catalogue; purchasing and operations workflows are not claimed without evidence.',
      experience: 'The available imagery can illustrate the catalogue hierarchy and product information visible to visitors.',
      approach: 'PHP is the recorded technology; framework and platform details are not specified.',
      featureFocus: ['Product catalogue presentation'],
    },
    thumbnail: '/projects/alamdar.webp',
    coverImage: '/projects/alamdar.webp',
    desktopScreenshot: '/projects/alamdar.webp',
    technologies: ['PHP'],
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
    shortDescription: 'Product catalogue website for a power tools brand.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Make Supersteel’s power-tools catalogue legible as a focused brand and product experience.',
      challenge: 'The available record identifies the product category but does not document catalogue operations or purchase functionality.',
      solution: 'The available portfolio describes a power-tools catalogue; specific product operations and purchasing flows remain open for confirmation.',
      experience: 'The case study focuses on product discovery across the power-tools range, matching each detail to existing page captures.',
      approach: 'PHP is listed in the stack; platform and integrations remain unspecified.',
      featureFocus: ['Power-tools product catalogue'],
    },
    thumbnail: '/projects/supersteel.webp',
    coverImage: '/projects/supersteel.webp',
    desktopScreenshot: '/projects/supersteel.webp',
    technologies: ['PHP'],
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
    shortDescription: 'Company website.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Give Taraktube a clear company presence through the website documented in the portfolio.',
      challenge: 'The source record names a company website but does not describe its page set, service content, or enquiry flow.',
      solution: 'The portfolio identifies a company website, and the available screen anchors a concise presentation of its digital presence.',
      experience: 'The project record does not establish a page set or enquiry flow, so the interface description stays with visible content.',
      approach: 'PHP is the listed technology; framework and functional details are not in the current record.',
      featureFocus: ['Company website presentation'],
    },
    thumbnail: '/projects/taraktube.webp',
    coverImage: '/projects/taraktube.webp',
    desktopScreenshot: '/projects/taraktube.webp',
    technologies: ['PHP'],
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
    shortDescription: 'Company website with services and contact pages.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Present Topgrip’s services and make the company’s contact information straightforward to reach.',
      challenge: 'The source confirms service and contact pages but does not document the original content strategy or enquiry handling.',
      solution: 'The recorded company site presents services alongside contact pages; no conversion outcomes are stated.',
      experience: 'The visitor journey runs from services information to the contact page shown in the project material.',
      approach: 'PHP is the documented stack; the portfolio does not specify framework or CMS details.',
      featureFocus: ['Services pages', 'Contact page'],
    },
    thumbnail: '/projects/topgrip.webp',
    coverImage: '/projects/topgrip.webp',
    desktopScreenshot: '/projects/topgrip.webp',
    technologies: ['PHP'],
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
    shortDescription: 'Company website with services and contact pages.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Make TBL Industrial’s service information and contact route clear in its company website.',
      challenge: 'Portfolio notes identify service and contact pages but do not record page-specific content or enquiry handling.',
      solution: 'The documented company site presents services and contact pages; operational details are not included in the portfolio record.',
      experience: 'The available site image shows the information hierarchy and the path to contact details.',
      approach: 'PHP is the listed technology; the project category does not establish a CMS, framework, or integration.',
      featureFocus: ['Services pages', 'Contact page'],
    },
    thumbnail: '/projects/tbl.webp',
    coverImage: '/projects/tbl.webp',
    desktopScreenshot: '/projects/tbl.webp',
    technologies: ['PHP'],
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
    shortDescription: 'Quotation management SaaS with admin and seller panels, subscription access, and Razorpay.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Tell the story of quotation work across the documented admin and seller panels.',
      challenge: 'The product combines seller-managed products, customers, quotations, subscriptions, and payment access; exact plan rules need confirmation.',
      solution: 'The documented product combines admin and seller panels, subscription-based access, seller-managed records, quotation management, and Razorpay.',
      experience: 'The quotation journey is distinct from administration, with subscription access forming a separate product layer.',
      approach: 'React, Laravel, MySQL, and Razorpay are the technologies listed; implementation boundaries and results are not elaborated in the available record.',
    },
    detailedDescription:
      'Personal SaaS: quotation management with admin and seller panels, subscription-based access, and Razorpay. Each seller manages their own products, customers, and quotations.',
    thumbnail: '/projects/smartquote.webp',
    coverImage: '/projects/smartquote.webp',
    desktopScreenshot: '/projects/smartquote.webp',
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
    isPublished: true,
    displayOrder: 18,
  },
  {
    id: 'bhuribhoj',
    slug: 'bhuribhoj',
    title: 'BhuriBhoj',
    category: 'SaaS',
    shortDescription: 'Mess management SaaS with role-specific panels and subscriptions for each mess.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Explain how the documented mess-management roles and per-mess subscriptions shape the product.',
      challenge: 'The record identifies admin, president, manager, and member panels, but does not specify permission rules or subscription lifecycle behavior.',
      solution: 'The recorded SaaS organizes mess management around admin, president, manager, and member panels with a subscription for each mess.',
      experience: 'Role-specific screens provide the product structure; permissions and billing lifecycle details remain unverified.',
      approach: 'React, Laravel, MySQL, and Razorpay are listed in the project stack; no scale or outcomes are claimed.',
    },
    detailedDescription:
      'Personal SaaS: mess management with admin, president, manager, and member panels, and a subscription for each mess.',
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
    overview:
      'A personal SaaS project for mess management, organized around admin, president, manager, and member roles.',
    keyFeatures: [
      'Admin, president, manager, and member panels',
      'Subscription for each mess',
    ],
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
    shortDescription: 'Admin panels for quotation, sales order, and sales invoice generation.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Show the documented business-document workflows across quotations, sales orders, and invoices.',
      challenge: 'These panels support related document types, while the available notes do not identify their precise validation or approval rules.',
      solution: 'The documented panels cover quotation, sales order, and sales invoice generation; internal rules remain private.',
      experience: 'Screens can be grouped around each business-document task, exposing only material cleared for public use.',
      approach: 'React, Laravel, and MySQL appear in the portfolio stack; the private project’s implementation details remain limited.',
      featureFocus: ['Quotation generation', 'Sales order generation', 'Sales invoice generation'],
    },
    detailedDescription:
      'Professional work building admin panels for quotation, sales order, and sales invoice generation for businesses.',
    thumbnail: undefined,
    technologies: ['React', 'Laravel', 'MySQL'],
    overview:
      'A set of business-facing admin panels for preparing quotations, sales orders, and sales invoices.',
    keyFeatures: ['Quotation generation', 'Sales order generation', 'Sales invoice generation'],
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
    shortDescription: 'Personal task management system.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Introduce the personal task-management concept without exposing private project details.',
      challenge: 'The record identifies a task-management system but does not document its feature scope, so a detailed public narrative would be speculative.',
      solution: 'The public story remains intentionally high-level because the project is private and its detailed feature scope is not recorded.',
      experience: 'Only approved interface captures belong in the public case study; the project record does not establish specific interactions.',
      approach: 'The listed stack is React, Node.js, Express, and MongoDB; architecture stays private unless approved.',
      featureFocus: ['Personal task-management system'],
    },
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
    isPublished: true,
    displayOrder: 21,
    availability: 'private',
  },
  {
    id: 'native-solutions-website',
    slug: 'native-solutions-website',
    title: 'Native Solutions Website',
    category: 'Digital experience',
    shortDescription: 'Responsive digital presence for Native Solutions and its engineering services.',
    caseStudyDraft: {
      status: 'editable-demo',
      objective: 'Explain how the studio website connects its services, selected work, and project enquiry path.',
      challenge: 'The site needs to present an agency offering clearly while keeping portfolio attribution and enquiry expectations transparent.',
      solution: 'The current site connects the agency’s services, selected project work, and enquiry route through reusable pages and shared content data.',
      experience: 'Responsive layouts, reduced-motion support, and accessible navigation shape the experience; the enquiry form remains frontend-only.',
      approach: 'The project uses React, TypeScript, Tailwind CSS, GSAP, Lenis, and Vite; enquiry submission is not connected to a backend.',
    },
    detailedDescription:
      'The studio’s own responsive website, built with React and TypeScript to present its services, project work, and enquiry experience.',
    thumbnail: undefined,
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

export const getProjectPosition = (project: Project) =>
  getPublishedProjects().findIndex((item) => item.id === project.id) + 1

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
