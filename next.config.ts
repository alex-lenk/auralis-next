import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  // Самодостаточная сборка для сервера: .next/standalone/server.js + только нужные node_modules
  output: 'standalone',
  reactCompiler: true,
  allowedDevOrigins: ['auralis.alexlenk.local'],
  async rewrites() {
    return [
      {
        source: '/api/v1/playlist/:mode.m3u8',
        destination: '/api/v1/playlist/:mode',
      },
    ];
  },
};

export default withNextIntl(nextConfig);
