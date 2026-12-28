/** Index of the project on screen, with one viewport of scroll per project */
export function projectIndexAt(
  scrollY: number,
  viewport: number,
  count: number
) {
  if (viewport <= 0) return 0
  const page = Math.round(scrollY / viewport)
  return Math.min(Math.max(page, 0), count - 1)
}
