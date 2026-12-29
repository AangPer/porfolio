import Head from 'next/head'
import { useRouter } from 'next/router'
import { pageUrls } from '@/lib/pageUrls'
import { useLocale } from '@/lib/useT'

const site = process.env.SITE_URL ?? ''

export default function Seo({
  title,
  description
}: {
  title: string
  description: string
}) {
  const { asPath } = useRouter()
  const locale = useLocale()
  const urls = pageUrls(site, asPath)
  const url = urls[locale]
  const fullTitle = `${title} | Angel Peralta`

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="en" href={urls.en} />
      <link rel="alternate" hrefLang="es" href={urls.es} />
      <link rel="alternate" hrefLang="x-default" href={urls.en} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Angel Peralta" />
      <meta property="og:url" content={url} />
      <meta
        property="og:locale"
        content={locale === 'es' ? 'es_MX' : 'en_US'}
      />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${site}/images/share-logo.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Angel Peralta, UI/UX Engineer" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}
