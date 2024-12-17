/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        canvas: false,  // Esto asegura que canvas no se cargue en el navegador
      };
    }
    return config;
  },
};

export default nextConfig;