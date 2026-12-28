import { useEffect, type ReactNode } from 'react'
import { useRouter } from 'next/router'
import { localePath } from '@/lib/pageUrls'
import { useLocale, useT } from '@/lib/useT'
import Globe from './globe'
import { getGlobeTheme } from './globeThemes'
import LanguageSwitch from './languageSwitch'
import Link from './localeLink'
import Logo from './svg/Logo'

const lockedPages = ['/', '/social']

export default function Layout({ children }: { children: ReactNode }) {
  // Pages look the same in both languages
  const pathname = localePath('en', useRouter().pathname)
  const locale = useLocale()
  const t = useT()
  const theme = getGlobeTheme(pathname)

  useEffect(() => {
    document.body.style.overflow = lockedPages.includes(pathname)
      ? 'hidden'
      : 'auto'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [pathname])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <main className="relative flex overflow-x-clip">
      <nav className="absolute top-6 left-0 z-50 flex w-full px-4 lg:top-14">
        <div className="mx-auto flex h-full w-full max-w-7xl items-start justify-between">
          <Link href="/" aria-label={t('Angel Peralta, home')}>
            <Logo
              textLogoColor={theme.textLogoColor}
              logoColor={theme.logoColor}
            />
          </Link>
          <LanguageSwitch
            color={theme.textLogoColor}
            accent={theme.logoColor}
          />
        </div>
      </nav>
      {children}
      <Globe theme={theme} />
    </main>
  )
}
