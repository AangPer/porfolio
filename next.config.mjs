const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // English at /, Spanish at /es
  i18n: { locales: ['en', 'es'], defaultLocale: 'en' },
  env: {
    // Shared links and search engines need absolute addresses
    SITE_URL:
      process.env.SITE_URL ??
      (vercelDomain ? `https://${vercelDomain}` : 'http://localhost:3000')
  }
}

export default nextConfig
