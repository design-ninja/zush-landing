import { execSync } from 'node:child_process';

// Build-time only (spawns git). Do not import from modules that reach a client bundle.

const gitDateCache = new Map<string, string | null>();

/** Committer date of the last commit that touched `filePath`, or null when git cannot say. */
export function getGitDate(filePath: string): string | null {
  const cached = gitDateCache.get(filePath);
  if (cached !== undefined) return cached;

  const date = readGitDate(filePath);
  gitDateCache.set(filePath, date);
  return date;
}

function readGitDate(filePath: string): string | null {
  try {
    const output = execSync(`git log -1 --format=%cI -- ${JSON.stringify(filePath)}`, {
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();

    return output || null;
  } catch {
    return null;
  }
}
