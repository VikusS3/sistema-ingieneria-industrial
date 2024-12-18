/** @type {import('next').NextConfig} */

import withTM from 'next-transpile-modules';

const withTMConfig = withTM(['@react-pdf-viewer', 'pdfjs-dist']);
const nextConfig = {
    ...withTMConfig,
    reactStrictMode: true,
    webpack: (config) => {
      // Asegúrate de que Webpack no busque canvas
      config.resolve.fallback = { canvas: false };
      return config;
    },
};



export default nextConfig;