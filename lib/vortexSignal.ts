/**
 * Lets a page talk to the vortex without re-rendering the layout.
 * The render loop reads these values on every frame.
 */
export const vortexSignal: { accent: string | null; burst: number } = {
  accent: null,
  burst: 0
}

/** Tints the vortex, planet and logo with a project colour (null resets it) */
export function setProjectAccent(color: string | null) {
  vortexSignal.accent = color
  if (color) {
    document.documentElement.style.setProperty('--project-accent', color)
    vortexSignal.burst = 1
  } else {
    document.documentElement.style.removeProperty('--project-accent')
  }
}
