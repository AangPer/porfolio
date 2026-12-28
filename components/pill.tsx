import Link from './localeLink'

interface PillProps {
  href: string
  label: string
  /** Position and entrance animation classes */
  className: string
  /** Glow colour on hover, e.g. group-hover:bg-green-ap */
  glow?: string
}

export default function Pill({
  href,
  label,
  className,
  glow = 'group-hover:bg-green-ap'
}: PillProps) {
  const isWeb = href.startsWith('http')
  const layer = 'absolute inset-0 rounded-xl transition-colors duration-200'

  return (
    <Link
      href={href}
      target={isWeb ? '_blank' : undefined}
      rel={isWeb ? 'noopener noreferrer' : undefined}
      className={`group absolute flex max-w-max rounded-xl bg-white px-5 py-2.5 text-black transition-[scale] duration-150 ease-out animate-once active:scale-97 lg:px-6 lg:py-3 ${className}`}
    >
      <span className="z-10 font-titillium text-xl font-bold text-nowrap group-hover:text-white lg:text-2xl">
        {label}
      </span>
      <div className={`${layer} blur-md ${glow}`}></div>
      <div className={`${layer} blur-xl ${glow}`}></div>
      <div className={`${layer} group-hover:bg-black`}></div>
      <div className={`${layer} blur-xl ${glow}`}></div>
    </Link>
  )
}
