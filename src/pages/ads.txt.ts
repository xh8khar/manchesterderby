import type { APIRoute } from 'astro';
import { config } from '../config';

export const GET: APIRoute = () => {
  const publisherId = config.ads.client.replace(/^ca-/, '');
  if (!publisherId) {
    return new Response('', { status: 404 });
  }
  return new Response(`google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
