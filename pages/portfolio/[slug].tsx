import { useEffect } from 'react'
import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import BackButton from '@/components/backButton'
import ProjectMedia from '@/components/projectMedia'
import ProjectStage from '@/components/projectStage'
import Seo from '@/components/seo'
import { nextProject, projects, type Project } from '@/data/projects'
import { useT } from '@/lib/useT'
import { setProjectAccent } from '@/lib/vortexSignal'

export const getStaticPaths: GetStaticPaths = ({ locales = [] }) => ({
  paths: locales.flatMap((locale) =>
    projects.map(({ slug }) => ({ params: { slug }, locale }))
  ),
  fallback: false
})

export const getStaticProps: GetStaticProps<{ project: Project }> = ({
  params
}) => {
  const project = projects.find(({ slug }) => slug === params?.slug)
  return project ? { props: { project } } : { notFound: true }
}

export default function ProjectPage({ project }: { project: Project }) {
  const t = useT()
  useEffect(() => {
    setProjectAccent(project.accent)
    return () => setProjectAccent(null)
  }, [project.accent])

  const next = nextProject(project.slug)

  return (
    <article className="w-full overflow-x-clip px-4 pt-36 pb-36 font-titillium text-white">
      <Seo title={project.name} description={t(project.summary)} />
      <div className="mx-auto w-full max-w-6xl">
        <header className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="relative isolate animate-fade-up animate-delay-300 animate-once lg:col-span-5">
            <div className="absolute -inset-x-8 -inset-y-6 -z-10 bg-black/75 blur-2xl"></div>
            <h1 className="text-5xl font-bold text-balance lg:text-7xl">
              {project.name}
            </h1>
            <p className="mt-1 text-xl text-(--project-accent)">
              {t(project.kind)}
            </p>
            <p className="mt-4 text-2xl">{t(project.summary)}</p>
            <ul className="mt-6 list-disc space-y-2 pl-5 text-lg text-neutral-300">
              {project.details.map((text) => (
                <li key={text}>{t(text)}</li>
              ))}
            </ul>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-xl bg-white px-6 py-3 text-xl font-bold text-black transition-[scale] duration-150 ease-out hover:scale-103 active:scale-97"
              >
                {t('Visit website')}
              </a>
            )}
          </div>
          <div className="lg:col-span-7">
            <ProjectStage key={project.slug} layers={project.stage} />
          </div>
        </header>

        <div className="mt-16 lg:mt-24">
          <ProjectMedia key={project.slug} media={project.media} />
        </div>

        <Link
          href={`/portfolio/${next.slug}`}
          className="group mt-20 inline-flex flex-col rounded-xl"
        >
          <span className="text-lg text-neutral-400">{t('Next project')}</span>
          <span className="text-4xl font-bold decoration-(--project-accent) underline-offset-8 group-hover:underline lg:text-6xl">
            {next.name}
          </span>
        </Link>
      </div>
      <BackButton
        href={`/portfolio#${project.slug}`}
        className="bg-black ring-2 ring-(--project-accent)"
      />
    </article>
  )
}
