/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config, { isServer }) => {
      if (!isServer) {
        // Evitar que pdfjs-dist intente usar canvas en el servidor
        config.resolve.fallback = {
          ...config.resolve.fallback,
          canvas: false, // Esto desactiva la búsqueda de la librería 'canvas'
        };
      }
      return config;
    },
  };
  
  export default nextConfig;