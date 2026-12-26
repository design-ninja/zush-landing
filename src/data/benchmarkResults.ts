import { PDF_TEST_ARCHIVE } from './datasetArchives';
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
  image?: { src: string; alt: string; caption: string; width: number; height: number };
  links: Array<{ label: string; href: string }>;
  /** Independent editorial quote shown under our own test. */
  quote?: {
    text: string;
    author: string;
    publication: string;
    verdict: string;
    href: string;
    /** Set on translated pages; the English page uses the defaults. */
    verdictLabel?: string;
    marks?: [string, string];
    note?: string;
  };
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

export const PDF_RENAMER_RESULTS: BenchmarkTable = {
  id: 'pdf-renamer-test',
  eyebrow: 'Tested on 9 PDFs, December 2026',
  title: 'Zush read all 9 PDFs, including 4 scans with no text layer',
  intro:
    'We dropped 9 everyday PDFs into Zush in one batch. All the names were ready to review in about 4.5 seconds, and each of the 8 documents with a printed date got the right one in its name.',
  columns: ['Original file', 'Type', 'Name from Zush'],
  rows: [
    ['scan0001.pdf', 'Scan', 'Riverside Energy Co. Electricity Statement October 2026 2026-10.pdf'],
    ['scan_20261103.pdf', 'Scan', 'Aquaclean Appliances Front-Load Washing Machine AQ-W8 Pro Warranty Certificate 2026-11-02.pdf'],
    ['Scan 2026-11-01 08.15.pdf', 'Scan', 'Brightwater Logistics Ltd Payslip October 2026 Sam Ortega 2026-10-30.pdf'],
    ['doc04512320261113.pdf', 'Scan', 'City Of Riverton Parking Citation 0773415 2026-11-13.pdf'],
    ['invoice.pdf', 'Text PDF', 'Northwind Design Studio Invoice NDS-2026-0418 2026-11-04.pdf'],
    ['quote.pdf', 'Text PDF', 'Summit Home Renovations Estimate E-1182 Jordan Ellis Kitchen Renovation 2026-11-16.pdf'],
    ['download (1).pdf', 'Text PDF', 'Eurorail Connect Train Ticket 5521-884-0137 2026-12-17.pdf'],
    ['statement.pdf', 'Text PDF', 'Keystone Mutual Insurance Policy Renewal Notice KM-AUTO-664120 2027-01-01.pdf'],
    ['CV_final_v2.pdf', 'Text PDF', 'Priya Natarajan Resume Final V2.pdf'],
  ],
  fileRows: true,
  note: 'Run on a Mac with Zush 3.32.4 on December 17, 2026. The template was AI Title plus one Custom AI block that asks for the date printed in the document. Zush renamed the files after we approved the names, and their contents stayed identical (checked by SHA-256). In our 30-file Mac test of seven AI renamers on December 1, Zush had the highest total score, 94.1 out of 100.',
  image: {
    src: '/images/blog/zush-mac-nine-pdfs-ai-names.webp',
    width: 1840,
    height: 1400,
    alt: 'Zush for Mac listing nine test PDFs with proposed names built from AI Title and a Content Date block.',
    caption: 'The same 9 PDFs in Zush for Mac before applying. This is a repeat run, so a few names are worded differently from the table. Content Date is the Custom AI block from the test.',
  },
  links: [
    { label: 'Read the 30-file Mac test', href: '/blog/best-ai-file-renamer-tools-mac-compared' },
    { label: 'How we tested and the block we used', href: '/benchmarks/pdf-ai-renamers-2026-12-17/README.md' },
    { label: 'Every name (CSV)', href: '/benchmarks/pdf-ai-renamers-2026-12-17/results.csv' },
    { label: 'Test data and PDFs on Zenodo (DOI)', href: PDF_TEST_ARCHIVE.doiUrl },
  ],
};

