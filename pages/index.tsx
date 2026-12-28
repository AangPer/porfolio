import Pill from '@/components/pill'
import Seo from '@/components/seo'
import { useT } from '@/lib/useT'

export default function Home() {
  const t = useT()
  return (
    <div className="relative flex h-svh w-full flex-col items-center justify-center px-4">
      <Seo
        title={t('UI/UX Engineer')}
        description={t(
          'Portfolio of Angel Peralta, a UI/UX Engineer building web and mobile products from concept to code.'
        )}
      />
      <div className="relative size-planet">
        <Pill
          href="/about"
          label={t('About me')}
          className="-top-[20%] left-0 animate-fade-left animate-delay-[500ms] lg:top-0 lg:left-[90%] flat:top-0 flat:left-[108%]"
        />
        <Pill
          href="/work"
          label={t('Work XP')}
          className="-top-[4%] -right-[8%] animate-fade-left animate-delay-[550ms] lg:top-[20%] lg:right-auto lg:left-[104%] flat:top-[50%] flat:right-auto flat:left-[108%]"
        />
        <Pill
          href="/social"
          label={t('Social media')}
          className="bottom-[2%] -left-[8%] animate-fade-right animate-delay-[600ms] lg:right-[110%] lg:bottom-[25%] lg:left-auto flat:top-0 flat:right-[108%] flat:bottom-auto flat:left-auto"
        />
        <Pill
          href="/portfolio"
          label={t('Portfolio')}
          className="right-0 -bottom-[15%] animate-fade-right animate-delay-[650ms] lg:right-[95%] lg:bottom-[5%] flat:top-[50%] flat:right-[108%] flat:bottom-auto"
        />
      </div>
      <div className="absolute inset-x-4 bottom-5 mx-auto max-w-7xl animate-fade-up font-titillium text-white animate-delay-[800ms] animate-once max-lg:text-center lg:bottom-12 flat:bottom-3">
        <div className="absolute -inset-y-4 left-0 -z-10 w-full max-w-md bg-black/60 blur-xl max-lg:inset-x-0 max-lg:mx-auto"></div>
        <h1 className="text-3xl font-bold lg:text-5xl flat:text-2xl">
          {t('UI/UX Engineer')}
        </h1>
        <p className="mt-1 text-lg text-neutral-300 lg:max-w-sm lg:text-xl flat:mt-0 flat:text-base stacked:mx-auto stacked:max-w-xs">
          {t(
            'I design and build web and mobile products, from concept to code.'
          )}
        </p>
      </div>
    </div>
  )
}
