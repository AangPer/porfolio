import { useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'framer-motion'
import type { StageLayer } from '@/data/projects'
import { asset } from '@/lib/asset'
import LoopVideo from './loopVideo'

const frames: Record<StageLayer['frame'], string> = {
  screen:
    'overflow-hidden rounded-md bg-neutral-900 shadow-2xl shadow-black/60 ring-1 ring-white/15 lg:rounded-xl',
  phone:
    'overflow-hidden rounded-[11%/5%] border-2 border-neutral-950 bg-neutral-950 shadow-2xl shadow-black/60 ring-1 ring-white/30 lg:border-4',
  watch:
    'overflow-hidden rounded-full bg-neutral-950 shadow-2xl shadow-black/60 ring-2 ring-white/25',
  cutout: ''
}

const spring = { stiffness: 120, damping: 20 }
const maxTilt = 7

/**
 * Project cover made of separate pieces at different depths. Only the parent
 * rotates with the pointer; the perspective moves each piece on its own.
 */
export default function ProjectStage({ layers }: { layers: StageLayer[] }) {
  const reducedMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, spring)
  const y = useSpring(pointerY, spring)
  const rotateY = useTransform(x, [-1, 1], [-maxTilt, maxTilt])
  const rotateX = useTransform(y, [-1, 1], [maxTilt, -maxTilt])

  useEffect(() => {
    if (reducedMotion) return
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1)
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reducedMotion, pointerX, pointerY])

  return (
    <div className="relative aspect-16/11 w-full perspective-[1400px]">
      <motion.div
        style={{ rotateX, rotateY }}
        className="absolute inset-0 transform-3d"
      >
        {layers.map(({ src, poster, frame, className, depth }, index) => (
          <motion.div
            key={src}
            style={{ z: depth }}
            initial={{ opacity: 0, y: 40 + depth / 2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
              ease: [0.23, 1, 0.32, 1]
            }}
            className={`absolute ${frames[frame]} ${className}`}
          >
            {poster ? (
              <LoopVideo src={src} poster={poster} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(src)} alt="" className="block w-full" />
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
