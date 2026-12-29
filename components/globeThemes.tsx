import type { ReactNode } from 'react'
import Image from 'next/image'
import { asset } from '@/lib/asset'
import OrbArt from './svg/OrbArt'

export type GlobeTheme = {
  /** Horizontal place, as a transform relative to the page container */
  position: string
  scale: string
  vortex: {
    base: string
    accent: string
    /** Degrees away from a face-on view */
    tilt: number
    opacity: number
    planetHiddenOnSmall?: boolean
  }
  circleBackground: string
  circleShadow: string
  circleBorder: string
  circleContent?: ReactNode
  /** CSS filter for the animated logo, whose own planet is green */
  logoFilter?: string
  logoColor: string
  textLogoColor: string
}

const glow = (rgb: string) =>
  `0 0 118px rgba(${rgb}, 0.65), 0 0 59px rgba(${rgb}, 0.49), 0 0 23px rgba(${rgb}, 0.36)`

// Cut out, so the planet's own colour is the backdrop, lit from above
const portrait = (
  <div className="relative size-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_35%,rgb(255_255_255/0.3),transparent_55%,rgb(0_0_0/0.22))]">
    <Image
      src={asset('/images/portrait.webp')}
      alt="Angel Peralta"
      fill
      sizes="468px"
      preload
      className="object-cover"
    />
  </div>
)

const home: GlobeTheme = {
  position: 'translate-x-[calc(50cqw-50%)]',
  scale: 'scale-100',
  vortex: { base: '#FFFFFF', accent: '#40F290', tilt: 62, opacity: 0.9 },
  circleBackground: 'bg-green-ap',
  circleShadow:
    '0 -1.559999942779541px 118.55999755859375px 0 rgba(116, 252, 123, 0.65), 0 -0.78076171875px 59.337886810302734px 0 rgba(116, 252, 123, 0.49), 0 -0.470294326543808px 35.742366790771484px 0 rgba(116, 252, 123, 0.42), 0 -0.30138924717903137px 22.905582427978516px 0 rgba(116, 252, 123, 0.37), 0 -0.19533619284629822px 14.845551490783691px 0 rgba(116, 252, 123, 0.32), 0 -0.12296193838119507px 9.345107078552246px 0 rgba(116, 252, 123, 0.28), 0 -0.07064928114414215px 5.369344711303711px 0 rgba(116, 252, 123, 0.23), 0 -0.03109457530081272px 2.363187789916992px 0 rgba(116, 252, 123, 0.16)',
  circleBorder: 'border-[6px] border-white',
  logoColor: '#40F290',
  textLogoColor: 'white'
}

const about: GlobeTheme = {
  position:
    'stacked:-translate-y-[24svh] stacked:translate-x-[calc(50cqw-50%)] stacked:scale-70',
  scale: 'scale-[14]',
  // The portrait uses a flatter view so the orbits don't cross the face
  vortex: { base: '#0C0C0C', accent: '#4A75E2', tilt: 26, opacity: 0.7 },
  circleBackground: 'bg-blue-ap',
  circleShadow: 'none',
  circleBorder: 'border-[6px] border-gray-200',
  circleContent: portrait,
  logoColor: '#4A75E2',
  textLogoColor: 'black'
}

const work: GlobeTheme = {
  ...about,
  position: '-translate-x-1/2 max-lg:opacity-0',
  vortex: {
    base: '#0C0C0C',
    accent: '#7C3AED',
    tilt: 58,
    opacity: 0.6,
    planetHiddenOnSmall: true
  },
  circleBackground: 'bg-violet-ap',
  circleContent: <OrbArt briefcase />,
  logoColor: '#7C3AED'
}

// The current project's colour, set by setProjectAccent
const project = 'var(--project-accent, #FBB01A)'

const portfolio: GlobeTheme = {
  ...home,
  // The explorer page draws the project number on top of it
  position: 'translate-x-0 max-lg:opacity-0',
  vortex: {
    base: '#FFFFFF',
    accent: '#FBB01A',
    tilt: 66,
    opacity: 0.75,
    planetHiddenOnSmall: true
  },
  circleBackground: 'bg-(--project-accent,#fbb01a)',
  circleShadow: `0 0 118px color-mix(in srgb, ${project} 60%, transparent), 0 0 40px color-mix(in srgb, ${project} 45%, transparent)`,
  circleContent: <OrbArt />,
  logoColor: project
}

const projectDetail: GlobeTheme = {
  ...portfolio,
  position: 'translate-x-[calc(100cqw-50%)] max-lg:opacity-0',
  vortex: { ...portfolio.vortex, opacity: 0.5 }
}

const social: GlobeTheme = {
  ...home,
  vortex: { base: '#FFFFFF', accent: '#FF5C7A', tilt: 26, opacity: 0.9 },
  circleBackground: 'bg-coral-ap',
  circleShadow: glow('255, 92, 122'),
  logoFilter: 'url(#coral-logo)',
  logoColor: '#FF5C7A'
}

const themes: Record<string, GlobeTheme> = {
  '/about': about,
  '/work': work,
  '/portfolio': portfolio,
  '/portfolio/[slug]': projectDetail,
  '/social': social
}

export const getGlobeTheme = (pathname: string) => themes[pathname] ?? home
