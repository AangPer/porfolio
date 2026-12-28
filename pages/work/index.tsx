import BackButton from '@/components/backButton'
import Seo from '@/components/seo'
import { useT } from '@/lib/useT'
import { education, jobs, skills } from '@/data/experience'

export default function Work() {
  const t = useT()
  return (
    <section className="w-full px-4 pt-36 pb-36 font-titillium text-black lg:pt-28">
      <Seo
        title={t('Work experience')}
        description={t(
          "Angel Peralta's experience as a UI/UX Engineer at Besta and SmartProjects."
        )}
      />
      <div className="mx-auto w-full max-w-7xl lg:pl-80">
        <div className="relative animate-fade-up animate-delay-300 animate-once">
          <div className="absolute -inset-4 -z-10 bg-white/90 blur-lg"></div>
          <h1 className="text-5xl font-bold text-violet-ap lg:text-8xl">
            {t('Work XP')}
          </h1>

          <ol className="mt-12 space-y-14">
            {jobs.map((job) => (
              <li
                key={job.company}
                className="relative border-l-4 border-violet-ap pl-8"
              >
                <span className="absolute top-2 -left-3.5 size-6 rounded-md bg-violet-ap"></span>
                <h2 className="text-3xl font-bold lg:text-4xl">
                  {t(job.company)}
                </h2>
                <p className="text-xl font-bold text-violet-ap">
                  {t(job.role)}
                </p>
                <p className="text-lg text-neutral-600">
                  {t(job.period)} · {t(job.place)}
                </p>
                <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-lg lg:text-xl">
                  {job.highlights.map((text) => (
                    <li key={text}>{t(text)}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <h2 className="mt-20 text-4xl font-bold">{t('Skills')}</h2>
          <dl className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {skills.map(({ area, items }) => (
              <div key={area}>
                <dt className="text-xl font-bold text-violet-ap">{t(area)}</dt>
                <dd className="text-lg">{t(items)}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-20 text-4xl font-bold">{t('Education')}</h2>
          <dl className="mt-6 space-y-6">
            {education.map(({ title, detail }) => (
              <div key={title}>
                <dt className="text-xl font-bold">{t(title)}</dt>
                <dd className="text-lg">{t(detail)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <BackButton className="bg-violet-ap" />
    </section>
  )
}
