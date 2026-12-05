import { getTechIcon } from '@/lib/techIcons'

type TechIconProps = {
  name: string
  /** Toon de naam naast het icoon */
  showLabel?: boolean
  /** Voor gebruik op een donkere achtergrond */
  dark?: boolean
}

export default function TechIcon({ name, showLabel = false, dark = false }: TechIconProps) {
  const icon = getTechIcon(name)

  // Geen icoon bekend: val terug op een tekst-tag
  if (!icon) {
    return (
      <span
        className={`px-3 text-xs font-medium ${
          dark
            ? 'rounded-lg bg-gray-100 py-2.5 text-gray-800'
            : 'rounded-full bg-gray-100 py-1 text-gray-600'
        }`}
      >
        {name}
      </span>
    )
  }

  return (
    <span
      title={name}
      className={`inline-flex items-center gap-2 rounded-lg ${
        showLabel ? 'px-3 py-1.5' : 'p-1.5'
      } ${dark ? 'bg-gray-100 text-gray-800' : 'bg-gray-100'}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={icon}
        alt={showLabel ? '' : name}
        className="h-6 w-6 object-contain"
        loading="lazy"
      />
      {showLabel && <span className="text-xs font-medium">{name}</span>}
    </span>
  )
}
