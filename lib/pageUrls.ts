export type Locale = 'en' | 'es'

/** English lives at / and Spanish at /es */
export const localeOf = (path: string): Locale =>
  /^\/es(?=[/?#]|$)/.test(path) ? 'es' : 'en'

/** The same page in the given language; the path can be in either one */
export function localePath(locale: Locale, path: string) {
  const english = localeOf(path) === 'es' ? path.slice(3) || '/' : path
  return locale === 'es' ? `/es${english.replace(/^\/$/, '')}` : english
}

/** Public address of a page in each language, as the static site serves it */
export function pageUrls(site: string, path: string) {
  const clean = path.split(/[?#]/)[0]
  const url = (locale: Locale) =>
    `${site}${localePath(locale, clean).replace(/\/?$/, '/')}`
  return { en: url('en'), es: url('es') }
}
