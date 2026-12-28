import type { APIRoute } from 'astro';
import mark from '../../public/entwining.svg?raw';

// Keep the original paths and trim the margins only at tab size.
export const GET: APIRoute = () => new Response(
  mark.replace('viewBox="0 0 512 512"', 'viewBox="72 84 352 352"'),
  { headers: { 'Content-Type': 'image/svg+xml' } },
);
