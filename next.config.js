/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['dkstatics-public.digikala.com', 'static.torob.com'],
    unoptimized: true,
  },
}

module.exports = nextConfig
