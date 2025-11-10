import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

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

export default withNextIntl(nextConfig);
