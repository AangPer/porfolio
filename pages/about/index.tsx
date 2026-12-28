import React, { useEffect } from 'react'
import Link from 'next/link'
import { useGlobeUI } from '@/components/contexts/GlobeContext'
import Image from 'next/image'
export default function About() {
  const {
    setPosition,
    setVortexColor,
    setScale,
    setCircleShadow,
    setCircleBorder,
    setCircleBackground,
    setCircleContent,
    setLogoColor,
    setTextLogoColor
  } = useGlobeUI()

  useEffect(() => {
    setPosition('left-0')
    setScale('scale-[8]')
    setCircleShadow('none')
    setVortexColor('text-black')
    setCircleBorder('border-[6px] border-gray-200')
    setCircleBackground('bg-blue-ap')
    setCircleContent(
      <Image
        src="/images/ProfilePicFixed.png"
        alt="Profile Picture"
        layout="fill"
        objectFit="cover"
      />
    )
    setLogoColor('#4A75E2')
    setTextLogoColor('black')
    return () => {
      setCircleContent(null)
      setPosition('left-1/2 -translate-x-1/2')
      setCircleBackground('bg-green-ap')
      setScale('scale-100')
      setVortexColor('text-white')
      setCircleBorder('border-[6px] border-white')
      setCircleShadow(
        '0 -1.559999942779541px 118.55999755859375px 0 rgba(116, 252, 123, 0.65), 0 -0.78076171875px 59.337886810302734px 0 rgba(116, 252, 123, 0.49), 0 -0.470294326543808px 35.742366790771484px 0 rgba(116, 252, 123, 0.42), 0 -0.30138924717903137px 22.905582427978516px 0 rgba(116, 252, 123, 0.37), 0 -0.19533619284629822px 14.845551490783691px 0 rgba(116, 252, 123, 0.32), 0 -0.12296193838119507px 9.345107078552246px 0 rgba(116, 252, 123, 0.28), 0 -0.07064928114414215px 5.369344711303711px 0 rgba(116, 252, 123, 0.23), 0 -0.03109457530081272px 2.363187789916992px 0 rgba(116, 252, 123, 0.16)'
      )
      setLogoColor('#40F290')
      setTextLogoColor('white')
    }
  }, [])

  return (
    <section
      className={`relative flex h-screen w-full flex-col items-center justify-between bg-opacity-25 px-4`}
    >
      <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-center bg-opacity-25 pl-[492px]">
        <div className="relative flex w-full flex-col  gap-6 pl-16">
          <h1 className="font-titillium text-blue-ap z-10 text-8xl font-bold animate-fade-up animate-delay-300 animate-once">
            Angel Peralta
          </h1>
          <p className="font-titillium z-10 text-2xl text-black animate-fade-up animate-delay-500 animate-once">
            I am a Front-End Developer with 4 years of experience in creating
            responsive and user-friendly web applications. Familiar with
            JavaScript and frameworks like ReactJS and React Native. My
            background in UI/UX design, using tools like Figma and Adobe XD,
            helps me create attractive and functional layouts. I have used
            libraries like Rive and Lottie for animations
          </p>
          <div className="absolute left-0 top-0 size-full  bg-white bg-opacity-95 blur-lg animate-fade animate-delay-1000 animate-once"></div>
        </div>
      </div>

      <div className="fixed bottom-10 left-0 z-50 flex h-16 w-full px-4 transition-all duration-500">
        <div className="mx-auto flex h-full w-full max-w-[1650px] items-end justify-end">
          <Link
            href="/"
            className="bg-blue-ap transition-all hover:animate-pulse fixed flex h-16 items-center justify-center rounded-full px-6"
          >
            <Image
              src="/svg/fluent_arrow-left-24-filled.svg"
              alt="Back Arrow"
              width={24}
              height={24}
            />
            <span className="font-titillium text-lg font-bold">Regresar</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
