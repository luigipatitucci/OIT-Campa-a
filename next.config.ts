import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  
  reactStrictMode: true,
  
  // Image optimization for static export
  images: {
    unoptimized: true,
  },
  
  // Performance optimizations
  compress: true,
};

export default nextConfig;
