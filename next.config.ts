import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';
/** HTTPS-only directives are enabled when the public site URL is HTTPS (production). */
const isHttps = (process.env.NEXT_PUBLIC_SITE_URL ?? '').startsWith('https://');

/**
 * Content Security Policy (PRD §11.1). No third-party origins are allowed.
 * 'unsafe-inline' for scripts is required by Next.js for static pages without nonces;
 * all other sources are restricted to 'self'. When adding an analytics or booking provider,
 * add only its exact origin here.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  // Version 2 hotlinks stock photos from Unsplash's image CDN (replace with self-hosted photos for production).
  "img-src 'self' data: blob: https://images.unsplash.com",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  ...(isHttps ? ['upgrade-insecure-requests'] : []),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  ...(!isHttps ? [] : [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }]),
];

/**
 * Static export (e.g. GitHub Pages): STATIC_EXPORT=1 with optional NEXT_PUBLIC_BASE_PATH.
 * Built by scripts/build-static.mjs, which also removes the server-only parts (API, proxy).
 */
const isStatic = process.env.STATIC_EXPORT === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: { formats: ['image/avif', 'image/webp'] },
  experimental: { globalNotFound: true },
  ...(isStatic
    ? { output: 'export' as const, trailingSlash: true, basePath, images: { unoptimized: true } }
    : { headers }),
};

async function headers() {
  return [
    { source: '/:path*', headers: securityHeaders },
    { source: '/fonts/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
  ];
}

export default nextConfig;
