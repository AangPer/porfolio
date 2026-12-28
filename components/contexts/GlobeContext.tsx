import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction
} from 'react'

type GlobeContextType = {
  position: string
  setPosition: Dispatch<SetStateAction<string>>
  background: string
  setBackground: Dispatch<SetStateAction<string>>
  logoColor: string
  setLogoColor: Dispatch<SetStateAction<string>>
  textLogoColor: string
  setTextLogoColor: Dispatch<SetStateAction<string>>
  scale: string
  setScale: Dispatch<SetStateAction<string>>
  vortexColor: string
  setVortexColor: Dispatch<SetStateAction<string>>
  circleBackground: string
  setCircleBackground: Dispatch<SetStateAction<string>>
  circleShadow: string
  setCircleShadow: Dispatch<SetStateAction<string>>
  circleBorder: string
  setCircleBorder: Dispatch<SetStateAction<string>>
  circleContent?: ReactNode
  setCircleContent: Dispatch<SetStateAction<ReactNode | undefined>>
}

const GlobeContext = createContext<GlobeContextType | undefined>(undefined)

export const GlobeProvider = ({ children }: { children: ReactNode }) => {
  const [position, setPosition] = useState('left-1/2 -translate-x-1/2')
  const [background, setBackground] = useState('bg-black')
  const [logoColor, setLogoColor] = useState('#35E66E')
  const [textLogoColor, setTextLogoColor] = useState('white')
  const [scale, setScale] = useState('scale-100')
  const [vortexColor, setVortexColor] = useState('text-white')
  const [circleShadow, setCircleShadow] = useState(
    '0 -1.559999942779541px 118.55999755859375px 0 rgba(116, 252, 123, 0.65), 0 -0.78076171875px 59.337886810302734px 0 rgba(116, 252, 123, 0.49), 0 -0.470294326543808px 35.742366790771484px 0 rgba(116, 252, 123, 0.42), 0 -0.30138924717903137px 22.905582427978516px 0 rgba(116, 252, 123, 0.37), 0 -0.19533619284629822px 14.845551490783691px 0 rgba(116, 252, 123, 0.32), 0 -0.12296193838119507px 9.345107078552246px 0 rgba(116, 252, 123, 0.28), 0 -0.07064928114414215px 5.369344711303711px 0 rgba(116, 252, 123, 0.23), 0 -0.03109457530081272px 2.363187789916992px 0 rgba(116, 252, 123, 0.16)'
  )
  const [circleBorder, setCircleBorder] = useState('border-[6px] border-white')
  const [circleBackground, setCircleBackground] = useState('bg-green-ap')
  const [circleContent, setCircleContent] = useState<ReactNode>()
  return (
    <GlobeContext.Provider
      value={{
        position,
        setPosition,
        background,
        setBackground,
        scale,
        setScale,
        vortexColor,
        setVortexColor,
        circleBackground,
        setCircleBackground,
        circleShadow,
        setCircleShadow,
        circleBorder,
        setCircleBorder,
        circleContent,
        setCircleContent,
        logoColor,
        setLogoColor,
        textLogoColor,
        setTextLogoColor
      }}
    >
      {children}
    </GlobeContext.Provider>
  )
}

export const useGlobeUI = () => {
  const context = useContext(GlobeContext)

  if (!context) {
    throw new Error('useGlobeUI must be used within a GlobeProvider')
  }

  return context
}
