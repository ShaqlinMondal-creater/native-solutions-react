export type Technology = {
  name: string
  icon?: string
  showOnHome?: boolean
}

// Brand SVGs come from Simple Icons; technology names remain their owners' marks.
export const technologyCatalog: Technology[] = [
  { name: 'React', icon: '/technologies/react.svg', showOnHome: true },
  { name: 'Laravel', icon: '/technologies/laravel.svg', showOnHome: true },
  { name: 'PHP', icon: '/technologies/php.svg', showOnHome: true },
  { name: 'JavaScript', icon: '/technologies/javascript.svg', showOnHome: true },
  { name: 'TypeScript', icon: '/technologies/typescript.svg', showOnHome: true },
  { name: 'HTML5', icon: '/technologies/html5.svg', showOnHome: true },
  { name: 'CSS3', icon: '/technologies/css.svg', showOnHome: true },
  { name: 'Tailwind CSS', icon: '/technologies/tailwindcss.svg', showOnHome: true },
  { name: 'MySQL', icon: '/technologies/mysql.svg', showOnHome: true },
  { name: 'Git', icon: '/technologies/git.svg', showOnHome: true },
  { name: 'GitHub', icon: '/technologies/github.svg', showOnHome: true },
  { name: 'Vite', icon: '/technologies/vite.svg', showOnHome: true },
  { name: 'WordPress', icon: '/technologies/wordpress.svg' },
  { name: 'Razorpay', icon: '/technologies/razorpay.svg' },
  { name: 'Node.js', icon: '/technologies/nodedotjs.svg' },
  { name: 'Express', icon: '/technologies/express.svg' },
  { name: 'MongoDB', icon: '/technologies/mongodb.svg' },
  { name: 'GSAP', icon: '/technologies/gsap.svg' },
  { name: 'Lenis' },
  { name: 'REST API' },
]

const normalizeName = (name: string) => name.trim().replace(/\s+/g, ' ').toLowerCase()
const technologiesByName = new Map<string, Technology>(
  technologyCatalog.map((technology): [string, Technology] => [
    normalizeName(technology.name),
    technology,
  ]),
)

export const homepageTechnologies = technologyCatalog.filter(
  (technology) => technology.showOnHome,
)

export const getTechnology = (name: string) =>
  technologiesByName.get(normalizeName(name))
