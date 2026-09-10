import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Image Optimization Strategy for Instant Fetching & Loading */
  images: {
    // Enable AVIF and WebP for up to 50% smaller file sizes & faster loading
    formats: ["image/avif", "image/webp"],
    // Allowed image quality levels
    qualities: [75, 90],
    // Caching images on CDN / browser for 1 year (31536000 seconds)
    minimumCacheTTL: 31536000,
    // Device screens breakpoint widths for automatic responsive srcset generation
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1920, 2048],
    // Component image widths for smaller thumbnails and cards
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Allow SVG rendering safely
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Authorized external image domains (CDNs, Unsplash, Cloudinary, AWS S3)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "s3.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.jamunsoap.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.jamunsoap.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
