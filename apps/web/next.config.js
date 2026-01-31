/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // 빌드 시 ESLint 경고를 무시 (개발 중에는 IDE/에디터에서 확인)
    // TODO: 점진적으로 경고 수정 후 이 옵션 제거
    ignoreDuringBuilds: true,
  },
  images: {
    domains: [],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  // Tailwind CSS 설정
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  // WebWorker 지원
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.output.publicPath = '/_next/';
    }
    return config;
  },
};

module.exports = nextConfig;
