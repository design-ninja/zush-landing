import { MCP_FEATURES } from '@/i18n/mcpFeatures';
import { mediaUrl } from '@/utils/mediaUrl';

export type ShowcaseTheme = 'light' | 'dark';

interface ThemeAwareMedia {
  light: string;
  dark: string;
}

export interface ShowcaseVideoAsset {
  id: string;
  title: string;
  description: string;
  sources: ThemeAwareMedia;
  posters: ThemeAwareMedia;
}

export interface ShowcaseScreenshotAsset {
  id: string;
  title: string;
  description: string;
  images: ThemeAwareMedia;
  video?: ThemeAwareMedia;
  alt: string;
}

export interface ResolvedShowcaseVideoMedia {
  source: string;
  poster: string;
}

export interface DemoVideoAsset {
  sources: ThemeAwareMedia;
  posters: ThemeAwareMedia;
  width: number;
  height: number;
}

// The full-desktop demo recording that sits under the hero on the homepage and
// on /mac. Both are macOS captures.
export const MAC_DEMO_VIDEO: DemoVideoAsset = {
  sources: {
    light: '/videos/demo-light.mp4',
    dark: '/videos/demo-dark.mp4',
  },
  posters: {
    light: '/videos/posters/demo-light.webp',
    dark: '/videos/posters/demo-dark.webp',
  },
  width: 2560,
  height: 1440,
};

// Folder sorting demo (macOS): a mixed folder, a plain-language Folder rule, the
// proposed folders, and the sorted result. Recorded with zush-app scripts/demo-video.
export const FOLDER_SORTING_DEMO_VIDEO: DemoVideoAsset = {
  sources: {
    light: '/videos/folder-sorting-demo-light.mp4',
    dark: '/videos/folder-sorting-demo-dark.mp4',
  },
  posters: {
    light: '/videos/posters/folder-sorting-demo-light.webp',
    dark: '/videos/posters/folder-sorting-demo-dark.webp',
  },
  width: 2560,
  height: 1440,
};

// The same folder sorting story recorded in Zush for Windows.
export const WINDOWS_FOLDER_SORTING_DEMO_VIDEO: DemoVideoAsset = {
  sources: {
    light: '/videos/windows/folder-sorting-demo-light.mp4',
    dark: '/videos/windows/folder-sorting-demo-dark.mp4',
  },
  posters: {
    light: '/videos/posters/folder-sorting-demo-windows-light.webp',
    dark: '/videos/posters/folder-sorting-demo-windows-dark.webp',
  },
  width: 2816,
  height: 1584,
};

// Video renaming demo: generic camera, screen-recording, and export names turned
// into descriptive ones from sampled frames. Same story on Mac and Windows.
export const VIDEO_RENAME_DEMO_VIDEO: DemoVideoAsset = {
  sources: {
    light: '/videos/video-rename-demo-light.mp4',
    dark: '/videos/video-rename-demo-dark.mp4',
  },
  posters: {
    light: '/videos/posters/video-rename-demo-light.webp',
    dark: '/videos/posters/video-rename-demo-dark.webp',
  },
  width: 2560,
  height: 1440,
};

export const WINDOWS_VIDEO_RENAME_DEMO_VIDEO: DemoVideoAsset = {
  sources: {
    light: '/videos/windows/video-rename-demo-light.mp4',
    dark: '/videos/windows/video-rename-demo-dark.mp4',
  },
  posters: {
    light: '/videos/posters/video-rename-demo-windows-light.webp',
    dark: '/videos/posters/video-rename-demo-windows-dark.webp',
  },
  width: 2816,
  height: 1584,
};

// The Windows desktop demo has matching recordings and posters for both themes.
export const WINDOWS_DEMO_VIDEO: DemoVideoAsset = {
  sources: {
    light: '/videos/windows/zush-batch-rename.mp4',
    dark: '/videos/windows/zush-batch-rename-dark.mp4',
  },
  posters: {
    light: '/videos/posters/demo-windows.webp',
    dark: '/videos/posters/demo-windows-dark.webp',
  },
  width: 2816,
  height: 1584,
};

