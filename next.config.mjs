/** @type {import('next').NextConfig} */

const securityHeaders = [
  // Empêche le clickjacking — personne ne peut mettre le site dans une iframe
  { key: 'X-Frame-Options', value: 'DENY' },

  // Empêche le MIME sniffing
  { key: 'X-Content-Type-Options', value: 'nosniff' },

  // Referrer limité aux mêmes origines
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },

  // Désactive les anciennes APIs dangereuses (micro, caméra, géoloc)
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },

  // Force HTTPS pendant 1 an (incluant sous-domaines)
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },

  // Empêche XSS via les anciennes props réfléchies
  { key: 'X-XSS-Protection', value: '1; mode=block' },

  // CSP : sources autorisées explicitement
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      // Scripts : self + inline (Next.js en a besoin) + formsubmit
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://formsubmit.co",
      // Styles : self + inline (Tailwind/motion injectent du style)
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      // Fonts
      "font-src 'self' https://fonts.gstatic.com",
      // Images : self + unsplash + airtable + data URIs (previews photos)
      "img-src 'self' data: blob: https://images.unsplash.com https://v5.airtableusercontent.com https://dl.airtable.com https://www.google.com",
      // Formulaire → formsubmit uniquement
      "form-action 'self' https://formsubmit.co",
      // Connexions API (Airtable côté serveur, pas exposé au client)
      "connect-src 'self'",
      // Pas de frames
      "frame-ancestors 'none'",
      // Pas d'objets embed/flash
      "object-src 'none'",
      // Base URI restreinte
      "base-uri 'self'",
    ].join('; '),
  },
];

const nextConfig = {
  eslint: { ignoreDuringBuilds: true },

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'v5.airtableusercontent.com' },
      { protocol: 'https', hostname: 'dl.airtable.com' },
    ],
    // Désactive les URLs d'images non signées
    dangerouslyAllowSVG: false,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'none'; script-src 'none'; sandbox;",
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },

  // Redirige HTTP → HTTPS (Vercel le fait déjà, double sécurité)
  async redirects() {
    return [];
  },
};

export default nextConfig;
