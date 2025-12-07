/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['react-icons']
  },
  images: {
    domains: [],
  },
}

module.exports = nextConfig