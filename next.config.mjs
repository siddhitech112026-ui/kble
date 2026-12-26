/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  experimental: { globalNotFound: true },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
