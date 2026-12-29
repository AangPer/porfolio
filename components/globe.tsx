import { useRef } from 'react'
import dynamic from 'next/dynamic'
import { useRive, Layout, Fit, Alignment } from '@rive-app/react-canvas'
import { asset } from '@/lib/asset'
import type { GlobeTheme } from './globeThemes'

// Three.js loads on its own, so it never delays the page content
const VortexScene = dynamic(() => import('./vortexScene'), { ssr: false })

const Globe = ({ theme }: { theme: GlobeTheme }) => {
  const {
    position,
    scale,
    circleBackground,
    circleShadow,
    circleBorder,
    circleContent,
    logoFilter
  } = theme
  const planetRef = useRef<HTMLDivElement>(null)
  const { RiveComponent } = useRive({
    src: asset('/angper.riv'),
    stateMachine: 'State Machine 1',
    autoplay: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center
    })
  })

  return (
    <div className="fixed top-0 left-0 -z-10 h-full w-full overflow-hidden bg-black">
      {/* Turns the logo's green planet coral and leaves its white and cyan as they are */}
      <svg className="absolute size-0" aria-hidden="true">
        <filter id="coral-logo" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0.796 1.663 -1.198 0 -0.246  0.141 -0.19 0.898 0 0.162  -0.003 -0.031 0.841 0 0.203  0 0 0 1 0" />
        </filter>
      </svg>
      <div className="absolute inset-0 px-4">
        <div className="@container relative mx-auto flex h-full w-full max-w-7xl items-center">
          {/* Grows to cover the screen on light pages, even where the planet is hidden */}
          <div
            className={`absolute left-0 flex items-center justify-center ${position} ${scale === 'scale-100' ? '' : 'opacity-100!'} size-planet transition-[translate,scale] duration-1000 ease-in-out motion-reduce:duration-0`}
          >
            <div
              className={`size-[82%] rounded-full bg-white transition-[scale] duration-1000 ease-in-out motion-reduce:duration-0 ${scale}`}
            ></div>
          </div>
          <div
            ref={planetRef}
            style={{ boxShadow: circleShadow }}
            className={`absolute left-0 flex items-center justify-center ${position} ${circleBorder} ${circleBackground} size-planet rounded-full transition-[translate,scale,opacity,background-color,border-color,box-shadow] duration-1000 ease-in-out motion-reduce:duration-0`}
          >
            <div
              className={`absolute top-0 left-0 h-full w-full transition-opacity duration-500 ${circleContent ? 'opacity-100' : 'opacity-0'}`}
            >
              {circleContent}
            </div>
            <div
              style={{ filter: logoFilter }}
              className={`h-full w-full overflow-hidden rounded-full transition-opacity duration-500 ${circleContent ? 'opacity-0' : 'opacity-100'}`}
            >
              <RiveComponent />
            </div>
          </div>
        </div>
      </div>
      <VortexScene theme={theme} planetRef={planetRef} />
    </div>
  )
}

export default Globe
