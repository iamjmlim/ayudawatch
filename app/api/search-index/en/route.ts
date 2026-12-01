import { buildSearchIndex } from '@/lib/search-index';

// Prerendered at build time: the search page fetches this once, only when someone searches.
export function GET() {
  return Response.json(buildSearchIndex('en'), { headers: { 'Cache-Control': 'public, max-age=3600' } });
}
