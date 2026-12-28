import type { AppProps } from 'next/app'
import { MotionConfig } from 'framer-motion'
import { Titillium_Web } from 'next/font/google'
import Layout from '../components/layout'
import '../styles/globals.css'

const titillium = Titillium_Web({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-titillium-web'
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={titillium.variable}>
      <MotionConfig reducedMotion="user">
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </MotionConfig>
    </div>
  )
}
