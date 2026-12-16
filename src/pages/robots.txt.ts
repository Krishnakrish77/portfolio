import type { APIRoute } from 'astro';
import { url } from '../utils/url';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? 'https://krishnakrish77.github.io';
  const sitemapUrl = new URL(url('/sitemap-index.xml'), origin).toString();

  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemapUrl}`, ''].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
