import { useRouter } from 'next/router'
import { localeOf } from './pageUrls'
import { translate } from './translate'

export const useLocale = () => localeOf(useRouter().pathname)

/** Returns t('English text'), which gives the text in the current language */
export function useT() {
  const locale = useLocale()
  return (text: string) => translate(locale, text)
}
