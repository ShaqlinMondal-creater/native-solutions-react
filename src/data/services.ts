export type Service = {
  slug: string
  number: string
  icon: 'code' | 'layers' | 'commerce' | 'blocks' | 'database' | 'api' | 'design' | 'automation'
  title: string
  summary: string
  description: string
  deliverables: string[]
  benefits: string[]
  technologies: string[]
}

export const services: Service[] = [
  {
    slug: 'custom-software-development',
    number: '01',
    icon: 'code',
    title: 'Custom Software Development',
    summary: 'Purpose-built software shaped around the way your business needs to work.',
    description:
      'When off-the-shelf tools do not fit, we turn your operating needs into focused software. We define the right scope, model the workflows, and build a maintainable product around the people who use it.',
    deliverables: ['Product and workflow discovery', 'Application architecture', 'Responsive product interfaces', 'Testing and release support'],
    benefits: ['Fit software to real operating needs', 'Reduce workarounds across disconnected tools', 'Keep a clear path for future changes'],
    technologies: ['React', 'TypeScript', 'REST APIs', 'Laravel-ready integration'],
  },
  {
    slug: 'web-application-development',
    number: '02',
    icon: 'layers',
    title: 'Web Application Development',
    summary: 'Fast, reliable web applications designed for real people and real use.',
    description:
      'We build browser-based products with clear information architecture, accessible interaction patterns, and responsive interfaces that work across devices.',
    deliverables: ['User flows and interface architecture', 'Reusable frontend components', 'API integration', 'Quality and accessibility checks'],
    benefits: ['Give customers and teams a clear digital workflow', 'Reach users without a platform-specific install', 'Improve the product iteratively'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
  },
  {
    slug: 'ecommerce-solutions',
    number: '03',
    icon: 'commerce',
    title: 'E-commerce Solutions',
    summary: 'Flexible digital storefronts that make it easier to manage and grow.',
    description:
      'We create commerce experiences that keep product discovery, content, and checkout connected. The implementation is shaped around the catalog, operations, and customer journey.',
    deliverables: ['Storefront structure and responsive design', 'Catalog and product detail experiences', 'Checkout and payment-provider integration', 'Commerce operations handoff'],
    benefits: ['Make products easier to find and understand', 'Keep the purchase path clear on mobile and desktop', 'Connect the storefront to existing operations'],
    technologies: ['Responsive web standards', 'Commerce APIs', 'Payment integrations', 'REST APIs'],
  },
  {
    slug: 'saas-development',
    number: '04',
    icon: 'blocks',
    title: 'SaaS Development',
    summary: 'From early product thinking to robust software-as-a-service platforms.',
    description:
      'We help shape SaaS products from their first useful workflow through a dependable web experience, focusing on usability, clear product boundaries, and a codebase ready to evolve.',
    deliverables: ['Product scope and feature definition', 'Account and workspace experiences', 'Core application workflows', 'Release-ready frontend and API integration'],
    benefits: ['Turn a product idea into a testable experience', 'Keep the first release focused', 'Create a foundation for measured iteration'],
    technologies: ['React', 'TypeScript', 'REST APIs', 'Accessible interface patterns'],
  },
  {
    slug: 'business-management-systems',
    number: '05',
    icon: 'database',
    title: 'Business Management Systems',
    summary: 'Connected tools that bring essential workflows into clearer view.',
    description:
      'We design internal systems around how information moves through a business, bringing key tasks into a more consistent and visible workflow.',
    deliverables: ['Workflow and role mapping', 'Operational dashboards', 'Data-entry and review interfaces', 'Integration planning'],
    benefits: ['Make important work easier to follow', 'Reduce repeated manual handoffs', 'Give teams a consistent source of operational context'],
    technologies: ['React', 'TypeScript', 'REST APIs', 'Relational data modeling'],
  },
  {
    slug: 'api-backend-development',
    number: '06',
    icon: 'api',
    title: 'API & Backend Development',
    summary: 'Secure foundations and dependable integrations for digital products.',
    description:
      'We plan the interfaces between a product and its data, services, and external systems so the frontend and backend can evolve without fragile coupling.',
    deliverables: ['API contracts and integration mapping', 'Backend service implementation', 'Data and validation flows', 'Technical documentation'],
    benefits: ['Connect systems through explicit interfaces', 'Keep product logic easier to maintain', 'Prepare integrations for future expansion'],
    technologies: ['REST APIs', 'Laravel integration', 'TypeScript', 'Relational data modeling'],
  },
  {
    slug: 'ui-ux-design',
    number: '07',
    icon: 'design',
    title: 'UI/UX Design',
    summary: 'Clear, considered interfaces that turn complex tasks into simple flows.',
    description:
      'We bring structure to digital experiences through research-informed flows, deliberate visual hierarchy, and reusable interface patterns that support the work people need to do.',
    deliverables: ['Information architecture', 'User journeys and wireframes', 'Visual interface direction', 'Component and handoff guidance'],
    benefits: ['Make key actions easier to understand', 'Bring consistency to the product experience', 'Resolve usability questions before implementation'],
    technologies: ['Responsive layouts', 'Design systems', 'Accessible interface patterns', 'Interactive prototyping'],
  },
  {
    slug: 'automation-integration',
    number: '08',
    icon: 'automation',
    title: 'Automation & Integration',
    summary: 'Reduce repetitive work by connecting the systems you already rely on.',
    description:
      'We identify dependable opportunities to connect existing tools, validate the information exchanged, and make automated steps visible to the people responsible for them.',
    deliverables: ['Integration and process mapping', 'Service-to-service API connections', 'Validation and exception flows', 'Operational documentation'],
    benefits: ['Reduce avoidable re-entry between tools', 'Make handoffs more consistent', 'Keep exceptions visible rather than hidden'],
    technologies: ['REST APIs', 'Webhook patterns', 'TypeScript', 'System integration'],
  },
]

export const getServiceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug)
