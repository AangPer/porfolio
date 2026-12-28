import { Html, Head, Main, NextScript, type DocumentProps } from 'next/document'
import { asset } from '@/lib/asset'
import { localeOf } from '@/lib/pageUrls'

// Runs before anything shows, on the English home page only. A language picked
// with the switch wins over the browser's.
const openInSpanish = `try {
  var picked = localStorage.getItem('language');
  if (picked ? picked === 'es' : /^es\\b/i.test(navigator.language))
    location.replace(${JSON.stringify(asset('/es/'))} + location.search + location.hash);
} catch (e) {}`

export default function Document({ __NEXT_DATA__ }: DocumentProps) {
  return (
    <Html lang={localeOf(__NEXT_DATA__.page)}>
      <Head>
        {__NEXT_DATA__.page === '/' && (
          <script dangerouslySetInnerHTML={{ __html: openInSpanish }} />
        )}
        <link rel="icon" href={asset('/favicon.ico')} sizes="32x32" />
        <link rel="icon" href={asset('/icon.svg')} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={asset('/apple-touch-icon.png')} />
        <meta name="theme-color" content="#0c0c0c" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
