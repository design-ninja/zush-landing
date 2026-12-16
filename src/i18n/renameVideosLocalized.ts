import type { BenchmarkTable } from '@/data/benchmarkResults';
import type { LandingWorkflow } from '@/data/landingWorkflows';
import type { Locale } from '@/i18n/config';
import type { FAQCopyItem } from '@/i18n/copy';
import de from './renameVideos/de.json';
import fr from './renameVideos/fr.json';
import es from './renameVideos/es.json';
import ptBr from './renameVideos/pt-br.json';
import it from './renameVideos/it.json';
import nl from './renameVideos/nl.json';
import tr from './renameVideos/tr.json';
import ja from './renameVideos/ja.json';
import ko from './renameVideos/ko.json';
import zhCn from './renameVideos/zh-cn.json';

type NonDefaultLocale = Exclude<Locale, 'en'>;

export interface RenameVideosLocaleCopy {
  definitionText: string;
  workflow: LandingWorkflow;
  examples: {
    eyebrow: string;
    title: string;
    intro: string;
    columns: string[];
    note: string;
    linkLabel: string;
  };
  faqItems: FAQCopyItem[];
}

export const RENAME_VIDEOS_LOCALIZED: Record<NonDefaultLocale, RenameVideosLocaleCopy> = {
  de, fr, es, 'pt-br': ptBr, it, nl, tr, ja, ko, 'zh-cn': zhCn,
};

/** English guides whose translations are linked from the localized page. */
export const RENAME_VIDEOS_GUIDES = [
  'best-ai-file-renamer-tools-2026',
  'best-ai-file-renamer-tools-mac-compared',
  'best-ai-file-renamer-tools-windows-compared',
  'batch-rename-files-windows-11',
];

// Read off the final frames of VIDEO_RENAME_DEMO_VIDEO and
// WINDOWS_VIDEO_RENAME_DEMO_VIDEO. Update when either demo is re-recorded.
const DEMO_RESULTS = [
  ['IMG_4382.MOV', 'Cooking Spaghetti Tutorial.MOV', 'Cooking Spaghetti In Pot.MOV'],
  ['export_final(2).mp4', 'Sanica Yapika Street Footages.mp4', 'Busy City Street Pedestrians.mp4'],
  ['Screen Recording 2026-10-22 at 14.05.31.mov', 'Pulse Analytics Weekly Overview Screen Recording.mov', 'Pulse Analytics Weekly Overview.mov'],
  ['Screen Recording 2026-10-24 at 09.12.07.mov', 'AI Rename App Screen Recording.mov', 'AI Rename Application Screen Recording.mov'],
  ['video_2026-10-12_16-41.mp4', 'Camel Ride In The Desert.mp4', 'People Riding Camels In Desert.mp4'],
  ['DJI_0042.MP4', 'Barcelona Cityscape Aerial Sunset View.MP4', 'Barcelona City Skyline Sunset View.MP4'],
];

export function getVideoDemoResults(locale: NonDefaultLocale): BenchmarkTable {
  const { linkLabel, ...copy } = RENAME_VIDEOS_LOCALIZED[locale].examples;
  return {
    id: 'video-demo-results',
    ...copy,
    rows: DEMO_RESULTS,
    fileRows: true,
    links: [{ label: linkLabel, href: '/docs/audio-video' }],
  };
}
