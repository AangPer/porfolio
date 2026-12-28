import { useRouter } from 'next/router'
import { translate } from './translate'

/** Returns t('English text'), which gives the text in the current language */
export function useT() {
  const { locale } = useRouter()
  return (text: string) => translate(locale, text)
}
