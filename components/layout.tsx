import { useRouter } from 'next/router'
import { useGlobeUI } from './contexts/GlobeContext'
import { useEffect, useState } from 'react'
import Globe from './globe'
import Logo from './svg/Logo'
import Link from 'next/link'

interface LayoutProps {
  children: React.ReactNode
}
export default function Layout({ children }: LayoutProps) {
  const {
    position,
    background,
    circleBackground,
    circleShadow,
    circleBorder,
    vortexColor,
    scale,
    circleContent,
    textLogoColor,
    logoColor
  } = useGlobeUI()
  const router = useRouter()

  useEffect(() => {
    const handleBodyStyle = () => {
      document.body.style.overflow = router.pathname === '/' ? 'hidden' : 'auto'
    }

    handleBodyStyle()
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [router.pathname])

  return (
    <main className="relative flex">
      <nav
        className={`fixed left-0 top-14 z-50 flex w-full px-4 transition-all duration-1000`}
      >
        <div className="mx-auto flex h-full w-full max-w-7xl">
          <Link href={'/'}>
            <Logo textLogoColor={textLogoColor} logoColor={logoColor} />
          </Link>
        </div>
      </nav>
      {children}
      <Globe
        position={position}
        background={background}
        circleBackground={circleBackground}
        circleShadow={circleShadow}
        circleBorder={circleBorder}
        vortexColor={vortexColor}
        scale={scale}
        circleContent={circleContent}
      />
    </main>
  )
}
