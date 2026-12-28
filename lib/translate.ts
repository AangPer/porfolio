import { es } from '../data/es.ts'

/** English is the source text; Spanish comes from data/es.ts */
export function translate(locale: string | undefined, text: string) {
  return locale === 'es' ? (es[text] ?? text) : text
}