const SHOWCASE_VIDEOS: ShowcaseVideoAsset[] = [
  {
    id: 'batch-rename',
    title: 'Batch Rename',
    description: 'Batch rename files with AI based on their actual content',
    sources: {
      light: '/videos/zush-batch-rename.mp4',
      dark: '/videos/zush-batch-rename-dark.mp4',
    },
    posters: {
      light: '/videos/posters/batch-rename.webp',
      dark: '/videos/posters/batch-rename-dark.webp',
    },
  },
  {
    id: 'monitor',
    title: 'Folder Monitoring',
    description: 'Automatically rename selected file types as they appear',
    sources: {
      light: '/videos/zush-monitor.mp4',
      dark: '/videos/zush-monitor-dark.mp4',
    },
    posters: {
      light: '/videos/posters/monitor.webp',
      dark: '/videos/posters/monitor-dark.webp',
    },
  },
  {
    id: 'naming',
    title: 'Naming Patterns',
    description: 'Create reusable naming patterns with flexible variables',
    sources: {
      light: '/videos/zush-naming-pattern.mp4',
      dark: '/videos/zush-naming-pattern-dark.mp4',
    },
    posters: {
      light: '/videos/posters/naming.webp',
      dark: '/videos/posters/naming-dark.webp',
    },
  },
  {
    id: 'tags',
    title: 'Smart Tags',
    description: 'Add searchable Finder tags and metadata to files on Mac',
    sources: {
      light: '/videos/zush-tags.mp4',
      dark: '/videos/zush-tags.mp4',
    },
    posters: {
      light: '/videos/posters/tags.webp',
      dark: '/videos/posters/tags.webp',
    },
  },
  {
    id: 'custom-prompts',
    title: 'Custom Prompts',
    description: 'Guide filename generation with your own instructions',
    sources: {
      light: '/videos/zush-custom-prompts.mp4',
      dark: '/videos/zush-custom-prompts-dark.mp4',
    },
    posters: {
      light: '/videos/posters/custom-prompts.webp',
      dark: '/videos/posters/custom-prompts-dark.webp',
    },
  },
  {
    id: 'byok',
    title: 'BYOK',
    description: 'Connect your own AI provider for unlimited renaming',
    sources: {
      light: '/videos/zush-byok.mp4',
      dark: '/videos/zush-byok-dark.mp4',
    },
    posters: {
      light: '/videos/posters/byok.webp',
      dark: '/videos/posters/byok-dark.webp',
    },
  },
  {
    id: 'folder-sorting',
    title: 'AI Folder Sorting',
    description: 'Sort a mixed folder into folders with a plain-language Folder rule',
    sources: FOLDER_SORTING_DEMO_VIDEO.sources,
    posters: FOLDER_SORTING_DEMO_VIDEO.posters,
  },
  {
    id: 'windows-folder-sorting',
    title: 'AI Folder Sorting on Windows',
    description: 'Sort a mixed folder into folders with a plain-language Folder rule in Zush for Windows',
    sources: WINDOWS_FOLDER_SORTING_DEMO_VIDEO.sources,
    posters: WINDOWS_FOLDER_SORTING_DEMO_VIDEO.posters,
  },
  {
    id: 'video-rename',
    title: 'AI Video Renaming',
    description: 'Rename screen recordings, camera clips, and exports by what they show',
    sources: VIDEO_RENAME_DEMO_VIDEO.sources,
    posters: VIDEO_RENAME_DEMO_VIDEO.posters,
  },
  {
    id: 'windows-batch-rename',
    title: 'Batch Rename on Windows',
    description: 'Batch rename files with AI based on their actual content in Zush for Windows',
    sources: WINDOWS_DEMO_VIDEO.sources,
    posters: WINDOWS_DEMO_VIDEO.posters,
  },
];

function mcpScreenshot(platform: 'macos' | 'windows'): ShowcaseScreenshotAsset {
  const { title, description, alt } = MCP_FEATURES.en;
  const path = `/images/showcase/${platform}/mcp`;
  return { id: 'mcp', title, description, alt, images: { light: `${path}-light.webp`, dark: `${path}-dark.webp` } };
}

