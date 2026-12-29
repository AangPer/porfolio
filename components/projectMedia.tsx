import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Media } from '@/data/projects'
import { asset } from '@/lib/asset'
import { useT } from '@/lib/useT'
import LoopVideo from './loopVideo'

const spans = {
  full: 'md:col-span-6',
  wide: 'md:col-span-4',
  half: 'md:col-span-3',
  narrow: 'md:col-span-2'
}

function NameAndText({ name, text }: { name: string; text: string }) {
  const t = useT()
  return (
    <>
      <h2 className="mt-3 text-xl font-bold md:text-2xl">{t(name)}</h2>
      <p className="text-base text-pretty text-neutral-400 md:text-lg">
        {t(text)}
      </p>
    </>
  )
}

function Content({ item }: { item: Media }) {
  const t = useT()
  switch (item.type) {
    case 'image':
      return (
        <Image
          src={asset(item.src)}
          alt={t(item.alt)}
          width={item.width}
          height={item.height}
          sizes={
            item.span
              ? '(min-width: 768px) 576px, 100vw'
              : '(min-width: 1152px) 1120px, 100vw'
          }
          className={`w-full ${item.crop ? `object-cover object-top ${item.crop}` : 'h-auto'}`}
        />
      )
    case 'video':
      return (
        <div style={{ aspectRatio: item.ratio }}>
          <LoopVideo
            src={item.src}
            poster={item.poster}
            title={t(item.title)}
            pausable
            className="h-full object-cover"
          />
        </div>
      )
    case 'vimeo':
      return (
        <iframe
          src={`https://player.vimeo.com/video/${item.id}?${item.hash ? `h=${item.hash}&` : ''}autoplay=1&loop=1&muted=1&title=0&byline=0&portrait=0&dnt=1`}
          title={t(item.title)}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          style={{ aspectRatio: item.ratio }}
          className="block w-full"
        />
      )
    case 'phones':
      return (
        <ul
          tabIndex={0}
          aria-label={item.caption && t(item.caption)}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto bg-(--project-accent)/15 p-5 md:justify-center md:gap-8 md:p-10"
        >
          {item.items.map(({ src, alt }) => (
            <li key={src} className="w-[58%] shrink-0 snap-center md:w-[21%]">
              <Image
                src={asset(src)}
                alt={t(alt)}
                width={376}
                height={814}
                sizes="(min-width: 768px) 240px, 58vw"
                className="h-auto w-full rounded-[11%/5%] border-4 border-neutral-950 bg-neutral-950 ring-1 ring-white/30"
              />
            </li>
          ))}
        </ul>
      )
    case 'watches':
      return (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 p-4 md:grid-cols-4 md:gap-x-8 md:gap-y-12 md:p-10">
          {item.items.map(({ src, poster, name, text }) => (
            <li key={src}>
              {/* The button sits in the corner, outside the round face */}
              <div className="relative [&>button]:right-0 [&>button]:bottom-0">
                <LoopVideo
                  src={src}
                  poster={poster}
                  title={t(name)}
                  pausable
                  className="aspect-square rounded-full bg-neutral-950 ring-2 ring-white/20"
                />
              </div>
              <NameAndText name={name} text={text} />
            </li>
          ))}
        </ul>
      )
    case 'clips':
      return (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 bg-(--project-accent)/10 p-4 md:grid-cols-3 md:gap-x-8 md:gap-y-12 md:p-10 lg:grid-cols-5 lg:gap-x-6">
          {item.items.map(({ src, poster, name, text }) => (
            <li
              key={src}
              className="max-md:last:odd:col-span-2 max-md:last:odd:mx-auto max-md:last:odd:w-1/2"
            >
              {/* The button goes up, away from the keyboard */}
              <div className="relative [&>button]:top-3 [&>button]:bottom-auto">
                <LoopVideo
                  src={src}
                  poster={poster}
                  title={t(name)}
                  pausable
                  className="aspect-9/20 rounded-[11%/5%] border-4 border-neutral-950 bg-neutral-950 object-cover ring-1 ring-white/30"
                />
              </div>
              <NameAndText name={name} text={text} />
            </li>
          ))}
        </ul>
      )
    case 'keyboards':
      return (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 p-4 md:grid-cols-3 md:gap-x-8 md:gap-y-12 md:p-10">
          {item.items.map(({ src, name, text }) => (
            <li
              key={src}
              className="max-md:last:odd:col-span-2 max-md:last:odd:mx-auto max-md:last:odd:w-1/2"
            >
              {/* The name below already says what it is */}
              <Image
                src={asset(src)}
                alt=""
                width={800}
                height={800}
                sizes="(min-width: 768px) 340px, 50vw"
                className="h-auto w-full rounded-xl ring-1 ring-white/20 md:rounded-2xl"
              />
              <NameAndText name={name} text={text} />
            </li>
          ))}
        </ul>
      )
  }
}

export default function ProjectMedia({ media }: { media: Media[] }) {
  const t = useT()
  return (
    <div className="grid gap-x-5 gap-y-8 md:grid-cols-6">
      {media.map((item, index) => (
        <motion.figure
          key={index}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className={`flex min-w-0 flex-col ${spans[item.span ?? 'full']}`}
        >
          <div className="relative grow overflow-hidden rounded-xl bg-neutral-900">
            <Content item={item} />
          </div>
          {item.caption && (
            <figcaption className="mt-2 text-lg text-neutral-400">
              {t(item.caption)}
            </figcaption>
          )}
        </motion.figure>
      ))}
    </div>
  )
}
