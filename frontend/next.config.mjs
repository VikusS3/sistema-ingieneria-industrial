/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    config.resolve.fallback = { canvas: false }; // Desactiva canvas
    return config;
  },
};

export default nextConfig;
