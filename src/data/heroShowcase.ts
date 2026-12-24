import type { ShowcaseFile } from '@/components/FileShowcase';
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config';
import { HERO_IMAGE_ALTS } from '@/i18n/heroImageAlts';

const HERO = '/images/landing/hero/';
const SCANS = '/images/landing/scans/';

type HeroFile =
  | { before: string; after: string; img: string; alt: string }
  | { before: string; after: string; excerpt: string };

/**
 * Hero cards per landing route: a test file and the name Zush gave it.
 * Names are copied from real runs, so rerun the file before changing one:
 * - PDFs and scans: public/benchmarks/pdf-ai-renamers-2026-12-17
 * - documents and the mixed batch: public/benchmarks/mac-ai-renamers-2026-12-01
 * - screenshots: public/benchmarks/mac-screenshot-organizers-2026-12-17
 * - photos: public/benchmarks/windows-photo-organizers-2026-11-30 (default run)
 * - invoices, receipts, audio, design files, duplicates: Zush for Mac previews, December 24, 2026
 */
const HERO_FILES: Record<string, HeroFile[]> = {
  '/rename-pdf-with-ai': [
    { before: 'invoice.pdf', after: 'Northwind Design Studio Invoice NDS-2026-0418 2026-11-04.pdf', img: `${HERO}invoice-pdf-northwind-design-studio.webp`, alt: 'PDF invoice from Northwind Design Studio with its number and date' },
    { before: 'quote.pdf', after: 'Summit Home Renovations Estimate E-1182 Jordan Ellis Kitchen Renovation 2026-11-16.pdf', img: `${HERO}estimate-pdf-kitchen-renovation.webp`, alt: 'PDF estimate for a kitchen renovation with the client and date' },
    { before: 'download (1).pdf', after: 'Eurorail Connect Train Ticket 5521-884-0137 2026-12-17.pdf', img: `${HERO}train-ticket-pdf-berlin-prague.webp`, alt: 'PDF train ticket from Berlin to Prague with the order number' },
    { before: 'statement.pdf', after: 'Keystone Mutual Insurance Policy Renewal Notice KM-AUTO-664120 2027-01-01.pdf', img: `${HERO}insurance-renewal-notice-pdf.webp`, alt: 'PDF car insurance renewal notice with the policy number' },
  ],
  '/rename-documents-with-ai': [
    { before: 'Document (3).docx', after: 'Cedar Grove Properties LLC And Jordan Ellis Residential Lease Agreement.docx', img: `${HERO}residential-lease-agreement-docx.webp`, alt: 'Word document with a residential lease agreement' },
    { before: 'Untitled spreadsheet.xlsx', after: 'November 2026 Budget Spreadsheet.xlsx', img: `${HERO}household-budget-xlsx.webp`, alt: 'Excel spreadsheet with a monthly household budget' },
    { before: 'notes.docx', after: 'Q1 2027 Newsletter Plan Meeting Notes.docx', img: `${HERO}meeting-notes-docx.webp`, alt: 'Word document with meeting notes about a newsletter plan' },
    { before: 'report_final.docx', after: 'Website Redesign Status Report Aisha Rahman Final.docx', img: `${HERO}website-redesign-status-report-docx.webp`, alt: 'Word status report on a website redesign' },
  ],
  '/rename-screenshots-with-ai': [
    { before: 'Screenshot 2026-11-05 at 18.40.02.png', after: 'Lumen Air Flight Booking Confirmation Dana Whitfield.png', img: `${HERO}screenshot-flight-booking-confirmation.webp`, alt: 'Screenshot of a flight booking confirmation from Boston to Lisbon' },
    { before: 'Screenshot 2026-11-08 at 11.27.31.png', after: 'Python Export Billing Keyerror Traceback.png', img: `${HERO}screenshot-python-error-traceback.webp`, alt: 'Screenshot of a Python KeyError traceback in a terminal' },
    { before: 'Screenshot 2026-11-09 at 20.15.08.png', after: 'Lemon Orzo Soup Recipe.png', img: `${HERO}screenshot-lemon-orzo-soup-recipe.webp`, alt: 'Screenshot of a lemon orzo soup recipe' },
    { before: 'Screenshot 2026-11-14 at 13.02.50.png', after: 'Sales Dashboard Q3 2026.png', img: `${HERO}screenshot-sales-dashboard.webp`, alt: 'Screenshot of a sales dashboard with a revenue chart' },
  ],
  '/rename-photos-with-ai': [
    { before: 'IMG_4422.HEIC', after: 'Tabby Cat With Blue Eyes.HEIC', img: `${HERO}tabby-cat-with-blue-eyes.webp`, alt: 'iPhone HEIC photo of a tabby cat with blue eyes' },
    { before: '20250828_092505.jpg', after: 'Lifeguard Tower Beach Sunset.jpg', img: `${HERO}lifeguard-tower-beach-sunset.webp`, alt: 'Photo of a lifeguard tower on a beach at sunset' },
    { before: 'DSC_8846.NEF', after: 'Garden Bench With Storage Bins And Watering Cans.NEF', img: `${HERO}garden-bench-watering-cans.webp`, alt: 'Nikon RAW photo of a garden bench with storage bins and watering cans' },
    { before: 'PXL_20250319_144223076.jpg', after: 'Roseate Spoonbill.jpg', img: `${HERO}roseate-spoonbill.webp`, alt: 'Photo of a pink roseate spoonbill standing on a log' },
  ],
  '/rename-design-files-with-ai': [
    { before: 'hero-final.psd', after: 'Trailhead Hero Website Final.psd', img: `${HERO}website-hero-design-psd.webp`, alt: 'Photoshop PSD file with a website hero for a tent shop' },
    { before: 'logo.ai', after: 'Tidewater Logo And App Icon.ai', img: `${HERO}logo-and-app-icon-ai.webp`, alt: 'Illustrator AI file with a blue wave logo and app icon' },
    { before: 'export_01.svg', after: 'Shop Icons Outline 24 Px.svg', img: `${HERO}shop-icons-svg.webp`, alt: 'SVG file with a set of outline shop icons' },
    { before: 'campaign-template.psd', after: 'Spring Sale Campaign Template Petal Stem Florist.psd', img: `${HERO}spring-sale-campaign-psd.webp`, alt: 'Photoshop PSD file with a spring sale banner for a florist' },
  ],
  '/rename-audio-with-ai': [
    { before: 'voice_memo_042.m4a', after: 'Kitchen Renovation Update From Marcus To Dana.m4a', excerpt: '“Hi Dana, it’s Marcus. Quick note about the kitchen renovation. The cabinets arrive on Tuesday…”' },
    { before: 'podcast_cut_003.wav', after: 'Urban Beekeeping And Rooftop Hives Podcast.wav', excerpt: '“Today we are talking about urban beekeeping, and how to keep a hive on a city rooftop…”' },
    { before: 'recording_18.mp3', after: 'Weekly Marketing Meeting Spring Newsletter And Trade Fair.mp3', excerpt: '“Okay, let’s start the weekly marketing meeting. First item, the spring newsletter…”' },
    { before: 'track_01_final.mp3', after: 'Studio Tidewater - Harbor Lights.mp3', excerpt: 'Artist: Studio Tidewater\nTitle: Harbor Lights\nAlbum: Night Ferry' },
  ],
  '/rename-invoices-with-ai': [
    { before: 'download (7).pdf', after: '2026-11-01 – Cobalt Cloud Hosting – CCH-20931 – $249.00.pdf', img: `${HERO}hosting-invoice-pdf.webp`, alt: 'Hosting invoice PDF with the vendor, invoice number, date and total' },
    { before: 'INV-00921.pdf', after: '2026-10-30 – Fernhill Accounting – FA-3307 – $580.00.pdf', img: `${HERO}accounting-invoice-pdf.webp`, alt: 'Accounting invoice PDF with the vendor, invoice number, date and total' },
    { before: 'scan_0042.pdf', after: '2026-11-18 – Redwood Print Works – RPW-1184 – $210.00.pdf', img: `${HERO}scanned-print-shop-invoice.webp`, alt: 'Scanned print shop invoice with the invoice number, date and total' },
    { before: 'invoice.pdf', after: '2026-11-04 – Northwind Design Studio – NDS-2026-0418 – $2,465.00.pdf', img: `${HERO}invoice-pdf-northwind-design-studio.webp`, alt: 'Design studio invoice PDF with the invoice number and date' },
  ],
  '/rename-receipts-with-ai': [
    { before: 'IMG_2041.jpg', after: 'Pine Street Cafe – 2026-11-06 – $18.00.jpg', img: `${HERO}cafe-receipt-photo.webp`, alt: 'Photo of a cafe receipt with the store name and date' },
    { before: 'photo.jpg', after: 'Blue River Fuel – 2026-11-14 – $51.39.jpg', img: `${HERO}gas-station-receipt-photo.webp`, alt: 'Photo of a gas station receipt with the station name and date' },
    { before: 'scan_receipt.pdf', after: 'Paper Pine – 2026-11-20 – $69.47.pdf', img: `${HERO}scanned-office-supplies-receipt.webp`, alt: 'Scanned office supplies receipt saved as a PDF' },
    { before: 'IMG_3317.JPG', after: 'Maple Iron Hardware – 2026-11-09 – 59.79.JPG', img: `${HERO}hardware-store-receipt-photo.webp`, alt: 'Photo of a hardware store receipt with the items and date' },
  ],
  '/rename-scanned-documents': [
    { before: 'scan0001.pdf', after: 'Riverside Energy Co. Electricity Statement October 2026 2026-10.pdf', img: `${SCANS}electricity-statement.webp`, alt: 'Scanned electricity statement from Riverside Energy Co. for October 2026' },
    { before: 'doc04512320261113.pdf', after: 'City Of Riverton Parking Citation 0773415 2026-11-13.pdf', img: `${SCANS}parking-citation.webp`, alt: 'Scanned parking citation No. 0773415 from the City of Riverton, dated November 13, 2026' },
    { before: 'Scan 2026-11-01 08.15.pdf', after: 'Brightwater Logistics Ltd Payslip October 2026 Sam Ortega 2026-10-30.pdf', img: `${SCANS}payslip.webp`, alt: 'Scanned payslip from Brightwater Logistics Ltd for October 2026' },
    { before: 'scan_20261103.pdf', after: 'Aquaclean Appliances Front-Load Washing Machine AQ-W8 Pro Warranty Certificate 2026-11-02.pdf', img: `${SCANS}warranty-certificate.webp`, alt: 'Scanned warranty certificate from Aquaclean Appliances for a washing machine' },
  ],
  '/batch-rename-files': [
    { before: 'scan_20261103.pdf', after: 'Aquaclean Appliances Warranty Certificate AQW8 26 559103.pdf', img: `${SCANS}warranty-certificate.webp`, alt: 'Scanned warranty certificate from Aquaclean Appliances for a washing machine' },
    { before: 'IMG_4422.HEIC', after: 'Cat With Blue Eyes.HEIC', img: `${HERO}tabby-cat-with-blue-eyes.webp`, alt: 'iPhone HEIC photo of a tabby cat with blue eyes' },
    { before: 'Untitled spreadsheet.xlsx', after: 'November 2026 Budget Spreadsheet.xlsx', img: `${HERO}household-budget-xlsx.webp`, alt: 'Excel spreadsheet with a monthly household budget' },
    { before: 'Screenshot 2026-11-12 at 14.03.22.png', after: 'Skylark Air Flight Booking Confirmation Jordan Ellis Lisbon.png', img: `${HERO}screenshot-trip-to-lisbon-booking.webp`, alt: 'Screenshot of a flight booking from Amsterdam to Lisbon' },
  ],
  '/remove-duplicate-files': [
    { before: 'invoice.pdf', after: 'Northwind Design Studio Invoice NDS-2026-0418.pdf', img: `${HERO}invoice-pdf-northwind-design-studio.webp`, alt: 'Original invoice PDF from Northwind Design Studio' },
    { before: 'invoice (1).pdf', after: 'Northwind Design Studio Invoice NDS-2026-0418 DUPLICATE.pdf', img: `${HERO}invoice-pdf-northwind-design-studio.webp`, alt: 'Exact duplicate of the same invoice PDF' },
    { before: 'Screenshot 2026-11-05 at 18.40.02.png', after: 'Lumen Air Flight Booking Confirmation Dana Whitfield.png', img: `${HERO}screenshot-flight-booking-confirmation.webp`, alt: 'Original screenshot of a flight booking confirmation' },
    { before: 'Screenshot 2026-11-05 at 18.40.02 (2).png', after: 'Lumen Air Flight Booking Confirmation Dana Whitfield DUPLICATE.png', img: `${HERO}screenshot-flight-booking-confirmation.webp`, alt: 'Exact duplicate of the same flight booking screenshot' },
  ],
};

/** Pages about a screen of the app show that screen instead of file cards. */
export const HERO_SCREENSHOTS: Record<string, { id: string; alt: string }> = {
  '/mcp': {
    id: 'mcp',
    alt: 'The MCP screen in Zush for Mac with the Zush MCP switch, Connect buttons for Claude Desktop, Claude Code CLI, ChatGPT (Codex), Antigravity and Gemini CLI, and example prompts.',
  },
  '/offline-ai-file-renamer': {
    id: 'lm-studio',
    alt: 'Zush AI Modes on Mac with LM Studio selected, the local host 127.0.0.1:1234, a selected model, and a successful connection test.',
  },
};

export function getHeroFiles(route: string, locale: Locale): ShowcaseFile[] | undefined {
  const files = HERO_FILES[route];
  if (!files || locale === DEFAULT_LOCALE) return files;
  return files.map((file) => {
    if (!('img' in file)) return file;
    const alt = HERO_IMAGE_ALTS[locale]?.[file.img.split('/').pop()!.replace('.webp', '')];
    if (!alt) throw new Error(`Missing ${locale} hero image alt: ${file.img}`);
    return { ...file, alt };
  });
}