export const SCAN_RENAMER_RESULTS: BenchmarkTable = {
  id: 'scan-renamer-test',
  eyebrow: 'Tested on 4 scans, December 2026',
  title: 'Zush named all 4 image-only scans correctly',
  intro:
    'These PDFs are pictures of a page with no text layer, the kind a scanner or copier saves. Zush read each one and put the date printed on the document in the new name, even when the scanner had already stamped its own date on the file.',
  columns: ['Scanner file', 'What it is', 'Name from Zush'],
  rows: [
    ['scan0001.pdf', 'Electricity statement', 'Riverside Energy Co. Electricity Statement October 2026 2026-10.pdf'],
    ['scan_20261103.pdf', 'Warranty certificate', 'Aquaclean Appliances Front-Load Washing Machine AQ-W8 Pro Warranty Certificate 2026-11-02.pdf'],
    ['Scan 2026-11-01 08.15.pdf', 'Payslip', 'Brightwater Logistics Ltd Payslip October 2026 Sam Ortega 2026-10-30.pdf'],
    ['doc04512320261113.pdf', 'Parking citation', 'City Of Riverton Parking Citation 0773415 2026-11-13.pdf'],
  ],
  fileRows: true,
  note: 'Run on a Mac with Zush 3.32.4 on December 17, 2026, in a batch of 9 PDFs. The template was AI Title plus one Custom AI block that asks for the date printed in the document.',
  image: {
    src: '/images/landing/scans/zush-mac-scanned-pdf-names.webp',
    width: 1384,
    height: 860,
    alt: 'Zush on a Mac with the AI Title and Content Date blocks in the template and four scanned PDFs listed with new names, such as City Of Riverton Parking Citation 0773415 2026-11-13.',
    caption: 'The four scans in Zush for Mac before applying. Content Date is the Custom AI block from the test.',
  },
  links: [
    { label: 'See all 9 PDFs', href: '/rename-pdf-with-ai#pdf-renamer-test' },
    { label: 'How we tested and the block we used', href: '/benchmarks/pdf-ai-renamers-2026-12-17/README.md' },
    { label: 'Test data and PDFs on Zenodo (DOI)', href: PDF_TEST_ARCHIVE.doiUrl },
  ],
  quote: neatNetTricksQuote(NEAT_NET_TRICKS_REVIEW.scanQuote),
};

export const DOCUMENT_RENAMER_RESULTS: BenchmarkTable = {
  id: 'document-renamer-test',
  eyebrow: 'Tested on a mixed batch, December 2026',
  title: 'One template, five kinds of document',
  intro:
    'We gave Zush a mixed batch without sorting it first. The same template picked out the insurer and policy number on a renewal notice, the project on an estimate and the employee on a payslip.',
  columns: ['Original file', 'Document', 'Name from Zush'],
  rows: [
    ['statement.pdf', 'Insurance renewal notice', 'Keystone Mutual Insurance Policy Renewal Notice KM-AUTO-664120 2027-01-01.pdf'],
    ['quote.pdf', 'Renovation estimate', 'Summit Home Renovations Estimate E-1182 Jordan Ellis Kitchen Renovation 2026-11-16.pdf'],
    ['Scan 2026-11-01 08.15.pdf', 'Payslip (scan)', 'Brightwater Logistics Ltd Payslip October 2026 Sam Ortega 2026-10-30.pdf'],
    ['invoice.pdf', 'Invoice', 'Northwind Design Studio Invoice NDS-2026-0418 2026-11-04.pdf'],
    ['CV_final_v2.pdf', 'Resume', 'Priya Natarajan Resume Final V2.pdf'],
  ],
  fileRows: true,
  note: 'Five of the 9 PDFs we ran on a Mac with Zush 3.32.4 on December 17, 2026. The documents are fictional. The template was AI Title plus one Custom AI block that asks for the date printed in the document; the resume has no date, so its name has none.',
  links: [
    { label: 'See all 9 PDFs', href: '/rename-pdf-with-ai#pdf-renamer-test' },
    { label: 'How we tested and the block we used', href: '/benchmarks/pdf-ai-renamers-2026-12-17/README.md' },
    { label: 'Test data and PDFs on Zenodo (DOI)', href: PDF_TEST_ARCHIVE.doiUrl },
  ],
};