export const MACOS_SHOWCASE_SCREENSHOTS: ShowcaseScreenshotAsset[] = [
  {
    id: 'batch-rename',
    title: 'Batch Rename',
    description: 'Batch rename files with AI based on their actual content',
    images: {
      light: '/images/showcase/macos/batch-rename-light.webp',
      dark: '/images/showcase/macos/batch-rename-dark.webp',
    },
    alt: 'Batch rename results in Zush for macOS',
  },
  {
    id: 'custom-ai-blocks',
    title: 'Custom AI Blocks',
    description: 'Describe what AI should extract and reuse it as your own naming block',
    images: {
      light: '/images/showcase/macos/custom-ai-blocks-light.webp',
      dark: '/images/showcase/macos/custom-ai-blocks-dark.webp',
    },
    alt: 'Custom AI Blocks in the Naming Blocks picker in Zush for macOS',
  },
  {
    id: 'folder-sorting',
    title: 'AI Folder Sorting',
    description: 'Group files by content with optional AI folder sorting',
    images: { light: '/images/showcase/macos/folder-sorting-light.webp', dark: '/images/showcase/macos/folder-sorting-dark.webp' },
    alt: 'Zush grouping documents, design files, and photos into folders on Mac',
  },
  {
    id: 'duplicates',
    title: 'Duplicate Detection',
    description: 'Find exact copies and keep them, mark them in the name, or move them to the Trash',
    images: { light: '/images/showcase/macos/duplicates-template-light.webp', dark: '/images/showcase/macos/duplicates-template-dark.webp' },
    alt: 'The Remove Duplicates template in Zush marking three exact copies to move to the Trash while the originals keep their names',
  },
  {
    id: 'monitor',
    title: 'Folder Monitoring',
    description: 'Automatically rename new files as they appear',
    images: {
      light: '/images/showcase/macos/monitor-light.webp',
      dark: '/images/showcase/macos/monitor-dark.webp',
    },
    alt: 'Folder monitoring settings in Zush for macOS',
  },
  {
    id: 'activity',
    title: 'Activity History',
    description: 'Review recent renames and undo changes when needed',
    images: {
      light: '/images/showcase/macos/activity-light.webp',
      dark: '/images/showcase/macos/activity-dark.webp',
    },
    alt: 'Activity history in Zush for macOS',
  },
  {
    id: 'statistics',
    title: 'Statistics',
    description: 'See rename volume, Monitor share, activity, and file type trends',
    images: {
      light: '/images/showcase/macos/statistics-light.webp',
      dark: '/images/showcase/macos/statistics-dark.webp',
    },
    alt: 'Statistics dashboard in Zush for macOS',
  },
  {
    id: 'templates',
    title: 'Templates',
    description: 'Save reusable rename setups for repeated AI Rename and Monitor workflows',
    images: {
      light: '/images/showcase/macos/templates-light.webp',
      dark: '/images/showcase/macos/templates-dark.webp',
    },
    alt: 'Reusable templates list in Zush for macOS',
  },
  {
    id: 'naming-blocks',
    title: 'Naming Blocks',
    description: 'Build filenames from your file content using 145+ ready-made blocks',
    images: {
      light: '/images/showcase/macos/naming-blocks-light.webp',
      dark: '/images/showcase/macos/naming-blocks-dark.webp',
    },
    alt: 'Naming Blocks catalog in Zush for macOS',
  },
  {
    id: 'custom-prompts',
    title: 'Custom Prompts',
    description: 'Guide filename generation with your own instructions',
    images: {
      light: '/images/showcase/macos/custom-prompts-light.webp',
      dark: '/images/showcase/macos/custom-prompts-dark.webp',
    },
    alt: 'Custom prompt editor in Zush for macOS',
  },
  {
    id: 'zush-cloud-ai',
    title: 'Zush Cloud AI',
    description: 'Start renaming immediately with managed cloud analysis and no setup',
    images: {
      light: '/images/showcase/macos/zush-cloud-ai-light.webp',
      dark: '/images/showcase/macos/zush-cloud-ai-dark.webp',
    },
    alt: 'Zush Cloud AI selected in AI Modes for macOS',
  },
  {
    id: 'offline-mode',
    title: 'Offline Mode',
    description: 'Run supported analysis on your Mac with LM Studio or Ollama',
    images: {
      light: '/images/showcase/macos/ollama-light.webp',
      dark: '/images/showcase/macos/ollama-dark.webp',
    },
    alt: 'Ollama in Zush for Mac with one model for file analysis and one for folder sorting',
  },
  {
    id: 'byok',
    title: 'BYOK',
    description: 'Connect your own cloud AI provider and model',
    images: {
      light: '/images/showcase/macos/byok-light.webp',
      dark: '/images/showcase/macos/byok-dark.webp',
    },
    alt: 'Bring your own key settings in Zush for macOS',
  },
  mcpScreenshot('macos'),
  {
    id: 'template-transfer',
    title: 'Import / Export Templates',
    description: 'Share and back up reusable naming workflows with .zushtemplates files',
    images: { light: '/images/showcase/macos/template-transfer-light.webp', dark: '/images/showcase/macos/template-transfer-dark.webp' },
    alt: 'Import Templates and Export All Templates in the Zush Templates menu',
  },
];

