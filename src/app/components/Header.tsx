import Image from 'next/image'

/** Het Vindoe-logo (bijgesneden), gebruikt in de vaste balk bovenaan. */
export default function Header({ className = '' }: { className?: string }) {
  return (
    <Image
      src="/vindoe-logo-crop.png"
      alt="Vindoe"
      width={300}
      height={204}
      priority
      unoptimized
      style={{ height: 48, width: 'auto' }}
      className={`shrink-0 ${className}`}
    />
  )
}
