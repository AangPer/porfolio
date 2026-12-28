import Pill from '@/components/pill'
import Seo from '@/components/seo'
import { useT } from '@/lib/useT'
import BackButton from '@/components/backButton'

const glow = 'group-hover:bg-coral-ap'

export default function Social() {
  const t = useT()
  return (
    <div className="flex h-svh w-full flex-col items-center justify-center px-4">
      <Seo
        title={t('Social media')}
        description={t(
          'Find Angel Peralta on GitHub and Behance, or get in touch by email.'
        )}
      />
      <h1 className="sr-only">{t('Social media')}</h1>
      <div className="relative size-planet">
        <Pill
          href="https://github.com/AangPer"
          label="GitHub"
          glow={glow}
          className="-top-[14%] -right-[8%] animate-fade-left animate-delay-[500ms] lg:top-[8%] lg:right-auto lg:left-[96%] flat:top-0 flat:right-auto flat:left-[108%]"
        />
        <Pill
          href="https://www.behance.net/angperaltadab5"
          label="Behance"
          glow={glow}
          className="-bottom-[8%] -left-[8%] animate-fade-right animate-delay-[550ms] lg:top-[45%] lg:right-[106%] lg:bottom-auto lg:left-auto flat:top-[35%] flat:right-[108%] flat:bottom-auto flat:left-auto"
        />
        <Pill
          href="mailto:angperalta01@gmail.com"
          label={t('Email me')}
          glow={glow}
          className="right-0 -bottom-[28%] animate-fade-left animate-delay-[600ms] lg:right-auto lg:bottom-[8%] lg:left-[96%] flat:top-[50%] flat:right-auto flat:bottom-auto flat:left-[108%]"
        />
      </div>
      <BackButton className="bg-coral-ap" />
    </div>
  )
}
