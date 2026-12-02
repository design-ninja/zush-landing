import type { APIRoute } from 'astro';
import { resolveReleaseAssetUrl } from '@/utils/releaseAssetUrl';

export const prerender = false;

// Release binaries (DMGs and Sparkle deltas) live as GitHub release assets;
// this route keeps every historical zushapp.com/releases/* URL working —
// the Sparkle appcast enclosures and the Homebrew cask both point here.
export const GET: APIRoute = ({ params }) => {
  const targetUrl = resolveReleaseAssetUrl(params.file ?? '');

  if (!targetUrl) {
    return new Response('Not found', { status: 404 });
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: targetUrl,
      'Cache-Control': 'public, max-age=300',
    },
  });
};
