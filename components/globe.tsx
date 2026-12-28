import React, { FC, ReactNode } from 'react'
import Vortex from './svg/Vortex'
import { useRive, Layout, Fit, Alignment } from '@rive-app/react-canvas'

interface GlobeProps {
  position?: string
  scale?: string
  background?: string
  circleBackground?: string
  circleShadow?: string
  circleBorder?: string
  vortexColor?: string
  logoColor?: string
  circleContent?: ReactNode
}

const Globe: FC<GlobeProps> = ({
  position,
  scale,
  background,
  circleBackground,
  circleShadow,
  circleBorder,
  vortexColor,
  logoColor,
  circleContent
}) => {
  const { rive, RiveComponent } = useRive({
    src: 'angper.riv',
    stateMachines: 'State Machine 1',
    autoplay: true,
    layout: new Layout({
      fit: Fit.Contain, // Change to: rive.Fit.Contain, or Cover
      alignment: Alignment.Center
    })
  })

  return (
    <div
      className={`flex h-full w-full ${background} fixed left-0 top-0 -z-10 overflow-hidden`}
    >
      <div className="fixed flex h-full w-full px-4">
        <div className="relative mx-auto flex h-full w-full max-w-7xl items-center justify-center">
          <div
            className={`absolute flex items-center justify-center ${position} ${circleBorder} h-[468px] w-[468px] rounded-full transition-all duration-1000`}
          >
            <div
              className={`absolute flex h-96 w-96 rounded-full bg-white transition-all duration-1000 ${scale}`}
            ></div>
            <Vortex
              className={`animate-spin-slow ${vortexColor} transition-all`}
            />
          </div>
          <div
            style={{
              boxShadow: circleShadow
            }}
            className={`absolute flex items-center justify-center ${position} ${circleBorder} ${circleBackground} h-[468px] w-[468px] rounded-full transition-all duration-1000`}
          >
            <div
              className={`absolute transition-all duration-500 top-0 left-0 h-full w-full ${!circleContent ? 'opacity-0' : 'opacity-100'}`}
            >
              {circleContent}
            </div>
            <div
              className={`h-full transition-all duration-500 w-full ${circleContent ? 'opacity-0' : 'opacity-100'}`}
            >
              <RiveComponent />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Globe
