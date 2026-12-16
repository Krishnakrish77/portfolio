import type { APIRoute } from 'astro';
import { profile, seo } from '../data/site';
import { url } from '../utils/url';

export const GET: APIRoute = () => {
  const manifest = {
    name: `${profile.name} - Portfolio`,
    short_name: 'Sarukrishna',
    description: seo.description,
    start_url: url('/'),
    scope: url('/'),
    display: 'standalone',
    background_color: '#f1f5fc',
    theme_color: '#050b17',
    icons: [
      {
        src: url('/favicon.svg'),
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: url('/apple-touch-icon.png'),
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
