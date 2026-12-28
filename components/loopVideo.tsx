import { useEffect, useRef, useState } from 'react'
import { asset } from '@/lib/asset'
import { useT } from '@/lib/useT'

interface LoopVideoProps {
  src: string
  poster: string
  /** Describes the video; leave out when it is decorative */
  title?: string
  /** Adds a pause button */
  pausable?: boolean
  className?: string
}

/** Silent looping video that only plays on screen, and never by itself with reduced motion */
export default function LoopVideo({
  src,
  poster,
  title,
  pausable = false,
  className = ''
}: LoopVideoProps) {
  const t = useT()
  const ref = useRef<HTMLVideoElement>(null)
  const stoppedByUser = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    stoppedByUser.current = matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        // Browsers may refuse to autoplay, e.g. in low power mode: the poster stays
        else if (!stoppedByUser.current) video.play().catch(() => {})
      },
      { threshold: 0.2 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    stoppedByUser.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <>
      <video
        ref={ref}
        src={asset(src)}
        poster={asset(poster)}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`block w-full ${className}`}
      />
      {pausable && (
        <button
          type="button"
          onClick={toggle}
          aria-label={`${playing ? t('Pause') : t('Play')}: ${title}`}
          className="absolute right-3 bottom-3 flex size-11 items-center justify-center rounded-full bg-black/70 text-white transition-[scale] duration-150 ease-out active:scale-95"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
            <path
              d={
                playing ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5v14l11-7z'
              }
            />
          </svg>
        </button>
      )}
    </>
  )
}
