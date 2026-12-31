import type { NextConfig } from 'next';

const BASE = '/2026-year-in-review';

const nextConfig: NextConfig = {
  basePath: BASE,
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: '/', destination: `${BASE}/us`, basePath: false, permanent: false },
      { source: '/', destination: '/us', permanent: false },
    ];
  },
};

export default nextConfig;
