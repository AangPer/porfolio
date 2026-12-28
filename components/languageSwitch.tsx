import Link from 'next/link'
import { useRouter } from 'next/router'
import { localePath } from '@/lib/pageUrls'
import { useLocale, useT } from '@/lib/useT'

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' }
] as const

/** pages/_document.tsx reads it to open the home page in the chosen language */
const remember = (code: string) => {
  try {
    localStorage.setItem('language', code)
  } catch {
    // Storage can be blocked; the link still works
  }
}

export default function LanguageSwitch({
  color,
  accent
}: {
  color: string
  accent: string
}) {
  const { asPath, pathname } = useRouter()
  // The error page has no version of its own in each language. The server never
  // sees the hash, so it stays out of the link.
  const page = pathname === '/_error' ? '/' : asPath.split('#')[0]
  const locale = useLocale()
  const t = useT()

  return (
    <ul
      aria-label={t('Language')}
      style={{ color }}
      className="flex font-titillium text-lg transition-colors duration-1000"
    >
      {languages.map(({ code, name }) => (
        <li key={code}>
          <Link
            href={localePath(code, page)}
            scroll={false}
            lang={code}
            hrefLang={code}
            aria-label={name}
            aria-current={code === locale ? 'true' : undefined}
            onClick={() => remember(code)}
            className="group flex size-11 items-center justify-center uppercase opacity-70 transition-opacity duration-200 hover:opacity-100 aria-[current=true]:font-bold aria-[current=true]:opacity-100"
          >
            <span
              style={{ borderColor: accent }}
              className="border-b-3 group-not-aria-[current=true]:border-transparent!"
            >
              {code}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