export const WINDOWS_SHOWCASE_SCREENSHOTS: ShowcaseScreenshotAsset[] = [
  {
    id: 'batch-rename',
    title: 'Batch Rename',
    description: 'Batch rename files with AI based on their actual content',
    images: {
      light: '/images/showcase/windows/batch-rename-light.webp',
      dark: '/images/showcase/windows/batch-rename-dark.webp',
    },
    video: {
      light: '/videos/windows/zush-batch-rename.mp4',
      dark: '/videos/windows/zush-batch-rename-dark.mp4',
    },
    alt: 'Batch rename workflow in Zush for Windows',
  },
  {
    id: 'folder-sorting',
    title: 'AI Folder Sorting',
    description: 'Group files into folders automatically or with your own rules',
    images: { light: '/images/showcase/windows/folder-sorting-light.webp', dark: '/images/showcase/windows/folder-sorting-dark.webp' },
    alt: 'Automatic AI folder grouping in Zush for Windows',
  },
  {
    id: 'duplicates',
    title: 'Duplicate Detection',
    description: 'Find exact copies and keep them, mark them in the name, or move them to the Recycle Bin',
    images: { light: '/images/showcase/windows/duplicates-template-light.webp', dark: '/images/showcase/windows/duplicates-template-dark.webp' },
    alt: 'The Remove Duplicates template in Zush for Windows marking three exact copies to move to the Recycle Bin while the originals keep their names',
  },
  {
    id: 'monitor',
    title: 'Folder Monitoring',
    description: 'Automatically rename new files as they appear',
    images: {
      light: '/images/showcase/windows/monitor-light.webp',
      dark: '/images/showcase/windows/monitor-dark.webp',
    },
    alt: 'Folder monitoring settings in Zush for Windows',
  },
  {
    id: 'activity',
    title: 'Activity History',
    description: 'Review recent renames and undo changes when needed',
    images: {
      light: '/images/showcase/windows/activity-light.webp',
      dark: '/images/showcase/windows/activity-dark.webp',
    },
    alt: 'Activity history and undo workflow in Zush for Windows',
  },
  {
    id: 'statistics',
    title: 'Statistics',
    description: 'See rename totals and recent processing insights',
    images: {
      light: '/images/showcase/windows/statistics-light.webp',
      dark: '/images/showcase/windows/statistics-dark.webp',
    },
    alt: 'Rename statistics in Zush for Windows',
  },
  {
    id: 'templates',
    title: 'Smart Rename Templates',
    description: 'Reuse setups for invoices, media, screenshots, and more',
    images: {
      light: '/images/showcase/windows/templates-light.webp',
      dark: '/images/showcase/windows/templates-dark.webp',
    },
    alt: 'Smart Rename templates in Zush for Windows',
  },
  {
    id: 'naming-blocks',
    title: 'Naming Blocks',
    description: 'Build structured names from detected fields and custom formats',
    images: {
      light: '/images/showcase/windows/naming-blocks-light.webp',
      dark: '/images/showcase/windows/naming-blocks-dark.webp',
    },
    alt: 'Naming Blocks editor in Zush for Windows',
  },
  {
    id: 'custom-ai-blocks',
    title: 'Custom AI Blocks',
    description: 'Describe what AI should extract and reuse it as your own naming block',
    images: {
      light: '/images/showcase/windows/custom-ai-blocks-light.webp',
      dark: '/images/showcase/windows/custom-ai-blocks-dark.webp',
    },
    alt: 'Custom AI Block editor in Zush for Windows',
  },
  {
    id: 'custom-prompts',
    title: 'Custom Prompts',
    description: 'Guide filename generation with your own instructions',
    images: {
      light: '/images/showcase/windows/custom-prompts-light.webp',
      dark: '/images/showcase/windows/custom-prompts-dark.webp',
    },
    alt: 'Custom prompt settings in Zush for Windows',
  },
  {
    id: 'byok',
    title: 'BYOK',
    description: 'Connect your own AI provider for unlimited renaming',
    images: {
      light: '/images/showcase/windows/byok-light.webp',
      dark: '/images/showcase/windows/byok-dark.webp',
    },
    alt: 'Bring your own key setup in Zush for Windows',
  },
  mcpScreenshot('windows'),
  {
    id: 'offline-ai',
    title: 'Offline AI mode',
    description: 'Process supported files offline with private local models via LM Studio or Ollama',
    images: {
      light: '/images/showcase/windows/offline-ai-light.webp',
      dark: '/images/showcase/windows/offline-ai-dark.webp',
    },
    alt: 'Ollama in Zush for Windows with one model for file analysis and one for folder sorting',
  },
  {
    id: 'template-transfer',
    title: 'Import and Export Templates',
    description: 'Reuse naming templates, custom AI blocks, and folder rules on another computer',
    images: { light: '/images/showcase/windows/template-transfer-light.webp', dark: '/images/showcase/windows/template-transfer-dark.webp' },
    alt: 'Import and export naming templates in Zush for Windows',
  },
];

const SHOWCASE_VIDEO_BY_SRC = Object.fromEntries(
  SHOWCASE_VIDEOS.flatMap((video) => [
    [video.sources.light, video],
    [video.sources.dark, video],
  ]),
) as Record<string, ShowcaseVideoAsset>;

export function resolveShowcaseVideoMedia(
  asset: ShowcaseVideoAsset,
  theme: ShowcaseTheme,
): ResolvedShowcaseVideoMedia {
  return {
    source: mediaUrl(asset.sources[theme]),
    poster: asset.posters[theme],
  };
}

export function getShowcaseVideoBySrc(src?: string | null) {
  if (!src) {
    return undefined;
  }

  return SHOWCASE_VIDEO_BY_SRC[src];
}
