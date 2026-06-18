/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: [
      'en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'pl', 'ru', 'ja',
      'zh-CN', 'zh-TW', 'ko', 'ar', 'he', 'hi', 'tr', 'vi', 'th',
      'id', 'ms', 'tl', 'sv', 'da', 'fi', 'no', 'cs', 'sk', 'hu', 'ro'
    ],
    defaultLocale: 'en',
    localeDetection: true,
  },
  images: {
    domains: ['s3.amazonaws.com'],
  },
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-DNS-Prefetch-Control', value: 'on' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' wss: https:; frame-ancestors 'none';" }
      ],
    },
  ],
};

module.exports = nextConfig;
