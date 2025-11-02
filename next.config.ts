import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  async rewrites() {
    return [
      {
        source: '/api/v1/playlist/:mode.m3u8',
        destination: '/api/v1/playlist/:mode',
      },
    ];
  },
};

export default nextConfig;
