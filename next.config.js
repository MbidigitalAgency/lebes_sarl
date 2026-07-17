/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',        // ← ADD THIS LINE
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
};

module.exports = nextConfig;