import { NEAT_NET_TRICKS_REVIEW } from './neatNetTricksReview';

/**
 * First-hand test results shown on the product pages. Every figure comes from
 * the published README and CSV files in public/benchmarks; update both together.
 */
export interface BenchmarkTable {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  columns: string[];
  rows: string[][];
  /** Rows are files rather than apps: no highlighted first row, long names may wrap. */
  fileRows?: boolean;
  note: string;
  links: Array<{ label: string; href: string }>;
  /** Independent editorial quote shown under our own test. */
  quote?: { text: string; author: string; publication: string; verdict: string; href: string };
}

const neatNetTricksQuote = (text: string) => ({
  text,
  author: NEAT_NET_TRICKS_REVIEW.author,
  publication: NEAT_NET_TRICKS_REVIEW.publication,
  verdict: NEAT_NET_TRICKS_REVIEW.verdict,
  href: NEAT_NET_TRICKS_REVIEW.href,
});

const SORTER_COLUMNS = ['App', 'Files moved into folders', 'Files renamed', 'Exact copies found'];

export const MAC_SORTER_RESULTS: BenchmarkTable = {
  id: 'mac-sorter-test',
  eyebrow: 'Tested on a Mac, December 2026',
  title: 'Zush sorted and renamed all 33 files in one pass',
  intro:
    'We gave five Mac apps the same messy folder of invoices, scans, photos, and other everyday files, with 3 exact copies mixed in. Zush showed its folder plan in about 21 seconds.',
  columns: SORTER_COLUMNS,
  rows: [
    ['Zush', '33 of 33', '33', '3 of 3'],
    ['Files Magic AI', '33 of 33', '0', '0'],
    ['Floxtop', '33 of 33', '0', '0'],
    ['Sortio', '30 of 33, copies set aside', '0', '3 of 3'],
    ['RenameClick', '26 of 33', '26', '0'],
  ],
  note: 'We make Zush and ran this test ourselves on December 1, 2026. Every app got a fresh copy of the folder and its default settings. Zush ran on PRO, the others on free plans or demos. Undo restored the folder in all five.',
  links: [
    { label: 'Read the full Mac test', href: '/blog/best-ai-file-organizers-mac#hands-on-test-five-mac-apps-sort-the-same-33-files' },
    { label: 'How we tested', href: '/benchmarks/mac-ai-sorters-2026-12-01/README.md' },
    { label: 'Results for every file (CSV)', href: '/benchmarks/mac-ai-sorters-2026-12-01/results.csv' },
  ],
  quote: neatNetTricksQuote(NEAT_NET_TRICKS_REVIEW.verdictQuote),
};

export const WINDOWS_SORTER_RESULTS: BenchmarkTable = {
  id: 'windows-sorter-test',
  eyebrow: 'Tested on Windows, November 2026',
  title: 'One paragraph of rules put 32 of 33 files in the right folder',
  intro:
    'We described eight household folders, such as Travel and Work & Pay, in one paragraph of Folder rules. Zush read each file, renamed it, and filed it. Three other Windows apps got the same folder.',
  columns: SORTER_COLUMNS,
  rows: [
    ['Zush with Folder rules', '33 of 33', '33', '3 of 3'],
    ['Zush on Auto', '33 of 33', '33', '3 of 3'],
    ['Sortio, default settings', '17 of 33', '0', '0'],
    ['Sortio, content analysis on', '33 of 33', '0', '0'],
    ['Sortio, renaming and duplicates on too', '30 of 33, copies set aside', '4', '3 of 3'],
    ['AI File Sorter', '32 of 33', '0', '0'],
    ['RenameClick', '21 of 33', '21', 'Marked the originals'],
  ],
  note: 'We make Zush and ran this test ourselves on November 25 and 30, 2026. Every app got a fresh copy of the folder. Zush ran on PRO, the others on free plans. Undo restored the folder in every app except RenameClick, where 3 copies kept their new names.',
  links: [
    { label: 'Read the full Windows test', href: '/blog/best-ai-file-sorters#hands-on-test-four-sorters-the-same-33-files' },
    { label: 'How we tested', href: '/benchmarks/windows-ai-sorters-2026-11-30/README.md' },
    { label: 'Results for every file (CSV)', href: '/benchmarks/windows-ai-sorters-2026-11-30/results.csv' },
  ],
  quote: neatNetTricksQuote(NEAT_NET_TRICKS_REVIEW.sortingQuote),
};

export const WINDOWS_RENAMER_RESULTS: BenchmarkTable = {
  id: 'windows-renamer-test',
  eyebrow: 'Tested on Windows 11, November 2026',
  title: 'Zush scored 94.8 out of 100 in our Windows renamer test',
  intro:
    'Six AI renamers got the same 30 files: PDFs, scans, Office documents, screenshots, and photos. Zush named all 30 in about 22 seconds, and one undo brought every original name back.',
  columns: ['App', 'Total score', 'Files renamed', 'Name accuracy', 'Needed before you start'],
  rows: [
    ['Zush', '94.8', '30 of 30', '8.5 of 10', 'Nothing'],
    ['NameQuick', '73.0', '30 of 30', '9.3 of 10', 'Nothing'],
    ['RenameClick', '70.2', '27 of 30', '8.2 of 10', 'Your own API key or a 4 GB model'],
    ['Renamer.ai', '56.8', '25 of 30', '7.8 of 10', 'An account'],
    ['FilesDesk', '52.5', '15 of 30', '4.0 of 10', 'An account'],
    ['AI Renamer', '37.2', '10 of 30', '2.2 of 10', 'A Google account'],
  ],
  note: 'We make Zush and ran this test ourselves on November 25, 2026. Names were graded blind. The total score also counts consistency, automation, safety, and everyday use. Zush ran on PRO and the others on free plans, some with file limits; RenameClick used our own API key.',
  links: [
    { label: 'Read the full comparison', href: '/blog/best-ai-file-renamer-tools-windows-compared' },
    { label: 'How we scored', href: '/benchmarks/windows-ai-renamers-2026-11-25/README.md' },
    { label: 'Every name (CSV)', href: '/benchmarks/windows-ai-renamers-2026-11-25/results.csv' },
  ],
};
