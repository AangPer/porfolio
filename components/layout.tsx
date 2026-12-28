import { useEffect, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useT } from '@/lib/useT'
import Globe from './globe'
import { getGlobeTheme } from './globeThemes'
import LanguageSwitch from './languageSwitch'
import Logo from './svg/Logo'

const lockedPages = ['/', '/social']

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useRouter()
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
