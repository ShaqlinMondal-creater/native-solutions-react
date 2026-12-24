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
    summary: 'Software built around your business workflows, people and requirements.',
    description:
      'When existing software does not fit the way your business works, a custom application can bring your processes, information and users into a more useful system. We define the requirements, design the workflows and build maintainable software that can evolve with your needs.',
    deliverables: [
      'Requirements and workflow mapping',
      'Application structure and database design',
      'Role-based interfaces and business logic',
      'Frontend and backend development',
      'Testing, deployment and technical handover',
    ],
    benefits: [
      'Fit the software to your actual operating needs',
      'Bring disconnected tasks into a clearer workflow',
      'Reduce repeated data entry where practical',
      'Make future changes easier to plan',
    ],
    technologies: ['Laravel', 'PHP', 'React', 'TypeScript', 'MySQL', 'REST API'],
  },
  {
    slug: 'web-application-development',
    number: '02',
    icon: 'layers',
    title: 'Web Application Development',
    summary: 'Responsive websites, portals and applications with a clear user experience and connected backend.',
    description:
      'We develop browser-based experiences ranging from business websites to interactive web applications. Clear navigation, reusable React components, responsive interfaces and API integration help turn a product idea into something people can use across devices.',
    deliverables: [
      'Page structure, user flows and responsive layouts',
      'Reusable frontend components and application states',
      'Backend/API connection where required',
      'Form, navigation and accessibility checks',
      'Deployment and handover',
    ],
    benefits: [
      'Reach users through the web without a platform-specific install',
      'Make key interactions easier to understand',
      'Keep interface patterns consistent across pages',
      'Support incremental releases and improvements',
    ],
    technologies: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Laravel', 'REST API'],
  },
  {
    slug: 'ecommerce-solutions',
    number: '03',
    icon: 'commerce',
    title: 'E-commerce Solutions',
    summary: 'Digital storefronts, product catalogues and commerce systems designed around buying and managing products.',
    description:
      'We build commerce solutions for product discovery, product details and store operations. Depending on the agreed scope, we can connect payments, shipping and administrative workflows so the customer experience and business processes work together.',
    deliverables: [
      'Storefront and product catalogue experiences',
      'Product and category management interfaces',
      'Cart and checkout flows where required',
      'Payment and shipping integrations where supported',
      'Order administration and deployment guidance',
    ],
    benefits: [
      'Make products easier to discover and compare',
      'Provide a clear purchase journey on mobile and desktop',
      'Connect store activity to day-to-day operations',
      'Adapt the experience to the business model',
    ],
    technologies: ['Laravel', 'React', 'MySQL', 'REST API', 'Razorpay', 'WordPress'],
  },
  {
    slug: 'saas-development',
    number: '04',
    icon: 'blocks',
    title: 'SaaS Development',
    summary: 'Build subscription-based web products with focused workflows, user accounts and administrative tools.',
    description:
      'We help shape a SaaS idea into a practical web product, from a focused first release to additional workflows. Product roles, tenant or account boundaries, billing requirements and the underlying API are planned together according to the business model.',
    deliverables: [
      'Product scope and first-release roadmap',
      'Account, workspace and role-based experiences',
      'Core product workflows and admin tools',
      'Subscription and payment integration where required',
      'Backend, frontend and release testing',
    ],
    benefits: [
      'Validate a focused product without unnecessary complexity',
      'Organize functionality around user roles',
      'Prepare a maintainable foundation for future features',
      'Keep product growth grounded in user needs',
    ],
    technologies: ['React', 'Laravel', 'MySQL', 'REST API', 'Razorpay'],
  },
  {
    slug: 'business-management-systems',
    number: '05',
    icon: 'database',
    title: 'Business Management Systems',
    summary: 'Internal software for managing records, teams, documents and day-to-day operations.',
    description:
      'We develop operational tools for businesses and institutions, including administration panels, dashboards and document-oriented workflows. The system is shaped around the information teams need, the actions they perform and the permissions appropriate to their roles.',
    deliverables: [
      'Workflow, data and user-role mapping',
      'Administrative panels and operational dashboards',
      'Data entry, search and record management',
      'Quotation, order or reporting workflows as required',
      'Integration and handover guidance',
    ],
    benefits: [
      'Make daily operations easier to follow',
      'Keep important records in a more consistent structure',
      'Give users a workflow suited to their responsibilities',
      'Reduce avoidable manual handoffs',
    ],
    technologies: ['Laravel', 'PHP', 'React', 'MySQL', 'REST API'],
  },
  {
    slug: 'api-backend-development',
    number: '06',
    icon: 'api',
    title: 'API & Backend Development',
    summary: 'Laravel REST APIs, relational databases and backend integrations built around your application.',
    description:
      'We build the application layer behind modern websites and web products. From database design and authentication to validated API requests and third-party integrations, we aim for explicit interfaces and business logic that are easier to maintain.',
    deliverables: [
      'API contracts and data modelling',
      'Laravel backend services and REST endpoints',
      'Authentication, authorization and validation as scoped',
      'Third-party integrations and error handling',
      'API documentation and testing',
    ],
    benefits: [
      'Connect frontend applications to consistent data',
      'Keep business logic separate from interface concerns',
      'Make integrations easier to understand and extend',
      'Prepare for future application requirements',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'REST API', 'JavaScript'],
  },
  {
    slug: 'ui-ux-design',
    number: '07',
    icon: 'design',
    title: 'UI/UX Design',
    summary: 'Clear interface design, practical user flows and responsive digital experiences.',
    description:
      'We design interfaces around what people need to see, understand and do. From information architecture and wireframes to a consistent visual system, our approach connects the design to an implementable product instead of treating it as decoration.',
    deliverables: [
      'Information architecture and user-flow mapping',
      'Wireframes and screen layouts',
      'Visual direction and reusable interface patterns',
      'Responsive design and interaction guidance',
      'Developer-ready design handover',
    ],
    benefits: [
      'Clarify key actions and reduce unnecessary complexity',
      'Keep navigation and component behavior consistent',
      'Address usability questions before costly implementation',
      'Establish a visual identity that supports the product',
    ],
    technologies: ['Responsive layouts', 'Design systems', 'Accessible interface patterns', 'Interactive prototyping'],
  },
  {
    slug: 'automation-integration',
    number: '08',
    icon: 'automation',
    title: 'Automation & Integration',
    summary: 'Connect business systems and automate selected repetitive workflows through APIs and webhooks.',
    description:
      'We identify where tools can exchange information or where a repeatable task can be simplified. Integrations are scoped around the available APIs, data permissions, validation and the people responsible for handling exceptions.',
    deliverables: [
      'Workflow and integration mapping',
      'API and webhook connections where available',
      'Data mapping, transformation and validation',
      'Error and exception handling',
      'Integration documentation and handover',
    ],
    benefits: [
      'Reduce avoidable re-entry across tools',
      'Create more consistent information handoffs',
      'Make failures and exceptions visible',
      'Preserve human review where it matters',
    ],
    technologies: ['REST API', 'Laravel', 'JavaScript', 'webhook patterns', 'system integration'],
  },
]

export const getServiceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug)
