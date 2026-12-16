import { defineMiddleware } from 'astro:middleware';
import { nezlomitelneMezeryVHtml } from './lib/typografie';

/** Do každé HTML stránky doplní nezlomitelné mezery (viz src/lib/typografie.ts). */
export const onRequest = defineMiddleware(async (_kontext, dalsi) => {
  const odpoved = await dalsi();
  if (!odpoved.headers.get('content-type')?.includes('text/html')) return odpoved;
  const html = await odpoved.text();
  return new Response(nezlomitelneMezeryVHtml(html), {
    status: odpoved.status,
    statusText: odpoved.statusText,
    headers: odpoved.headers,
  });
});
