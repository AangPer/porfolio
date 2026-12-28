/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Plain files for GitHub Pages: no server, so no image resizing either
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // The site can live in a folder, like /porfolio; scripts/deploy.mjs sets both
  basePath: process.env.BASE_PATH ?? '',
  env: {
    BASE_PATH: process.env.BASE_PATH ?? '',
    SITE_URL: process.env.SITE_URL ?? 'http://localhost:3000'
  }
}

export default nextConfig
