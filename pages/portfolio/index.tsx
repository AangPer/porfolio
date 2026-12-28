import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Link from '@/components/localeLink'
import BackButton from '@/components/backButton'
import ProjectStage from '@/components/projectStage'
import Seo from '@/components/seo'
import { useT } from '@/lib/useT'
import { projects } from '@/data/projects'
import { projectIndexAt } from '@/lib/projectIndexAt'
import { setProjectAccent } from '@/lib/vortexSignal'

const pad = (value: number) => String(value).padStart(2, '0')
// Same curve as --ease-out in globals.css
const easeOut = [0.23, 1, 0.32, 1] as const

export default function Portfolio() {
  const t = useT()
  const [{ index, direction }, setCurrent] = useState({
    index: 0,
    direction: 1
  })
  const project = projects[index]
  const screensRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      // Measured, because the mobile address bar changes window.innerHeight
      const height = screensRef.current?.offsetHeight ?? 0
      const next = projectIndexAt(
        window.scrollY,
        height / projects.length,
        projects.length
      )
      setCurrent((current) =>
        current.index === next
          ? current
          : { index: next, direction: next > current.index ? 1 : -1 }
      )
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    document.documentElement.style.scrollSnapType = 'y mandatory'
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.documentElement.style.scrollSnapType = ''
    }
  }, [])

  useEffect(() => {
    setProjectAccent(project.accent)
  }, [project.accent])
  useEffect(() => () => setProjectAccent(null), [])

  return (
    <section className="relative w-full font-titillium text-white">
      <Seo
        title={t('Portfolio')}
        description={t(
          'Web and mobile projects designed and developed by Angel Peralta.'
        )}
      />
      <h1 className="sr-only">{t('Portfolio')}</h1>

      {/* One screen of scroll per project; the stage below stays in place */}
      <div ref={screensRef} aria-hidden="true">
        {projects.map(({ slug }) => (
          <div key={slug} id={slug} className="h-svh snap-start" />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-svh overflow-hidden px-4">
          <div className="relative mx-auto grid h-full w-full max-w-7xl content-center items-center gap-x-12 gap-y-4 pt-20 pb-20 lg:grid-cols-12 lg:py-0 flat:grid-cols-2 flat:gap-x-8 flat:gap-y-1 flat:pt-16 flat:pb-3 stacked:sm:gap-y-10">
            {/* On desktop it sits inside the planet, which has the same place and size */}
            <p
              className="relative z-10 order-2 flex items-end leading-none font-bold lg:absolute lg:top-1/2 lg:left-0 lg:size-planet lg:-translate-y-1/2 lg:flex-col lg:items-center lg:justify-center lg:text-black flat:col-start-1 flat:row-start-1"
              aria-hidden="true"
            >
              <span className="relative inline-flex h-[1em] overflow-hidden text-6xl text-(--project-accent) tabular-nums lg:text-[min(13.5rem,23svh,17vw)] lg:text-black flat:text-4xl">
                <AnimatePresence
                  mode="popLayout"
                  initial={false}
                  custom={direction}
                >
                  <motion.span
                    key={index}
                    custom={direction}
                    variants={{
                      enter: (d: number) => ({ y: `${d * 100}%` }),
                      center: { y: 0 },
                      exit: (d: number) => ({ y: `${d * -100}%` })
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.6, ease: easeOut }}
                  >
                    {pad(index + 1)}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="mb-1 ml-2 text-xl text-neutral-400 lg:m-0 lg:text-2xl lg:text-black flat:mb-0 flat:text-base">
                / {pad(projects.length)}
              </span>
            </p>

            <div className="contents lg:col-span-6 lg:col-start-6 lg:flex lg:flex-col lg:gap-6">
              {/* As wide as fits, without pushing the text off small screens */}
              <div className="relative order-1 mx-auto w-[min(100%,calc(100svh-19.5rem))] lg:order-2 lg:mx-0 lg:w-[min(100%,calc(145svh-30rem))] flat:col-start-2 flat:row-span-2 flat:row-start-1 flat:mr-0 flat:w-[min(100%,78svh)] flat:self-start">
                <AnimatePresence
                  mode="popLayout"
                  initial={false}
                  custom={direction}
                >
                  <motion.div
                    key={project.slug}
                    custom={direction}
                    variants={{
                      exit: (d: number) => ({
                        opacity: 0,
                        y: `${d * -12}%`,
                        scale: 0.94
                      })
                    }}
                    exit="exit"
                    transition={{ duration: 0.25, ease: easeOut }}
                  >
                    <ProjectStage layers={project.stage} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative isolate order-3 lg:order-1 flat:col-start-1 flat:row-start-2">
                <div className="absolute -inset-x-8 -inset-y-6 -z-10 bg-black/75 blur-2xl"></div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={project.slug}
                    initial={{ opacity: 0, y: 24 * direction }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      y: -8 * direction,
                      transition: { duration: 0.12, ease: easeOut }
                    }}
                    transition={{ duration: 0.3, ease: easeOut }}
                    className="pointer-events-auto lg:flex lg:items-end lg:justify-between lg:gap-8"
                    aria-live="polite"
                  >
                    <div>
                      <h2 className="text-4xl font-bold text-balance lg:text-5xl flat:text-3xl">
                        {project.name}
                      </h2>
                      <p className="mt-1 text-lg text-(--project-accent) lg:text-xl flat:mt-0 flat:text-base">
                        {t(project.kind)}
                      </p>
                      <p className="mt-3 text-lg text-pretty lg:mt-2 lg:text-xl flat:mt-1 flat:text-base">
                        {t(project.summary)}
                      </p>
                    </div>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="mt-6 inline-flex shrink-0 rounded-xl bg-white px-6 py-3 text-xl font-bold text-black transition-[scale] duration-150 ease-out hover:scale-103 active:scale-97 lg:mt-0 flat:mt-3 flat:py-2 flat:text-lg"
                    >
                      {t('View project')}
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <nav
              aria-label={t('Projects')}
              className="pointer-events-auto order-3 hidden justify-self-end lg:block"
            >
              <ol>
                {projects.map(({ slug, name }, i) => (
                  <li key={slug}>
                    <a
                      href={`#${slug}`}
                      aria-label={name}
                      aria-current={i === index}
                      className="flex items-center justify-end gap-2 py-2 text-lg text-neutral-400 tabular-nums transition-colors hover:text-white aria-[current=true]:font-bold aria-[current=true]:text-(--project-accent)"
                    >
                      {pad(i + 1)}
                      <span
                        className={`h-0.5 w-6 origin-right bg-current transition-[scale] duration-200 ease-out ${i === index ? '' : 'scale-x-33'}`}
                      />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </div>
      <BackButton className="bg-black ring-2 ring-(--project-accent)" />
    </section>
  )
}
