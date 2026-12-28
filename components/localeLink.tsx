import type { ComponentProps } from 'react'
import Link from 'next/link'
import { localePath } from '@/lib/pageUrls'
import { useLocale } from '@/lib/useT'

type LocaleLinkProps = ComponentProps<typeof Link> & { href: string }

/** Link that keeps the visitor in the language they are reading */
export default function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const locale = useLocale()
  return (
    <Link
      href={href.startsWith('/') ? localePath(locale, href) : href}
      {...props}
    />
  )
}
