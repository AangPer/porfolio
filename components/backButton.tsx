import Image from 'next/image'
import { asset } from '@/lib/asset'
import { useT } from '@/lib/useT'
import Link from './localeLink'

interface BackButtonProps {
  href?: string
  className: string
}

export default function BackButton({ href = '/', className }: BackButtonProps) {
  const t = useT()
  return (
    <Link
      href={href}
      className={`fixed right-4 bottom-5 z-50 flex h-12 items-center justify-center gap-1 rounded-full px-5 font-titillium text-lg font-bold text-white transition-[scale] duration-150 ease-out hover:scale-103 active:scale-97 lg:right-10 lg:bottom-10 lg:h-16 lg:px-6 ${className}`}
    >
      <Image
        src={asset('/svg/fluent_arrow-left-24-filled.svg')}
        alt=""
        width={24}
        height={24}
      />
      {t('Back')}
    </Link>
  )
}
