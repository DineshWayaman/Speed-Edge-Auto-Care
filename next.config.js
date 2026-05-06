/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["10.59.37.247"],
  experimental: {
    optimizeCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 768, 1024, 1280, 1920],
  },
};

module.exports = nextConfig;
