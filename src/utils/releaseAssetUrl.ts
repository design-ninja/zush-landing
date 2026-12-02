import manifest from '@/data/releasesManifest.json';

const RELEASES_BASE = 'https://github.com/design-ninja/zush-releases/releases/download';

interface ReleaseManifestEntry {
  tag: string;
  asset: string;
}

const releaseManifest = manifest as Record<string, ReleaseManifestEntry>;

export function resolveReleaseAssetUrl(file: string): string | null {
  const entry = releaseManifest[file];
  if (!entry) return null;
  return `${RELEASES_BASE}/${entry.tag}/${entry.asset}`;
}
