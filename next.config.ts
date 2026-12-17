import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // NEXT_PUBLIC_* env'leri bazen (değişken tanımsız/build env'i yoksa) client
  // bundle'ına inline edilmez; runtime'da process.env okuması kalır ve devtools
  // ile process.env enjekte edilerek bayrak client-side açılabilir. `env` mapping
  // değişkeni HER build'de string literal olarak gömer (tanımsızsa "").
  // Kampanya bayrağı: NEXT_PUBLIC_HERO_APPLY_ENABLED=true ayarlanıp yeniden build.
  env: {
    NEXT_PUBLIC_HERO_APPLY_ENABLED: process.env.NEXT_PUBLIC_HERO_APPLY_ENABLED ?? "",
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.timerightproduction.org',
      },
      {
        protocol: 'https',
        hostname: 'timerightproduction.org',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
