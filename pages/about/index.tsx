import BackButton from '@/components/backButton'
import Seo from '@/components/seo'
import { useT } from '@/lib/useT'

export default function About() {
  const t = useT()
  return (
    <section className="relative flex min-h-svh w-full flex-col items-center justify-between px-4">
      <Seo
        title={t('About me')}
        description={t(
          'UI/UX Engineer with over 7 years of experience in React, Next.js, TypeScript, React Native, design systems and animation.'
        )}
      />
      <div className="mx-auto flex w-full max-w-7xl grow flex-col pt-[44svh] pb-24 lg:justify-center lg:py-32 lg:pl-[492px] flat:justify-center flat:pt-20 flat:pb-20 flat:pl-[calc(50svh+2rem)]">
        <div className="relative flex w-full flex-col gap-4 lg:gap-6 lg:pl-16">
          <h1 className="z-10 animate-fade-up font-titillium text-5xl font-bold text-blue-ap animate-delay-300 animate-once lg:text-8xl flat:text-4xl">
            Angel Peralta
          </h1>
          <p className="z-10 animate-fade-up font-titillium text-lg text-black animate-delay-500 animate-once lg:text-2xl flat:text-base">
            {t(
              'I am a UI/UX Engineer with over 7 years of experience building modern, user-centered web and mobile products. I combine hands-on development in React, Next.js, TypeScript and React Native with a strong design background, from wireframes and prototypes to visual systems and animation. That mix lets me own a product from concept through to code.'
            )}
          </p>
          <div className="absolute top-0 left-0 size-full animate-fade bg-white/95 blur-lg animate-delay-1000 animate-once"></div>
        </div>
      </div>
      <BackButton className="bg-blue-ap" />
    </section>
  )
}
