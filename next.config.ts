import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@lobehub/ui'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.lobehub.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    ],
  },
  // Supabase environment variable hints
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
};

export default nextConfig;