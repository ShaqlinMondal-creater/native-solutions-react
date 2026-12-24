import { CodeXml } from 'lucide-react'
import { getTechnology } from '../data/technologies'

type TechnologyIconProps = {
  name: string
}

function TechnologyIcon({ name }: TechnologyIconProps) {
  const technology = getTechnology(name)

  return (
    <span className="technology-icon-item">
      <span aria-hidden="true" className="technology-icon-mark">
        {technology?.icon ? (
          <img alt="" decoding="async" loading="lazy" src={technology.icon} />
        ) : (
          <CodeXml aria-hidden="true" size={18} strokeWidth={1.6} />
        )}
      </span>
      <span className="technology-icon-name">{technology?.name ?? name}</span>
    </span>
  )
}

export default TechnologyIcon
