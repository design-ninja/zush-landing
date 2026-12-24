import type { FeatureLandingPageProps } from '@/components/FeatureLandingPage';
import { APP_CONFIG, SUPPORTED_FORMAT_COUNT } from '@/constants';
import { buildFeaturePageJsonLd } from '@/utils/jsonLd';

type SearchLandingSlug =
  | 'batch-rename-files'
  | 'offline-ai-file-renamer'
  | 'ai-file-organizer'
  | 'ai-file-sorter'
  | 'hazel-alternative'
  | 'rename-invoices-with-ai'
  | 'rename-receipts-with-ai'
  | 'rename-scanned-documents'
  | 'for-accountants'
  | 'for-legal'
  | 'remove-duplicate-files'
  | 'mcp';

const invoiceSlides: FeatureLandingPageProps['showcaseSlides'] = [
  {
    files: [
      { before: 'download (7).pdf', after: 'Cloudflare – 2026-06 – Invoice.pdf', type: 'pdf' },
      { before: 'INV-00921.pdf', after: 'Figma – 2026-06 – Invoice.pdf', type: 'pdf' },
      { before: 'scan_0042.pdf', after: 'AWS – 2026-05 – Invoice.pdf', type: 'pdf' },
      { before: 'statement_final.pdf', after: 'Adobe – 2026-06 – Invoice.pdf', type: 'pdf' },
      { before: 'document (3).pdf', after: 'Notion – 2026-06 – Invoice.pdf', type: 'pdf' },
      { before: 'inv.pdf', after: 'Vercel – 2026-06 – Invoice.pdf', type: 'pdf' },
    ],
  },
  {
    files: [
      { before: 'download (2).pdf', after: '2026-06 – Linear – 96 USD.pdf', type: 'pdf' },
      { before: 'bill.pdf', after: '2026-06 – GitHub – 21 USD.pdf', type: 'pdf' },
      { before: 'scan_0110.pdf', after: '2026-05 – Rippling – 1,204 USD.pdf', type: 'pdf' },
      { before: 'receipt.pdf', after: '2026-06 – Slack – 187 USD.pdf', type: 'pdf' },
      { before: 'invoice_copy.pdf', after: '2026-06 – Datadog – 340 USD.pdf', type: 'pdf' },
      { before: 'doc.pdf', after: '2026-06 – Zoom – 45 USD.pdf', type: 'pdf' },
    ],
  },
];

const receiptSlides: FeatureLandingPageProps['showcaseSlides'] = [
  {
    files: [
      { before: 'IMG_2041.jpg', after: 'Whole Foods – 2026-06-03 Receipt.jpg', type: 'image' },
      { before: 'IMG_2042.HEIC', after: 'Shell Gas – 2026-06-04 Receipt.heic', type: 'image' },
      { before: 'scan_receipt.pdf', after: 'Amazon – 2026-06-01 Receipt.pdf', type: 'pdf' },
      { before: 'photo.jpg', after: 'Home Depot – 2026-06-05 Receipt.jpg', type: 'image' },
      { before: 'receipt_email.pdf', after: 'Uber – 2026-06-02 Receipt.pdf', type: 'pdf' },
      { before: 'IMG_2050.jpg', after: 'Starbucks – 2026-06-06 Receipt.jpg', type: 'image' },
    ],
  },
  {
    files: [
      { before: 'IMG_3011.jpg', after: '2026-06-03 – Office Supplies – 42 USD.jpg', type: 'image' },
      { before: 'doc.pdf', after: '2026-06-04 – Software – 120 USD.pdf', type: 'pdf' },
      { before: 'IMG_3020.HEIC', after: '2026-06-05 – Travel – 380 USD.heic', type: 'image' },
      { before: 'scan.pdf', after: '2026-06-06 – Meals – 64 USD.pdf', type: 'pdf' },
      { before: 'receipt (2).jpg', after: '2026-06-07 – Parking – 18 USD.jpg', type: 'image' },
      { before: 'IMG_3033.jpg', after: '2026-06-08 – Hardware – 240 USD.jpg', type: 'image' },
    ],
  },
];

const scannedDocumentSlides: FeatureLandingPageProps['showcaseSlides'] = [
  {
    files: [
      { before: 'Scan0001.pdf', after: 'Acme Supply – 2026-06 – Invoice.pdf', type: 'pdf' },
      { before: 'Scan0002.pdf', after: 'Lease Agreement – 12 Main St – 2026.pdf', type: 'pdf' },
      { before: 'img20260612_10331290.pdf', after: 'Blue Cross – EOB – 2026-06-12.pdf', type: 'pdf' },
      { before: 'Scanned Document 4.pdf', after: 'W-9 – Rivera Consulting – 2026.pdf', type: 'pdf' },
      { before: 'CCF_000135.pdf', after: 'Insurance Policy – Auto – 2026-2027.pdf', type: 'pdf' },
      { before: 'doc00421720260612103455.pdf', after: 'Utility Bill – Electric – 2026-06.pdf', type: 'pdf' },
    ],
  },
  {
    files: [
      { before: 'Scan_0042.pdf', after: '2026-06-10 – Receipt – Office Depot.pdf', type: 'pdf' },
      { before: 'Scan_0043.pdf', after: '2026-06-11 – Contract – NDA – Vertex.pdf', type: 'pdf' },
      { before: 'Scan_0044.pdf', after: '2026-06-11 – Bank Statement – May.pdf', type: 'pdf' },
      { before: 'Scan_0045.pdf', after: '2026-06-12 – Tax – 1099-NEC – 2025.pdf', type: 'pdf' },
      { before: 'Scan_0046.pdf', after: '2026-06-12 – Referral Letter – Dr Chen.pdf', type: 'pdf' },
      { before: 'Scan_0047.pdf', after: '2026-06-13 – Warranty – Dishwasher.pdf', type: 'pdf' },
    ],
  },
];

const scannedDocumentFaq = [
  {
    question: 'How do I rename scanned documents automatically?',
    answer:
      'Drop the scans into Zush or point folder monitoring at your scanner output folder. Zush reads each scan with AI vision, extracts the document type, party, and date, and proposes a name that follows your Template. You review the batch and apply it with undo available.',
  },
  {
    question: 'Do scanned PDFs need an OCR text layer first?',
    answer:
      'No. When a PDF is a page image with no selectable text, Zush falls back to AI vision that reads the page image directly. Scans from ScanSnap, Brother, Epson, Canon, and HP scanners work without a separate OCR pass.',
  },
  {
    question: 'Can Zush watch my scanner folder and rename new scans as they arrive?',
    answer:
      'Yes. Assign a Template to the folder your scanner saves into, and Zush renames each new Scan0001.pdf as it lands — the same convention every time, with rename history so any batch can be reverted.',
  },
  {
    question: 'What about sensitive scans like medical or financial documents?',
    answer:
      'Zush supports private modes: BYOK sends analysis through your own provider account, while LM Studio and Ollama keep supported analysis on your device and work offline after setup. Filenames and folder structures always stay local.',
  },
  {
    question: 'Can Zush sort renamed scans into folders?',
    answer:
      'Yes. Turn on folder sorting and Zush groups the scans by content, or follows a rule you write in plain language, such as one folder per company. You review the new names and folders together before anything moves, and undo restores both.',
  },
  {
    question: 'How do I rename a scanned PDF on Windows?',
    answer:
      'File Explorer only renames one file at a time by hand. In Zush for Windows 10 and 11, add the scanned PDFs or assign a Template to the folder your scanner saves into. Zush reads each page image, proposes a name from the document type, party, and date, and applies it after you review the batch.',
  },
  {
    question: 'How do I rename a scanned PDF on Mac?',
    answer:
      'Finder can rename several files at once, but only by replacing text, adding text, or numbering them; it cannot read what a scan says. Zush on Mac reads each scanned page with AI vision and names it by document type, party, and date, so Scan0001.pdf becomes a name you can search for.',
  },
];

const accountantSlides: FeatureLandingPageProps['showcaseSlides'] = [
  {
    files: [
      { before: 'download (7).pdf', after: '2026-06-12 – Acme Supply – INV-10234 – 1,204 USD.pdf', type: 'pdf' },
      { before: 'Scan0001.pdf', after: '2026-06-03 – Cloudflare – CF-88112 – 96 USD.pdf', type: 'pdf' },
      { before: 'IMG_2041.jpg', after: '2026-06-03 – Whole Foods – 84 USD – Meals.jpg', type: 'image' },
      { before: 'statement_final.pdf', after: '2026-05-31 – Bank Statement – First National.pdf', type: 'pdf' },
      { before: 'attachment (3).pdf', after: '2026-06-05 – Payroll Report – May.pdf', type: 'pdf' },
      { before: 'doc.pdf', after: '2026-06-08 – W-9 – Rivera Consulting.pdf', type: 'pdf' },
    ],
  },
  {
    files: [
      { before: 'Scan_0042.pdf', after: 'Vertex GmbH – 2026-06 – INV-0088 – PAID.pdf', type: 'pdf' },
      { before: 'Scan_0043.pdf', after: 'Meridian LLC – 2026-06 – INV-0089 – SENT.pdf', type: 'pdf' },
      { before: 'receipt_email.pdf', after: '2026-06-02 – Uber – 34 USD – Travel.pdf', type: 'pdf' },
      { before: 'export (1).xlsx', after: '2026-Q2 – Expense Summary – Vertex.xlsx', type: 'sheet' },
      { before: 'scan.pdf', after: '2026-06-10 – 1099-NEC – Rivera Consulting.pdf', type: 'pdf' },
      { before: 'bill.pdf', after: '2026-06-04 – Utility – Electric – 210 USD.pdf', type: 'pdf' },
    ],
  },
];

const accountantFaq = [
  {
    question: 'How does Zush help accountants and bookkeepers?',
    answer:
      'Zush reads every invoice, receipt, statement, and scan, and renames it to your convention — vendor, date, invoice number, amount — in reviewed batches with undo. Folder monitoring keeps client intake folders continuously named, so month-end close starts from a folder that is already an inventory.',
  },
  {
    question: 'Can each client have their own naming convention?',
    answer:
      'Yes. Templates are reusable setups — one per client or one shared across all clients. A Template controls the filename structure, date format, vendor spelling, and any Custom AI Block fields like expense categories.',
  },
  {
    question: 'Does it work with scanned paper documents?',
    answer:
      'Yes. When a scan has no text layer, Zush reads the page image with AI vision, so scanner output like Scan0001.pdf follows the same convention as born-digital PDFs — no separate OCR pass.',
  },
  {
    question: 'Is client financial data kept private?',
    answer:
      'Renaming happens in place on your disk. Zush does not store your files. For analysis, choose managed Cloud AI, BYOK through your own provider account, LM Studio or Ollama so supported file analysis stays on the machine.',
  },
  {
    question: 'Does Zush charge per document?',
    answer:
      'No. Paid PRO is unmetered — $10/month or $48 one-time for unlimited renames. There are no per-file credits, so re-running a folder after a convention change costs nothing. The first 50 renames are free to evaluate.',
  },
];

const legalSlides: FeatureLandingPageProps['showcaseSlides'] = [
  {
    files: [
      { before: 'Document(1).pdf', after: '2026-0142 – 2026-05-29 – Answer – Meridian LLC.pdf', type: 'pdf' },
      { before: 'Scan_0042.pdf', after: '2026-0142 – 2026-03-02 – Engagement Letter – Vertex.pdf', type: 'pdf' },
      { before: 'download (3).pdf', after: '2026-0142 – 2026-05-06 – Complaint – SDNY.pdf', type: 'pdf' },
      { before: 'Agreement (clean).docx', after: '2026-0142 – 2026-06-11 – Settlement – Meridian.docx', type: 'doc' },
      { before: 'scan.pdf', after: '2026-0158 – 2026-06-01 – NDA – Executed – Northwind.pdf', type: 'pdf' },
      { before: 'attachment.pdf', after: '2026-0158 – 2026-06-04 – Motion – Continuance.pdf', type: 'pdf' },
    ],
  },
  {
    files: [
      { before: 'efiling_conf_88213.pdf', after: '2026-0158 – 2026-06-09 – Filing Receipt – SDNY.pdf', type: 'pdf' },
      { before: 'ltr_draft_final2.docx', after: '2026-0142 – 2026-06-10 – Demand Letter – v03.docx', type: 'doc' },
      { before: 'Scan_0044.pdf', after: '2026-0158 – 2026-06-11 – Exhibit B – Invoice Set.pdf', type: 'pdf' },
      { before: 'doc (7).pdf', after: '2026-0142 – 2026-06-12 – Order – Discovery.pdf', type: 'pdf' },
      { before: 'notes_meeting.docx', after: '2026-0142 – 2026-06-12 – Memo – Deposition Prep.docx', type: 'doc' },
      { before: 'Scan_0048.pdf', after: '2026-0158 – 2026-06-13 – Correspondence – Counsel.pdf', type: 'pdf' },
    ],
  },
];

const legalFaq = [
  {
    question: 'How does Zush name legal documents?',
    answer:
      'Zush reads each filing, contract, or scan and extracts the matter number, the document’s own date, the document type, and the parties — then applies your convention, so a matter folder sorted by name reads as the case chronology. Every batch is previewed before applying and can be reverted.',
  },
  {
    question: 'Is it safe for confidential client documents?',
    answer:
      'Choose the mode that matches your confidentiality policy. LM Studio and Ollama keep supported analysis on the machine, while BYOK routes it through your firm’s provider account. Zush renames files in place and does not store them.',
  },
  {
    question: 'Can it extract our matter numbers?',
    answer:
      'Yes. A Custom AI Block is a plain-language extraction rule — for example "the matter number, formatted YYYY-NNNN" — that becomes a reusable block in your naming pattern, alongside date, document type, and party.',
  },
  {
    question: 'What about court filings and scanner output?',
    answer:
      'Both are the intake problem Zush automates: e-filing downloads named by case-number hash and Scan_0042.pdf from the office scanner. Folder monitoring on the download and scan folders renames each arrival to your convention, reading image-only scans with AI vision.',
  },
  {
    question: 'Does Zush handle Word documents and drafts, not just PDFs?',
    answer:
      'Yes. Zush reads DOCX and other Office and iWork formats as well as PDFs and scans, so counterparty drafts like "Agreement (clean).docx" get proper matter-date-type names alongside filed PDFs.',
  },
];

const sharedSlides: FeatureLandingPageProps['showcaseSlides'] = [
  {
    files: [
      { before: 'IMG_4382.HEIC', after: 'Golden Retriever Park.heic', img: '/images/examples/dog.jpg', type: 'image' },
      { before: 'Screenshot 2026-03-23.png', after: 'Figma Checkout Flow.png', img: '/images/examples/workspace.jpg', type: 'image' },
      { before: 'scan_0042.pdf', after: 'Apartment Lease 2026.pdf', type: 'pdf' },
      { before: 'meeting_notes_FINAL.docx', after: 'Client Discovery Notes.docx', type: 'doc' },
      { before: 'demo_take_02.mov', after: 'Settings Sidebar Walkthrough.mov', type: 'video' },
      { before: 'track_01_final.mp3', after: 'Lo-Fi Piano Loop 92BPM.mp3', type: 'audio' },
    ],
  },
  {
    files: [
      { before: 'download (7).pdf', after: 'Cloudflare Invoice December.pdf', type: 'pdf' },
      { before: 'DSC_0093.NEF', after: 'Mountain Sunrise Fog.nef', img: '/images/examples/mountain.jpg', type: 'image' },
      { before: 'checkout-flow.fig', after: 'Mobile Checkout Flow.fig', type: 'design', label: 'FIG' },
      { before: 'Untitled.xlsx', after: 'Employee Onboarding Checklist.xlsx', type: 'sheet' },
      { before: 'voice_memo_042.m4a', after: 'Client Discovery Call.m4a', type: 'audio' },
      { before: 'Screen Recording.mov', after: 'Dashboard Error Recording.mov', type: 'video' },
    ],
  },
];

const batchRenameFaq = [
  {
    question: 'How do I batch rename files with AI?',
    answer:
      'Drop files or folders into Zush, let AI analyze each file, review the suggested names, choose a naming pattern, and apply the batch. Zush can handle mixed folders with screenshots, photos, PDFs, documents, design files, audio, and videos.',
  },
  {
    question: 'When should I use AI instead of Finder or File Explorer batch rename?',
    answer:
      'Use AI when different files need descriptions drawn from their contents. A file manager or pattern-based tool may be enough when the change is a shared prefix, replacement, or number sequence. Preview the result before applying either method.',
  },
  {
    question: 'Can Zush batch rename files on both Mac and Windows?',
    answer:
      'Yes. Zush has a native Mac app and a Windows build distributed through the Microsoft Store. Both support AI batch rename, templates, Naming Blocks, folder monitoring, and undo history.',
  },
  {
    question: 'Can I use custom naming conventions in a batch?',
    answer:
      'Yes. You can combine AI-generated titles with dates, categories, original names, counters, document fields, client names, invoice details, and other Naming Blocks so every file follows the same convention. You can also create Custom AI Blocks that extract any detail you describe, such as a brand or case number.',
  },
];

const offlineRenameFaq = [
  {
    question: 'How can I rename files with AI offline?',
    answer:
      'Use Zush with LM Studio or Ollama on Mac or Windows. Download a compatible vision model, start its local server, select that mode in Zush AI Modes, and test the connection. Add a small batch, review suggested names, and apply the selected changes with Rename History available.',
  },
  {
    question: 'What do I need to download before going offline?',
    answer:
      'Install Zush and LM Studio or Ollama, then download a compatible vision-capable model while online. Check the model requirements for memory and disk space. Load the model and test your actual file types before relying on the setup without internet.',
  },
  {
    question: 'How do I connect Zush to LM Studio or Ollama?',
    answer:
      'Start the model server and open Zush Settings → AI Modes. For LM Studio, the default host is http://127.0.0.1:1234; for Ollama it is http://127.0.0.1:11434. Select an installed vision-capable model and run Test. Keep the endpoint on your own computer for on-device analysis.',
  },
  {
    question: 'Is BYOK an offline AI mode?',
    answer:
      'No. BYOK sends analysis to your selected cloud provider using your own key. LM Studio and Ollama use the model server you configure; the default loopback endpoints keep supported analysis on your computer. A remote server URL is not on-device processing.',
  },
  {
    question: 'Is offline AI file renaming free in Zush?',
    answer:
      'Zush FREE includes 50 renames shared across Cloud AI, BYOK, LM Studio, and Ollama. Switching to a local mode does not reset or remove that limit. PRO removes the app limit; local models use your own hardware.',
  },
  {
    question: 'Does offline AI work equally well for every file type?',
    answer:
      'No. Results and speed depend on the model, available memory, file type, and the content Zush can provide for analysis. Use a vision-capable model for screenshots, scans, and document previews. Verify a small sample of each file type; support in the app does not guarantee identical results across AI modes.',
  },
  {
    question: 'What if the local model is unavailable?',
    answer:
      'Start the local server, load the downloaded vision model, refresh the model list, and run Test again. Zush does not silently switch to cloud analysis while a local mode is selected. Downloads and updates still require internet; local analysis is not a claim that every app service is permanently offline.',
  },
  {
    question: 'Can I undo offline AI renames?',
    answer:
      'Yes. Review suggested names before applying a batch, then use Rename History to inspect original and new filenames and revert an applied batch. Test the recovery workflow on copied files before enabling folder monitoring.',
  },
];

const fileOrganizerFaq = [
  {
    question: 'What is an AI file organizer?',
    answer:
      'An AI file organizer reads what each file contains, then uses that to put it in the right folder and give it a clear name. Rule-based tools only see the filename, extension, or date, so they cannot tell an invoice from a contract or a receipt photo from a screenshot. Zush reads screenshots, PDFs and scans, photos, documents, design files, video, and audio, and sorts and names them in one batch you review first.',
  },
  {
    question: 'Is there an AI that organizes files into folders automatically?',
    answer:
      'Yes. Zush sorts files into folders by content on Mac and Windows. Leave Folder rules empty and Auto groups files into a few broad folders, or write a rule such as “Group invoices by company and receipts by month.” Save the rule in a Template and point Monitor at Downloads, and new files are sorted as they arrive. Undo moves any file back.',
  },
  {
    question: 'What is the best AI file organizer for Windows?',
    answer:
      'For mixed folders on Windows 10 and 11 we recommend Zush, which we make. It reads PDFs, scans, photos, Office files, video, and audio, names each file by content, and sorts it into folders by Auto or your own rule, with a preview and undo. It installs from the Microsoft Store, where it has 5.0 from 9 US ratings as of December 16, 2026. Sortio suits you if you also need Linux; File Juggler suits fixed rules that do not need AI.',
  },
  {
    question: 'What is the best AI file organizer for Mac?',
    answer:
      'For folders where both names and folders matter, we recommend Zush, which we make. It runs on macOS 15 or later on Apple Silicon and Intel, reads RAW and HEIC photos, iWork files, scans, and video, and sorts by content or by your rules. Hazel suits rules that run scripts. Sparkle suits hands-off cleanup of a personal Mac, but it does not rename files.',
  },
  {
    question: 'Is there a free AI file organizer?',
    answer:
      'Zush gives you 50 free AI renames with no account, card, or API key, and all four AI modes are available on the free plan: Zush Cloud AI, your own API key, Ollama, and LM Studio. AI File Sorter is a free open-source app, but you set up a local model or API yourself, and the project does not document a watch folder. DropIt is free and rule-based, with no AI, and its last release was in 2018.',
  },
  {
    question: 'How much does Zush cost?',
    answer:
      'The first 50 AI renames are free. PRO costs $10 a month or $48 once. The one-time license includes unlimited renames in every AI mode (Zush Cloud AI, your own API key, Ollama, and LM Studio), all future updates, up to 3 devices across Mac and Windows, and a 14-day refund.',
  },
  {
    question: 'Can an AI file organizer work offline?',
    answer:
      'Yes, with a local model. In Zush, pick Ollama or LM Studio and both file analysis and folder planning run on your computer, with nothing uploaded. Zush never switches to the cloud on its own while a local mode is selected. Local models need more memory and a faster computer; Zush Cloud AI needs only 4 GB of RAM.',
  },
  {
    question: 'How is an AI file organizer different from an AI file sorter?',
    answer:
      'A file sorter decides which folder each file goes into. An AI file organizer also gives each file a clear name and keeps new files in order as they arrive. Zush does all three in one reviewed batch. For writing your own folder rules, see the AI File Sorter page.',
  },
  {
    question: 'Is Zush AI file and folder naming software?',
    answer:
      'Yes. Zush creates content-aware filenames on Mac and Windows. AI folder sorting also suggests folder names and moves files into those groups. Use Auto mode or write a prompt such as “Group invoices by company and receipts by month.” You can reuse suitable existing folders or choose a destination. This does not bulk-rename existing folders.',
  },
  {
    question: 'Can Zush automatically organize my Downloads folder?',
    answer:
      'Yes. Assign a Template to Downloads in Monitor, and Zush names new screenshots, invoices, receipts, and exports by content as they arrive. Turn on Sort in that Template and they also move into folders by Auto or your Folder rules. Every change stays in rename history, so you can undo any batch.',
  },
  {
    question: 'Does the AI file organizer work on both Mac and Windows?',
    answer:
      'Yes. Zush has a native Mac app (macOS 15+) and a Windows build in the Microsoft Store. Both support content-aware naming, templates, Naming Blocks, folder monitoring, and undo history. Folder sorting supports automatic grouping or custom instructions and a destination folder.',
  },
  {
    question: 'Is my data private when AI organizes my files?',
    answer:
      'You choose the mode: managed Cloud AI, BYOK with your own provider key, LM Studio or Ollama so supported analysis stays on your device. Files remain on your disk; users can optionally move them into AI-suggested folders.',
  },
];

// Folder paths in `after` show where the file lands inside the chosen destination.
// Nested folders (for example year/month) come from explicit Folder rules.
const fileSorterSlides: FeatureLandingPageProps['showcaseSlides'] = [
  {
    files: [
      { before: 'download (7).pdf', after: 'Invoices/Cloudflare – 2026-06 – Invoice.pdf', type: 'pdf' },
      { before: 'IMG_2041.HEIC', after: 'Receipts/Whole Foods – 2026-06-03.heic', type: 'image' },
      { before: 'Screenshot 2026-06-12.png', after: 'Screenshots/Stripe Revenue Dashboard.png', img: '/images/examples/workspace.jpg', type: 'image' },
      { before: 'Scan0001.pdf', after: 'Contracts/Lease Agreement – 12 Main St.pdf', type: 'pdf' },
      { before: 'IMG_5501.MOV', after: 'Videos/Beach Sunset Drone Shot.mov', type: 'video' },
      { before: 'New Recording 14.m4a', after: 'Meetings/Weekly Standup – Q3 Roadmap.m4a', type: 'audio' },
    ],
  },
  {
    files: [
      { before: 'INV-00921.pdf', after: 'Figma/2026-06 – Invoice 00921.pdf', type: 'pdf' },
      { before: 'bill.pdf', after: 'GitHub/2026-06 – Invoice.pdf', type: 'pdf' },
      { before: 'scan_0110.pdf', after: 'Rippling/2026-05 – Payroll Invoice.pdf', type: 'pdf' },
      { before: 'receipt.jpg', after: '2026-06/Uber – Airport Ride.jpg', type: 'image' },
      { before: 'IMG_3020.HEIC', after: '2026-06/Hilton – Lisbon Stay.heic', type: 'image' },
      { before: 'doc.pdf', after: '2026-05/Zoom – Annual Plan.pdf', type: 'pdf' },
    ],
  },
];

const fileSorterFaq = [
  {
    question: 'What is an AI file sorter?',
    answer:
      'An AI file sorter reads what each file contains and moves it into a folder that matches its content, instead of sorting by extension or filename pattern. Zush is an AI file sorter for Mac and Windows: it reads PDFs, scans, photos, screenshots, documents, videos, and audio, suggests folders, and renames each file in the same reviewed batch.',
  },
  {
    question: 'Is Zush the same as the open-source AI File Sorter app?',
    answer:
      'No. AI File Sorter is a separate open-source project for Windows, macOS, and Linux that suggests categories from a whitelist you define. Zush is a different app: it sorts by your own plain-language Folder rules or Auto grouping, renames each file with Templates and Naming Blocks, and can sort new files automatically with Monitor. Both show suggestions for review before files move.',
  },
  {
    question: 'Can I tell Zush how to sort my files in my own words?',
    answer:
      'Yes. Write Folder rules in plain language, up to 5,000 characters, for example “Group invoices by company and receipts by month, name month folders YYYY-MM.” Leave the field empty to use Auto, which groups files by content into a few broad, reusable folders. No conditions, regex, or scripts are needed.',
  },
  {
    question: 'Does Zush sort files into folders that already exist?',
    answer:
      'Yes. Zush matches files to suitable folders already inside the destination and creates a new folder only when nothing fits. If it should never create folders, turn on Existing folders only: files go only into folders that are already there, and files that fit none stay where they are.',
  },
  {
    question: 'Can Zush sort new files automatically as they arrive?',
    answer:
      'Yes. Save the destination and Folder rules in a Template and assign it to a monitored folder such as Downloads or a scanner folder. New files directly inside that folder are renamed and sorted, and Monitor keeps reusing the folders it created earlier.',
  },
  {
    question: 'Does AI folder sorting work on Windows?',
    answer:
      'Yes. Zush for Windows 10 and 11 has the same Destination folder, Folder sorting, Existing folders only, and Folder rules settings as the Mac app. Templates exported on one platform import on the other; you pick the destination folder again on the new computer.',
  },
  {
    question: 'Can I sort files into folders offline?',
    answer:
      'Yes. With LM Studio or Ollama selected, both file analysis and folder planning run on your computer. Zush does not switch to cloud AI while a local mode is selected. Cloud AI and your own API key (BYOK) are also available.',
  },
  {
    question: 'Is it safe to let AI move my files?',
    answer:
      'Zush shows every proposed filename and folder before anything moves. You can rename a proposed folder, move a file to another group, or turn sorting off for the batch. Test on a small copy of the folder first, and keep sorting off for folders that other apps link to by path.',
  },
  {
    question: 'How much does the AI file sorter cost?',
    answer:
      `Folder sorting is part of Zush. The first ${APP_CONFIG.free_tier_limit} AI renames are free. PRO costs $10 per month or $48 one-time and has no monthly file meter, including with the managed Zush Cloud AI.`,
  },
  {
    question: 'What is the best app to sort files into folders with AI?',
    answer:
      'Zush, on Mac and Windows. It sorts by your plain-language Folder rules or Auto and renames each file in the same reviewed batch. A rule can rely on the file type or date, such as “Group receipts by year, then by month,” or on what is inside the file, such as the company on an invoice or the subject of a photo. Rule engines such as Hazel, File Juggler, or DropIt fit when a rule has to run scripts or other fixed actions. Sortio also takes a prompt but is billed monthly or yearly with an AI allowance.',
  },
  {
    question: 'Can AI organize my Downloads folder automatically on Windows?',
    answer:
      'Yes. In Zush for Windows 10 and 11, save a Template with Sort turned on and assign it to your Downloads folder in Monitor. New files that land directly in Downloads are read, renamed, and moved into folders by your Folder rules or Auto. The Mac app works the same way.',
  },
  {
    question: 'Is there a one-time purchase alternative to Sortio or Sparkle?',
    answer:
      'Yes. Zush PRO is a $48 one-time purchase with no monthly file meter, and it includes folder sorting, the Zush cloud AI, and up to 3 devices across Mac and Windows. Sortio Pro is a subscription ($14.99 a month or $99 a year) with a hosted AI allowance. Sparkle has a $179 lifetime plan for up to 5 Macs, but it is Mac only and does not rename files. Vendor pages checked November 17, 2026.',
  },
  {
    question: 'Can I undo AI folder sorting?',
    answer:
      'Yes. Undo restores the original filename and the original folder, including after a rename followed by sorting. Zush also shows every proposed name and folder before anything moves, so you can fix a group before applying the batch.',
  },
];

const hazelAlternativeFaq = [
  {
    question: 'Is Zush a replacement for Hazel?',
    answer:
      'For naming and sorting, yes. Zush builds names from the same file details Hazel rules check, with Naming Blocks such as Created Date, Modified Date, Year, Month, Extension, and Original Name. It also reads what each file contains, sorts files into folders, monitors folders, and keeps undo history on Mac and Windows. Keep Hazel if a rule has to run shell scripts or AppleScript, extract archives, or clean up the disk.',
  },
  {
    question: 'Can Zush move files into folders like Hazel?',
    answer:
      'Yes. Turn on folder sorting and describe the grouping in plain language, for example “Sort receipts by month and name folders YYYY-MM.” Zush reads each file, proposes a folder, and moves it after you review the batch. It can reuse folders that already exist and create new ones when nothing fits. Hazel needs a separate rule with conditions for each case.',
  },
  {
    question: 'Can Zush watch folders like Hazel?',
    answer:
      'Yes. Zush has folder monitoring: point it at a folder such as Downloads and new files get names automatically as they arrive, using the Template you choose. You can limit Monitor to certain file types, and on Mac to filenames that start with a given prefix, much like a Hazel condition. If the Template has folder rules, new files are sorted into folders too. Every change stays in rename history, so you can undo any batch.',
  },
  {
    question: 'Does Zush work on Windows? Hazel does not.',
    answer:
      'Yes. Hazel is macOS-only. Zush has a native Mac app and a Windows build in the Microsoft Store, so the same naming and sorting workflow works on both platforms.',
  },
  {
    question: 'When should Hazel be kept as a narrow companion?',
    answer:
      'Keep Hazel when the workflow requires AppleScript, shell scripts, archive extraction, or disk cleanup. Rules that check a name, date, or file type do not need it: Zush covers them with date and extension Naming Blocks, Monitor filters, and folder rules, and it also reads what the file contains. On Mac, Zush can add Finder tags too.',
  },
  {
    question: 'Can I use Zush and Hazel together?',
    answer:
      'Yes. Let Zush name and sort files, and keep Hazel for scripts, archive extraction, or cleanup rules that Zush does not perform.',
  },
];

const invoiceRenameFaq = [
  {
    question: 'Can Zush read the vendor, date, and amount from an invoice?',
    answer:
      'Yes. Zush reads the content of each invoice PDF and can pull details like the vendor, date, and invoice number using built-in Naming Blocks. For amounts or any other field, you can add a Custom AI Block that describes exactly what to extract, then combine these into a filename such as "Cloudflare – 2026-06 – Invoice".',
  },
  {
    question: 'Can I set my own invoice naming convention?',
    answer:
      'Yes. Combine Naming Blocks — vendor, date, invoice number, amount, and your own Custom AI Blocks — into a template so every invoice follows the same pattern. You can reorder blocks, choose separators, and set the case style once and reuse it everywhere.',
  },
  {
    question: 'Can invoices be renamed automatically when they arrive?',
    answer:
      'Yes. Point folder monitoring at your Downloads folder and new invoice PDFs are named by content as they land, using your invoice template. Every change stays in rename history so you can undo any batch.',
  },
  {
    question: 'Is it private? These are financial documents.',
    answer:
      'You choose the mode. Managed Cloud AI is the default, BYOK uses your own provider key, and LM Studio or Ollama keep supported analysis on your device. Files remain on your disk; users can optionally move them into AI-suggested folders.',
  },
  {
    question: 'Does it work with scanned invoices?',
    answer:
      'Yes. When an invoice PDF is a scan rather than selectable text, Zush falls back to AI vision that reads the page image directly. This works well for scanned invoices, receipts, and letters.',
  },
];

const receiptRenameFaq = [
  {
    question: 'Can Zush name receipts by store, date, and amount?',
    answer:
      'Yes. Zush reads each receipt — whether it is a photo from your phone or a PDF — and can build a filename from the store name, date, and amount using Naming Blocks and Custom AI Blocks, for example "Whole Foods – 2026-06-03 Receipt".',
  },
  {
    question: 'Can it rename photo receipts, not just PDFs?',
    answer:
      'Yes. Receipts photographed as HEIC or JPG are read with AI vision, so a picture named IMG_2041.jpg becomes something searchable like "Home Depot – 2026-06-05 Receipt". PDF receipts and email exports work too.',
  },
  {
    question: 'Can I organize receipts for tax season?',
    answer:
      'Yes. Add a Custom AI Block for a category — office supplies, travel, meals — and combine it with the date and amount so a year of receipts becomes consistently named and easy to total. You review every name before applying, and undo history keeps a batch reversible.',
  },
  {
    question: 'Can I process a whole backlog of receipts at once?',
    answer:
      'Yes. Drop a folder of mixed receipt photos and PDFs into Zush, review the suggested names, and apply the batch. Zush handles mixed folders of images and documents in one pass.',
  },
  {
    question: 'Is receipt data kept private?',
    answer:
      'You choose the mode: managed Cloud AI, BYOK with your own key, LM Studio or Ollama so supported receipt analysis stays on your device. Receipts are renamed in place on your disk.',
  },
];

const mcpFaq = [
  {
    question: 'Which AI assistants work with Zush MCP?',
    answer:
      'Claude Desktop, Claude Code CLI, Codex, Antigravity and Gemini CLI. The Claude Desktop connection also works in Claude Cowork tasks that run locally on your computer. Claude Desktop and Claude Code CLI connect separately. The Codex app and Codex CLI share one connection, listed in Zush as ChatGPT (Codex).',
  },
  {
    question: 'Which Zush version do I need?',
    answer:
      'Zush 3.33.0 or later on Mac, or 3.24.0.0 or later on Windows. Zush and the assistant run on the same computer, and Zush stays open while you work.',
  },
  {
    question: 'Do I have to edit a JSON or TOML config file?',
    answer:
      'No. Click MCP in the Zush sidebar, then Connect next to the assistant. Zush turns MCP on and adds itself to that assistant\'s settings. Quit and reopen the assistant, then start a new chat.',
  },
  {
    question: 'Does Zush ask before it renames anything?',
    answer:
      'Your files stay in place while the assistant shows you a preview. When the assistant asks Zush to apply the changes, Zush applies them without a second dialog, so end prompts with "wait for my approval" and review the list in chat first.',
  },
  {
    question: 'Can I undo a change made from chat?',
    answer:
      'Yes. Send "Undo that change in Zush" in the same chat, or open Activity in Zush and undo the batch there.',
  },
  {
    question: 'Where are my files analyzed?',
    answer:
      'With the AI mode you chose in Zush. With Zush Cloud AI or your own API key, the provider may receive file contents during the preview. With Ollama or LM Studio, analysis runs on your computer. The assistant sees what Zush sends back to the chat, such as old and new names.',
  },
  {
    question: 'Does the connection check use rename credits?',
    answer:
      'No. Asking Zush which plan you are on uses no rename credits. Renames count the same as in the app: 50 free AI renames, then PRO at $10 a month or $48 once for up to 3 devices.',
  },
];

const duplicateSlides: FeatureLandingPageProps['showcaseSlides'] = [
  {
    files: [
      { before: 'scan_0041 (1).pdf', after: 'Invoice 2026-1047.pdf', type: 'pdf' },
      { before: 'scan_0041.pdf', after: 'Invoice 2026-1047 DUPLICATE.pdf', type: 'pdf' },
      { before: 'notes.txt', after: 'Product Sync Meeting Notes.txt', type: 'doc' },
      { before: 'notes (1).txt', after: 'Product Sync Meeting Notes DUPLICATE.txt', type: 'doc' },
      { before: 'IMG_2291.png', after: 'Lufthansa Boarding Pass.png', type: 'image' },
      { before: 'IMG_2291 copy.png', after: 'Lufthansa Boarding Pass DUPLICATE.png', type: 'image' },
    ],
  },
  {
    files: [
      { before: 'document(3).pdf', after: 'Residential Rental Agreement.pdf', type: 'pdf' },
      { before: 'IMG_2886.jpg', after: 'Blue Bottle Coffee Receipt.jpg', type: 'image' },
      { before: 'download (2).pdf', after: 'Figma 2026-06 Invoice.pdf', type: 'pdf' },
      { before: 'download (3).pdf', after: 'Figma 2026-06 Invoice DUPLICATE.pdf', type: 'pdf' },
      { before: 'Scan_0042.pdf', after: 'Acme Supply 2026-06 Invoice.pdf', type: 'pdf' },
      { before: 'Scan_0042 copy.pdf', after: 'Acme Supply 2026-06 Invoice DUPLICATE.pdf', type: 'pdf' },
    ],
  },
];

const duplicateFaq = [
  {
    question: 'How does Zush decide that two files are duplicates?',
    answer:
      'By comparing their contents. Two files match when they hold exactly the same data, whatever they are named, so notes (1).txt, IMG_2291 copy.png, and a copy you renamed months ago are all recognized. Names are never used to decide a match.',
  },
  {
    question: 'Do duplicate files use AI credits?',
    answer:
      'No. Copies are identified before analysis and are never sent to the AI. A folder where half the files are duplicates costs the same to process as the same folder with one of each.',
  },
  {
    question: 'What happens to the copies?',
    answer:
      'You choose per Template. Keep as is leaves them untouched and unchecked. Mark in name gives each copy the original’s new name with the Duplicate Mark block added, so copies sort next to their originals. Move to Trash removes them when you apply the batch, with the count shown next to the Rename button.',
  },
  {
    question: 'Can I undo a batch that moved copies to the Trash?',
    answer:
      'Yes. Removals are recorded in Activity alongside the renames, and Undo restores the copies to their original folders under their original names. That stops working once the Trash or Recycle Bin is emptied.',
  },
  {
    question: 'Will it catch two scans of the same page?',
    answer:
      'No. Each pass through a scanner produces a different image, so the files are not identical and content matching will not pair them. The same applies to a photo and its edited export, or a document saved as both .docx and .pdf.',
  },
  {
    question: 'Can I clear duplicates without renaming anything?',
    answer:
      'Yes. The built-in Remove Duplicates Template is built from a single Original Name block, so every file keeps the name it already has and only the exact copies are cleared.',
  },
  {
    question: 'Does this work on Windows as well as Mac?',
    answer:
      'Yes. The setting and the three options are the same on both; on Windows the copies go to the Recycle Bin rather than the Trash.',
  },
];

export const SEARCH_LANDING_PAGES: Record<SearchLandingSlug, FeatureLandingPageProps> = {
  'batch-rename-files': {
    h1: 'Batch Rename Files on Mac & Windows with AI',
    h1Accent: 'Batch Rename Files',
    category: 'general',
    definitionTitle: 'What Is an AI Batch Rename Tool?',
    definitionText:
      'An AI batch rename tool renames many files in one workflow while giving each file a content-aware name. Zush reads screenshots, photos, PDFs, documents, videos, audio, and design files in mixed folders, then lets you review every name before applying changes.',
    showcaseSlides: sharedSlides,
    faqItems: batchRenameFaq,
    comparison: {
      eyebrow: 'Batch rename methods compared',
      title: 'Choose the rename method by what must change',
      intro:
        'Choose content analysis when each file needs its own description. Choose a pattern-based method when the necessary text or numbering rule is already known. Check preview and undo options before applying a large batch.',
      headers: { tool: 'Method', bestFor: 'Best for', gap: 'Where it stops' },
      rows: [
        {
          tool: 'Finder / File Explorer',
          bestFor: 'Replacing text, adding one prefix, or numbering a selection with the same rule',
          gap: 'It works from the current filename and cannot tell one invoice, screenshot, or photo from another.',
        },
        {
          tool: 'Shortcuts / PowerRename',
          bestFor: 'Repeatable pattern rules, regular expressions, dates, counters, and metadata already present in the file',
          gap: 'The useful naming logic must be known in advance; mixed folders still need to be sorted into predictable groups.',
        },
        {
          tool: 'Scripts and CLI tools',
          bestFor: 'Engineering workflows that need custom logic, metadata extraction, or integration with other automation',
          gap: 'They require maintenance and normally cannot infer a distinct descriptive title from every visual or document.',
        },
        {
          tool: 'Zush',
          bestFor: 'Mixed folders where every file needs its own content-aware name, with preview, templates, and undo',
          gap: 'Content analysis is unnecessary overhead when one simple deterministic rename rule already solves the batch.',
        },
      ],
    },
    relatedPages: [
      { title: 'Batch Rename Docs', href: '/docs/batch-rename-files' },
      { title: 'Templates Guide', href: '/docs/templates' },
      { title: 'Remove Duplicate Files', href: '/remove-duplicate-files' },
      { title: 'AI File Organizer', href: '/ai-file-organizer' },
      { title: 'AI File Renamer & Organizer', href: '/' },
      { title: 'Offline AI File Renamer', href: '/offline-ai-file-renamer' },
      { title: 'AI File Sorter', href: '/ai-file-sorter' },
      { title: 'Rename PDFs with AI', href: '/rename-pdf-with-ai' },
      { title: 'Rename Photos with AI', href: '/rename-photos-with-ai' },
    ],
    relatedBlogPosts: [
      { title: 'Rename Files by Content', href: 'rename-files-by-content-guide' },
      { title: 'Mac batch rename methods', href: 'batch-rename-files-on-mac-complete-guide' },
      { title: 'Batch rename files on Windows 11', href: 'batch-rename-files-windows-11' },
      { title: 'Preview and Undo a Batch Rename Safely', href: 'how-to-safely-batch-rename-files' },
      { title: 'Auto Rename Files on Mac', href: 'auto-rename-files-mac-guide' },
    ],
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Batch rename files with AI',
        description: 'Use Zush to batch rename files by content on Mac and Windows.',
        steps: [
          { name: 'Drop a batch into Zush', text: 'Add files, folders, or a mixed Downloads folder from your desktop.' },
          { name: 'Choose a naming pattern', text: 'Use a simple AI title or combine dates, categories, counters, original names, and metadata blocks.' },
          { name: 'Review and apply', text: 'Preview every suggested filename, regenerate individual names if needed, then apply the full batch.' },
        ],
      },
      faqItems: batchRenameFaq,
      page: {
        pagePath: '/batch-rename-files',
        description:
          'AI batch rename tool and bulk file renamer for Mac and Windows. Rename mixed folders by content with preview, templates, Naming Blocks, folder monitoring, and undo history.',
        featureList: [
          'AI batch rename tool for Mac and Windows',
          'Batch rename files by content',
          'Bulk rename files with content-aware names',
          'Batch rename screenshots, photos, PDFs, documents, design files, audio, and videos',
          'Preview every filename before applying',
          'Custom naming conventions and templates',
          'Folder monitoring for future files',
          'Works on macOS and Windows',
        ],
      },
    }),
  },
  'offline-ai-file-renamer': {
    h1: 'Offline AI File Renamer with Zush',
    h1Accent: 'Offline AI',
    category: 'general',
    definitionTitle: 'What Is an Offline AI File Renamer?',
    definitionText:
      'Rename files offline on Mac or Windows with Zush and a local LM Studio or Ollama model. Download and test a vision-capable model first, then preview content-based filenames, apply the batch, and use Rename History to undo changes. Start with 50 free renames shared across all four AI modes.',
    showcaseSlides: sharedSlides,
    faqItems: offlineRenameFaq,
    relatedPages: [
      { title: 'Offline AI Docs', href: '/docs/offline-ai' },
      { title: 'BYOK Docs', href: '/docs/byok' },
      { title: 'Naming Blocks Guide', href: '/docs/naming-blocks' },
      { title: 'AI File Organizer', href: '/ai-file-organizer' },
      { title: 'AI File Renamer & Organizer', href: '/' },
      { title: 'AI file renamer for Mac', href: '/mac' },
      { title: 'AI file renamer for Windows', href: '/windows' },
    ],
    relatedBlogPosts: [
      { title: 'Local AI File Renaming: Private and Offline', href: 'local-ai-file-renaming-ollama-guide' },
      { title: 'Cloud AI vs Local AI File Renaming', href: 'cloud-vs-local-ai-file-renaming' },
      { title: 'BYOK AI File Renaming', href: 'byok-ai-file-renaming-unlimited' },
    ],
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Rename files offline with Zush Local AI',
        description: 'Use Zush as an offline AI file renamer for private local file naming on Mac and Windows.',
        steps: [
          { name: 'Prepare a local model', text: 'Install LM Studio or Ollama and download a compatible vision-capable model while online. Check its memory and disk requirements.' },
          { name: 'Connect and test', text: 'Start the local model server. Choose LM Studio or Ollama in Zush AI Modes, select the installed model on a local endpoint, and run Test.' },
          { name: 'Review and apply names', text: 'Drop files or folders into Zush, review local AI filename suggestions, and apply the batch with undo history available.' },
        ],
      },
      faqItems: offlineRenameFaq,
      page: {
        pagePath: '/offline-ai-file-renamer',
        description:
          'Offline AI file renamer for Mac and Windows with LM Studio or Ollama, plus preview, folder monitoring, templates, Naming Blocks, and undo history.',
        featureList: [
          'Offline AI file renaming with LM Studio or Ollama',
          'Vision-capable local model setup and connection testing',
          'BYOK support for Gemini, OpenRouter, OpenAI, and Claude',
          'Preview every filename before applying changes',
          'Folder monitoring for automatic rename workflows',
          'Custom templates and 145+ Naming Blocks',
          'Undo and rename history',
          'Works on macOS and Windows',
        ],
      },
    }),
  },
  'ai-file-organizer': {
    h1: 'AI File Organizer: Sort and Name Files by Content',
    h1Accent: 'Sort and Name Files',
    category: 'general',
    definitionTitle: 'What Is an AI File Organizer?',
    definitionText:
      `Zush is an AI file organizer for Mac (macOS 15+) and Windows (10 & 11). It reads each file (PDFs, scans, photos, screenshots, video, and audio: ${SUPPORTED_FORMAT_COUNT} formats), sorts it into folders by content or plain-language rules, and gives it a searchable name in about 2 seconds per file. In our 30-file renamer tests, Zush scored 94.8/100 on Windows (November 2026) and 94.1/100 on Mac (December 2026), and it sorted mixed folders while flagging exact duplicates. You review every name and folder before anything moves, and undo restores both. Start with 50 free AI renames (no account or card); PRO is $10/month or $48 once for up to 3 devices across Zush Cloud AI, BYOK, Ollama, and LM Studio.`,
    showcaseSlides: sharedSlides,
    faqItems: fileOrganizerFaq,
    comparison: {
      eyebrow: 'AI file organizers compared',
      title: 'The best AI file organizer depends on what decides where a file goes',
      intro:
        `For mixed folders on Mac and Windows, our pick is Zush, which we make. It reads ${SUPPORTED_FORMAT_COUNT} formats including scans, video, and audio, sorts each file by Auto grouping or your plain-language Folder rules, and gives it a descriptive name, with a preview before anything moves and undo afterwards. 50 AI renames are free; $48 once covers unlimited renames with the Zush cloud AI included. Rule engines fit when the condition is already in the filename or date, and Sparkle fits hands-off cleanup of one Mac. We checked competitor details on vendor pages and official stores on November 17, 2026. On December 1, 2026 we gave Zush, Files Magic AI, Floxtop, Sortio and RenameClick the same 33-file folder on a Mac; what each app moved, renamed and flagged is in the`,
      introLink: { label: 'Mac organizer test', href: '/blog/best-ai-file-organizers-mac#hands-on-test-five-mac-apps-sort-the-same-33-files' },
      headers: { tool: 'Organizer', bestFor: 'Best for', gap: 'Where it stops' },
      rows: [
        {
          tool: 'Zush',
          bestFor: 'Sorting and naming mixed files by content in one reviewed batch on Mac and Windows, with Templates, Naming Blocks, Monitor for new files, right-click renaming in Finder and File Explorer, exact-duplicate detection in the same batch, and cloud, own-key, or local AI. $10 a month or $48 once for up to 3 devices.',
          gap: 'Not a disk cleaner, document-management system, or photo library. Duplicate detection finds exact copies, not files that only look alike. No Linux version.',
        },
        {
          tool: 'Sparkle',
          bestFor: 'Hands-off cleanup of Desktop, Downloads, and Documents on a schedule',
          gap: 'Mac only and does not rename files. It builds its own folder library rather than following rules you write. No free tier; the trial needs a card.',
        },
        {
          tool: 'Sortio',
          bestFor: 'A plain-language prompt that renames and routes files on Mac, Windows, and Linux',
          gap: 'Watch folders need Pro, a subscription with a hosted AI allowance. The free plan has rule-based sorting and a one-time AI trial; after the first setup sort you sign in with email or Google.',
        },
        {
          tool: 'RenameClick',
          bestFor: 'Folder sets you pick, copy, or create, or matching existing subfolders up to three levels deep',
          gap: 'You maintain the category list rather than describing the grouping. The lifetime license has no hosted AI: it runs a bundled local model (16 GB of RAM recommended) or your own API key.',
        },
        {
          tool: 'AI File Sorter (open source)',
          bestFor: 'A free app for Windows, macOS, and Linux that suggests categories and filenames from file content',
          gap: 'You set up a local model or API yourself and pick from category lists rather than writing folder rules. The project does not document a watch folder.',
        },
        {
          tool: 'Hazel, File Juggler, DropIt',
          bestFor: 'Deterministic rules on name, extension, date, or matched text',
          gap: 'Every condition must be written by hand, and none of them understand what a photo, video, or scan shows.',
        },
      ],
    },
    relatedPages: [
      { title: 'AI File Sorter', href: '/ai-file-sorter' },
      { title: 'Remove Duplicate Files', href: '/remove-duplicate-files' },
      { title: 'AI Folder Sorting: Auto and Custom Rules', href: '/docs/folder-sorting' },
      { title: 'Folder Monitoring Docs', href: '/docs/folder-monitoring' },
      { title: 'Templates Guide', href: '/docs/templates' },
      { title: 'Naming Blocks Guide', href: '/docs/naming-blocks' },
      { title: 'Batch Rename Files with AI', href: '/batch-rename-files' },
      { title: 'Offline AI File Renamer', href: '/offline-ai-file-renamer' },
      { title: 'AI File Renamer & Organizer', href: '/' },
      { title: 'AI file renamer for Mac', href: '/mac' },
      { title: 'AI file renamer for Windows', href: '/windows' },
    ],
    relatedBlogPosts: [
      { title: 'Sort Files into Folders with AI on Mac', href: 'sort-files-into-folders-with-ai-mac' },
      { title: 'Sort Files into Folders with AI on Windows', href: 'sort-files-into-folders-with-ai-windows' },
      { title: 'Best AI File Sorters for Mac and Windows', href: 'best-ai-file-sorters' },
      { title: 'Best AI File Organizers for Windows 11', href: 'best-ai-file-organizers-windows' },
      { title: 'Best AI File Organizers for Mac', href: 'best-ai-file-organizers-mac' },
      { title: 'Best AI Document Organizers', href: 'best-ai-document-organizers' },
      { title: 'Automatic File Organizer for Mac', href: 'automate-file-organization-macos' },
      { title: 'Best Ways to Organize Photos on Mac', href: 'best-ways-to-organize-photos-on-mac' },
      { title: 'Declutter Your Mac: File Cleanup Guide', href: 'declutter-your-mac-file-cleanup-guide' },
    ],
    contextualGuideLink: {
      before: 'Comparing apps before you choose a workflow? See the',
      label: 'best AI file organizers for Mac',
      href: '/blog/best-ai-file-organizers-mac',
      after: 'for a verification-first breakdown of renaming, moving, local AI, undo, and pricing.',
    },
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Organize files with AI',
        description: 'Use Zush to create descriptive, consistent filenames for Mac and Windows folders with optional AI folder sorting.',
        steps: [
          { name: 'Drop a messy folder into Zush', text: 'Add Downloads, a screenshots folder, a client folder, or any mixed batch of files.' },
          { name: 'Pick a naming convention', text: 'Use an AI title or combine dates, clients, categories, counters, and metadata with templates and Naming Blocks.' },
          { name: 'Choose Auto or custom folder rules', text: 'Enable AI folder sorting. Let Auto group files by content, or write plain-language instructions. Choose a destination and optionally reuse suitable existing folders.' },
          { name: 'Review, apply, and automate', text: 'Preview the names and suggested folders before applying the batch. Save the rules in a Template for Monitor to process new files.' },
        ],
      },
      faqItems: fileOrganizerFaq,
      page: {
        pagePath: '/ai-file-organizer',
        description:
          'AI file organizer for Mac and Windows. Zush reads each file, sorts it into folders by content or plain-language rules, and gives it a searchable name, with a preview before anything moves and undo afterwards. 50 free AI renames; $10 a month or $48 one-time.',
        featureList: [
          'AI file organizer for Mac and Windows',
          'Sort files into folders by content with Auto or plain-language Folder rules',
          'Name files by content, not just by pattern',
          'Find exact duplicates in the same batch and keep them, mark them in the name, or move them to the Trash or Recycle Bin; copies do not use renames',
          'Organize screenshots, PDFs, invoices, photos, documents, audio, and videos',
          'Automatic naming for Downloads via folder monitoring',
          'Consistent naming conventions with templates and 145+ Naming Blocks',
          'Preview every filename before applying',
          'Undo and rename history',
        ],
      },
    }),
  },
  'ai-file-sorter': {
    h1: 'AI File Sorter: Sort Files into Folders with Your Own Rules',
    h1Accent: 'Your Own Rules',
    category: 'general',
    definitionTitle: 'What Is an AI File Sorter?',
    definitionText:
      'Zush is an AI file sorter for Mac and Windows that automatically organizes messy Downloads, Desktop, and project folders. Describe the folders you want in plain language (up to 5,000 characters), such as “Group invoices by company and receipts by month,” or let Auto group files by content. Zush reads each file, renames it, and moves it into the right folder after you review the plan—with Monitor for newly arriving files, 50 free renames, and full batch undo.',
    showcaseSlides: fileSorterSlides,
    faqItems: fileSorterFaq,
    comparison: {
      eyebrow: 'File sorters compared',
      title: 'Rules, categories, or a prompt: how file sorters decide',
      intro:
        `Every sorter needs a way to decide where a file goes. Rule engines match names and dates, category sorters pick from a list you maintain, and prompt-based sorters follow instructions you write. Zush follows your prompt, reads ${SUPPORTED_FORMAT_COUNT} formats including video and audio, and renames each file in the same batch. We checked competitor details on vendor pages, official stores, and the AI File Sorter GitHub repository on November 17, 2026. In November 2026 we also gave Zush, AI File Sorter, Sortio and RenameClick the same 33-file folder on Windows, and on December 1, 2026 Zush, Files Magic AI, Floxtop, Sortio and RenameClick sorted it on a Mac; the folders, names and undo results are in the`,
      introLink: { label: 'hands-on sorter test', href: '/blog/best-ai-file-sorters#hands-on-test-four-sorters-the-same-33-files' },
      headers: { tool: 'Sorter', bestFor: 'How it decides', gap: 'Where it stops' },
      rows: [
        {
          tool: 'Zush',
          bestFor: 'Your plain-language Folder rules, or Auto grouping by content. Reads PDFs, scans, photos, screenshots, documents, video, and audio, then renames and sorts in one reviewed batch on Mac and Windows.',
          gap: 'Review ambiguous files before applying. Nested folders, such as year and then month, come from an explicit Folder rule.',
        },
        {
          tool: 'AI File Sorter (open source)',
          bestFor: 'A free AGPL app for Windows, macOS, and Linux that suggests categories, subcategories, and filenames from file content, with built-in local models or your own API key',
          gap: 'You pick from category whitelists rather than writing your own folder rules, and the default mode sorts only into subfolders that already exist. In our test, 7 of 33 files went to placeholder folders such as “Unrestricted”. There are no naming Templates or folder monitoring.',
        },
        {
          tool: 'Sortio',
          bestFor: 'A plain-language prompt that renames and routes files on Mac, Windows, and Linux',
          gap: 'Watch folders need Pro, a subscription with a hosted AI allowance. The free plan has up to five sorting rules and a one-time AI trial; after the first setup sort you sign in with email or Google. In our Windows test, content analysis, renaming and duplicate handling were all off by default; on a Mac it sorted by file format and set the 3 exact copies aside.',
        },
        {
          tool: 'RenameClick',
          bestFor: 'Folder sets you pick, copy, or create, or matching existing subfolders up to three levels deep',
          gap: 'You maintain the category list rather than describing the grouping. The lifetime license has no hosted AI: it runs a bundled local model or your own API key. In our test it skipped RAW photos and left 7 of 33 files unsorted.',
        },
        {
          tool: 'Sparkle',
          bestFor: 'Hands-off cleanup of Desktop, Downloads, and Documents on a schedule',
          gap: 'Mac only and does not rename files. It builds its own folder library rather than following rules you write. In our Mac test it scanned the folder, then asked for a plan or a free trial before showing a sort plan.',
        },
        {
          tool: 'Hazel, File Juggler, DropIt',
          bestFor: 'Deterministic rules on name, extension, date, or matched text',
          gap: 'Every condition must be written by hand, and none of them understand what a photo, video, or scan shows.',
        },
      ],
    },
    relatedPages: [
      { title: 'AI Folder Sorting Docs', href: '/docs/folder-sorting' },
      { title: 'AI File Organizer', href: '/ai-file-organizer' },
      { title: 'Hazel Alternative with AI', href: '/hazel-alternative' },
      { title: 'Folder Monitoring Docs', href: '/docs/folder-monitoring' },
      { title: 'Offline AI File Renamer', href: '/offline-ai-file-renamer' },
      { title: 'AI file sorter for Mac', href: '/mac' },
      { title: 'AI file sorter for Windows', href: '/windows' },
    ],
    relatedBlogPosts: [
      { title: 'Best AI File Sorters for Mac and Windows', href: 'best-ai-file-sorters' },
      { title: 'AI Folder Sorting Prompts: 30 Examples', href: 'ai-folder-sorting-prompts' },
      { title: 'Sort Files into Folders with AI on Windows', href: 'sort-files-into-folders-with-ai-windows' },
      { title: 'Sort Files into Folders with AI on Mac', href: 'sort-files-into-folders-with-ai-mac' },
      { title: 'Zush vs Sortio', href: 'zush-vs-sortio' },
      { title: 'Sparkle Alternatives for Mac', href: 'sparkle-alternatives' },
    ],
    contextualGuideLink: {
      before: 'Need a starting point for your own rules? Copy one of the',
      label: '30 folder sorting prompts',
      href: '/blog/ai-folder-sorting-prompts',
      after: ' for invoices, receipts, photos, clients, videos, and Downloads.',
    },
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Sort files into folders with AI',
        description: 'Use Zush on Mac or Windows to sort files into folders by content, following Auto grouping or your own plain-language folder rules.',
        steps: [
          { name: 'Add files and choose a Template', text: 'Open AI Rename, choose a Template for the filenames, and add a folder of mixed files.' },
          { name: 'Pick a destination folder', text: 'Use the folder control below the Naming Blocks to choose where sorted folders are created, or keep the original location.' },
          { name: 'Turn on Sort and write Folder rules', text: 'Enable Sort, then leave Folder rules empty for Auto or describe the grouping, for example “Group invoices by company and receipts by month.”' },
          { name: 'Review names and folders', text: 'Check the proposed filenames and folder groups. Rename a folder or move a file to another group if needed, then apply the batch.' },
          { name: 'Automate new files', text: 'Save the destination and Folder rules in a Template and assign it to a monitored folder such as Downloads.' },
        ],
      },
      faqItems: fileSorterFaq,
      page: {
        pagePath: '/ai-file-sorter',
        description:
          'AI file sorter for Mac and Windows. Zush reads file content, follows Auto grouping or your own plain-language folder rules, renames each file, and moves it into the right folder after review. Works with cloud AI, your own API key, or local AI.',
        featureList: [
          'Sort files into folders by content on Mac and Windows',
          'Plain-language Folder rules up to 5,000 characters, or Auto grouping',
          'Rename and sort files in one reviewed batch',
          'Choose a destination folder, reuse folders you already have, or sort only into existing folders',
          'Sort PDFs, scans, photos, screenshots, documents, videos, and audio',
          'Automatic sorting of new files with folder monitoring',
          'Local AI folder sorting with LM Studio or Ollama',
          'Templates with folder rules can be exported and imported',
        ],
      },
    }),
  },
  'hazel-alternative': {
    h1: 'The Hazel Alternative That Reads Your Files',
    h1Accent: 'Hazel Alternative',
    category: 'general',
    // Hazel is macOS-only. This page happened to render Mac buttons because the
    // detection default is Mac; state it so a change to that default cannot
    // silently break it.
    forceOS: 'mac',
    definitionTitle: 'Zush vs Hazel: File Details Plus Content',
    definitionText:
      'Hazel is a rule engine for macOS: it watches folders and acts on files by conditions you write, such as name patterns, dates, or kind. Zush works with the same file details. Naming Blocks such as Created Date, Modified Date, Year, Month, Extension, and Original Name build a name from them, Monitor can watch only certain file types (and on Mac, only names that start with a given prefix), and folder rules can sort files by year and month. On top of that, Zush reads what each file contains, so the vendor on an invoice or the subject of a photo can decide the name or folder. You describe folders in plain language, such as “Group invoices by company and receipts by month,” instead of building conditions. Every batch stays in undo history, and Zush runs on Mac and Windows, while Hazel is macOS-only.',
    showcaseSlides: sharedSlides,
    faqItems: hazelAlternativeFaq,
    directAnswerSection: {
      heading: 'What is the best Hazel alternative?',
      answer:
        'For naming and sorting files, Zush. It handles what Hazel rules do with names, dates, and file types, and it also reads the file, so the vendor on an invoice or the subject of a photo can decide the name or folder. It runs on Mac and Windows. Keep Hazel if your rules run shell scripts or AppleScript, extract archives, or clean up the disk. If you want a classic rule engine on Windows, File Juggler and DropIt are the closest Hazel equivalents.',
      steps: [
        'List the Hazel rules you rely on. Rules that rename or move files can move to Zush; only rules that run scripts, extract archives, or clean up the disk still need Hazel.',
        'Rebuild each naming rule as a Zush Template. Use Created Date, Modified Date, Year, Month, Extension, or Original Name for the parts Hazel took from the file, and add AI blocks such as Title or Vendor where the name depends on what is inside.',
        'Turn on Sort and describe the folders, such as “Group receipts by year, then by month,” then review the proposed names and folders on a sample batch.',
        'Assign the Template to Monitor and limit it to the file types your Hazel rule matched, so new files are named and sorted as they arrive.',
      ],
    },
    comparison: {
      eyebrow: 'Hazel alternatives compared',
      title: 'Rule engines vs content-aware organizers',
      intro:
        'Hazel and its Windows counterparts act on conditions you write. Zush can build names and folders from the same file details and also reads the file itself. Competitor details were checked on vendor pages on September 27, 2026.',
      headers: { tool: 'Tool', bestFor: 'Best for', gap: 'Where it stops' },
      rows: [
        {
          tool: 'Hazel',
          bestFor: 'Mac automation built from conditions on name, kind, date, or source, with actions such as move, tag, or run a script',
          gap: 'macOS only; every rule is written by hand, and a condition cannot tell what a photo, scan, or video shows.',
        },
        {
          tool: 'Zush',
          bestFor: 'Naming and sorting by dates, extension, and original name, and by what each file contains, with plain-language Folder rules, Monitor for new files, and undo on Mac and Windows',
          gap: 'Not a general automation engine: no shell-script actions, archive extraction, or disk cleanup rules like Hazel.',
        },
        {
          tool: 'File Juggler',
          bestFor: 'Hazel-style rules on Windows, including conditions on text found in PDF, Word, and Excel files',
          gap: 'Windows only; rules match text and metadata rather than understanding photos or video.',
        },
        {
          tool: 'DropIt',
          bestFor: 'Free, open-source sorting on Windows by name, extension, size, or date',
          gap: 'Rules only; it does not read file content or suggest names.',
        },
        {
          tool: 'Sparkle',
          bestFor: 'Hands-off cleanup of Desktop, Downloads, and Documents on a schedule',
          gap: 'Mac only and subscription based; it builds its own library structure rather than a naming convention you control.',
        },
      ],
    },
    relatedPages: [
      { title: 'AI File Sorter', href: '/ai-file-sorter' },
      { title: 'AI File Organizer', href: '/ai-file-organizer' },
      { title: 'AI Folder Sorting: Auto and Custom Rules', href: '/docs/folder-sorting' },
      { title: 'Folder Monitoring Docs', href: '/docs/folder-monitoring' },
      { title: 'Naming Blocks Guide', href: '/docs/naming-blocks' },
      { title: 'Batch Rename Files with AI', href: '/batch-rename-files' },
      { title: 'AI File Renamer & Organizer', href: '/' },
      { title: 'AI file renamer for Mac', href: '/mac' },
    ],
    relatedBlogPosts: [
      { title: 'Automatic File Organizer for Mac', href: 'automate-file-organization-macos' },
      { title: 'Folder Monitoring for Automatic Renaming', href: 'folder-monitoring-automatic-file-renaming' },
      { title: 'Declutter Your Mac: File Cleanup Guide', href: 'declutter-your-mac-file-cleanup-guide' },
    ],
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Switch from Hazel to Zush',
        description: 'Move Hazel naming and sorting rules to Zush, which names files by their details and content on Mac and Windows.',
        steps: [
          { name: 'Point Zush at a folder', text: 'Add a watched folder such as Downloads, or drop in an existing batch of files.' },
          { name: 'Choose a naming convention', text: 'Combine Created Date, Modified Date, Extension, or Original Name with AI blocks such as Title or Client using Templates and Naming Blocks.' },
          { name: 'Describe the folders', text: 'Turn on Sort and write folder rules in plain language, such as “Group invoices by company and receipts by month,” instead of building Hazel conditions.' },
          { name: 'Review, apply, and monitor', text: 'Preview every name and folder, apply the batch, then enable folder monitoring so new files are named and sorted automatically.' },
        ],
      },
      faqItems: hazelAlternativeFaq,
      page: {
        pagePath: '/hazel-alternative',
        description:
          'Hazel alternative for Mac and Windows that names files by content. Zush reads screenshots, PDFs, photos, and documents, monitors folders, and keeps full undo history.',
        featureList: [
          'File naming from dates, extension, and original name, plus file content',
          'AI folder sorting with plain-language folder rules instead of conditions',
          'Folder monitoring with file type filters for automatic renaming and sorting',
          'Works on macOS and Windows, not macOS only',
          'Templates, Naming Blocks, and Custom AI Blocks',
          'Preview every filename before applying',
          'Undo and rename history',
        ],
      },
    }),
  },
  'rename-invoices-with-ai': {
    h1: 'Rename Invoice PDFs with AI',
    h1Accent: 'Rename Invoice PDFs',
    category: 'pdf',
    definitionTitle: 'What Is AI Invoice Renaming?',
    definitionText:
      'Zush reads text and scanned invoice PDFs, extracts fields such as vendor, date, invoice number, and amount, then applies your naming template. For example, "download (7).pdf" can become "2026-07-18 – Cloudflare – INV-1042 – 249 USD.pdf".',
    showcaseSlides: invoiceSlides,
    faqItems: invoiceRenameFaq,
    relatedPages: [
      { title: 'Zush for Accountants and Bookkeepers', href: '/for-accountants' },
      { title: 'AI file renamer for Windows', href: '/windows' },
      { title: 'Rename PDFs with AI', href: '/rename-pdf-with-ai' },
      { title: 'Rename & Organize Receipts with AI', href: '/rename-receipts-with-ai' },
      { title: 'Custom AI Blocks Docs', href: '/docs/custom-ai-blocks' },
      { title: 'Naming Blocks Guide', href: '/docs/naming-blocks' },
      { title: 'Offline AI File Renamer', href: '/offline-ai-file-renamer' },
      { title: 'BYOK Docs', href: '/docs/byok' },
    ],
    relatedBlogPosts: [
      { title: 'How to Automatically Rename Invoices with AI', href: 'automatically-rename-invoices-ai' },
      { title: 'Invoice File Naming Convention', href: 'invoice-file-naming-convention' },
      { title: 'Rename PDF Files Automatically', href: 'rename-pdf-files-automatically' },
      { title: 'Naming Blocks File Naming Guide', href: 'naming-blocks-file-naming-guide' },
    ],
    contextualGuideLink: {
      before: 'Need the complete accounting workflow? Follow the',
      label: 'guide to automatically renaming invoices with AI',
      href: '/blog/automatically-rename-invoices-ai',
      after: 'for naming Templates, review steps, and web-versus-desktop tool comparisons.',
    },
    directAnswerSection: {
      heading: 'How do you automatically rename invoice PDFs?',
      answer:
        'Use Zush on Mac or Windows to read each text or scanned invoice PDF, extract vendor, date, invoice number, and amount, and build consistent filenames from a reusable Template. In our November 2026 30-file benchmark, Zush renamed 4 of 4 scanned PDFs with no text layer and scored 94.8/100; across 1.24M anonymized renames, analysis averages about 2 seconds per file. Every batch is previewed with full undo, starts with 50 free renames (no signup), and supports offline AI via Ollama or LM Studio for sensitive bookkeeping folders.',
      steps: [
        'Add invoice PDFs or point folder monitoring at the folder where new invoices arrive.',
        'Build a template from vendor, date, invoice number, amount, and any custom field you need.',
        'Review the names, apply the batch, and undo it from rename history if the convention needs revision.',
      ],
    },
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Rename invoices automatically with AI',
        description: 'Use Zush to rename invoice PDFs by vendor, date, and amount on Mac and Windows.',
        steps: [
          { name: 'Add your invoices', text: 'Drop a folder of invoice PDFs, or point folder monitoring at Downloads.' },
          { name: 'Build an invoice template', text: 'Combine vendor, date, invoice number, and a Custom AI Block for the amount into one naming pattern.' },
          { name: 'Review and apply', text: 'Preview every invoice name, adjust if needed, and apply the batch with undo history available.' },
        ],
      },
      faqItems: invoiceRenameFaq,
      page: {
        pagePath: '/rename-invoices-with-ai',
        description:
          'AI invoice renamer for Mac and Windows. Zush reads vendor, date, and amount from invoice PDFs, applies your naming convention, and supports scanned invoices, folder monitoring, and undo.',
        featureList: [
          'Rename invoice PDFs by vendor, date, and invoice number',
          'Extract amounts and custom fields with Custom AI Blocks',
          'Read scanned invoices with AI vision',
          'Automatic renaming for Downloads via folder monitoring',
          'Consistent invoice naming conventions with templates',
          'Private modes: BYOK and Local AI',
          'Preview every filename and undo any batch',
        ],
      },
    }),
  },
  'rename-receipts-with-ai': {
    h1: 'Rename and Organize Receipts with AI',
    h1Accent: 'Organize Receipts',
    category: 'pdf',
    definitionTitle: 'What Is AI Receipt Renaming?',
    definitionText:
      'AI receipt renaming turns IMG_2041.jpg into "Whole Foods – 2026-06-03 Receipt", pulling the store, date, and amount from receipt photos and PDFs.',
    showcaseSlides: receiptSlides,
    faqItems: receiptRenameFaq,
    directAnswerSection: {
      heading: 'How do I rename receipts so they are easy to find at tax time?',
      answer:
        'Use one pattern for every receipt, with the date first: 2026-06-03 – Whole Foods – 84 USD – Meals.jpg sorts by day, shows the store, and makes the amount searchable. Zush reads receipt photos, HEIC images, and PDFs, proposes the date, merchant, total, and an expense category, and waits for your review. Check the purchase date rather than the card posting date, and the total rather than the subtotal or tip line.',
      steps: [
        'Collect a week of receipts in one intake folder, including photos from your phone and PDF receipts from email.',
        'In Zush, build a Template from Detected Date, Vendor, Amount, and a Custom AI Block for the expense category you report on.',
        'Review each suggestion against the receipt. Fix faded or cropped photos by hand, and leave the amount out when it is not readable.',
        'Apply the batch, then assign the Template to folder monitoring so new receipts are named the same way as they arrive.',
      ],
    },
    comparison: {
      eyebrow: 'Receipt filing methods',
      title: 'Which way to file receipts',
      intro: 'Expense apps track spending; a folder of well-named files is the record you keep. Many people use both. Choose by whether you need the file itself to say what it is.',
      headers: { tool: 'Method', bestFor: 'Best for', gap: 'Where it stops' },
      rows: [
        {
          tool: 'Renaming by hand',
          bestFor: 'A few receipts a month',
          gap: 'Slow and inconsistent once photos, PDFs, and email receipts pile up.',
        },
        {
          tool: 'Expense and accounting apps',
          bestFor: 'Approvals, reimbursement, and syncing totals into bookkeeping',
          gap: 'The original image often stays inside the app with a generic name, so your own folder copy stays hard to search.',
        },
        {
          tool: 'Scanner app naming',
          bestFor: 'Adding a date or counter at the moment of scanning',
          gap: 'Names come from the scan time, not the store or amount on the receipt.',
        },
        {
          tool: 'Zush',
          bestFor: 'A folder of receipt photos and PDFs that each need date, merchant, and amount in the name, with preview, monitoring, and undo',
          gap: 'It names files; it does not submit expenses, check totals, or replace the records your tax rules require you to keep.',
        },
      ],
    },
    relatedPages: [
      { title: 'Rename & Organize Invoices with AI', href: '/rename-invoices-with-ai' },
      { title: 'Rename Photos with AI', href: '/rename-photos-with-ai' },
      { title: 'Rename PDFs with AI', href: '/rename-pdf-with-ai' },
      { title: 'Custom AI Blocks Docs', href: '/docs/custom-ai-blocks' },
      { title: 'AI File Organizer', href: '/ai-file-organizer' },
      { title: 'Offline AI File Renamer', href: '/offline-ai-file-renamer' },
    ],
    relatedBlogPosts: [
      { title: 'How to Automatically Rename Invoices with AI', href: 'automatically-rename-invoices-ai' },
      { title: 'Naming Blocks File Naming Guide', href: 'naming-blocks-file-naming-guide' },
      { title: 'Rename PDF Files Automatically', href: 'rename-pdf-files-automatically' },
      { title: 'Organize Client Files for Freelancers', href: 'organize-client-files-freelancers-mac' },
    ],
    contextualGuideLink: {
      before: 'Receipts and invoices can share one reviewed intake process; see how to',
      label: 'automatically rename invoices with AI',
      href: '/blog/automatically-rename-invoices-ai',
      after: 'and adapt the same vendor-date-amount convention for receipt photos and PDFs.',
    },
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Rename and organize receipts with AI',
        description: 'Use Zush to name receipt photos and PDFs by store, date, and amount on Mac and Windows.',
        steps: [
          { name: 'Add your receipts', text: 'Drop a folder of receipt photos and PDFs, or point folder monitoring at where they land.' },
          { name: 'Build a receipt template', text: 'Combine store, date, amount, and a Custom AI Block for a tax or expense category.' },
          { name: 'Review and apply', text: 'Preview every receipt name, apply the batch, and undo from history if a folder needs another pass.' },
        ],
      },
      faqItems: receiptRenameFaq,
      page: {
        pagePath: '/rename-receipts-with-ai',
        description:
          'AI receipt organizer for Mac and Windows. Zush names receipt photos and PDFs by store, date, and amount, adds tax categories with Custom AI Blocks, and keeps undo history.',
        featureList: [
          'Name receipts by store, date, and amount',
          'Read photo receipts (HEIC, JPG) with AI vision',
          'Add tax or expense categories with Custom AI Blocks',
          'Batch process a backlog of mixed receipts',
          'Private modes: BYOK and Local AI',
          'Preview every filename and undo any batch',
        ],
      },
    }),
  },
  'rename-scanned-documents': {
    h1: 'Rename Scanned Documents and PDFs by Content',
    h1Accent: 'Scanned Documents and PDFs',
    category: 'pdf',
    definitionTitle: 'What Is Automatic Scan Renaming?',
    definitionText:
      'Zush names scanned documents and PDFs automatically on Mac and Windows. It reads each page, finds the document type, party, and date, and turns "doc04512320261113.pdf" into "City Of Riverton Parking Citation 0773415 2026-11-13.pdf". You review the names before they apply. 50 AI renames are free; PRO is $10/month or $48 once.',
    showcaseSlides: scannedDocumentSlides,
    faqItems: scannedDocumentFaq,
    relatedPages: [
      { title: 'Rename PDFs with AI', href: '/rename-pdf-with-ai' },
      { title: 'Rename & Organize Invoices with AI', href: '/rename-invoices-with-ai' },
      { title: 'Rename & Organize Receipts with AI', href: '/rename-receipts-with-ai' },
      { title: 'AI Folder Sorting: Auto and Custom Rules', href: '/docs/folder-sorting' },
      { title: 'Folder Monitoring Docs', href: '/docs/folder-monitoring' },
      { title: 'Offline AI File Renamer', href: '/offline-ai-file-renamer' },
      { title: 'Naming Blocks Guide', href: '/docs/naming-blocks' },
    ],
    relatedBlogPosts: [
      { title: 'How to Rename Scans: Scanner Settings, OCR & AI', href: 'rename-scanned-documents-automatically' },
      { title: 'Rename PDF Files Automatically', href: 'rename-pdf-files-automatically' },
      { title: 'How to Automatically Rename Invoices with AI', href: 'automatically-rename-invoices-ai' },
      { title: 'Folder Monitoring for Automatic Renaming', href: 'folder-monitoring-automatic-file-renaming' },
    ],
    contextualGuideLink: {
      before: 'Coming from a document scanner? Follow the',
      label: 'guide to renaming scanned documents automatically',
      href: '/blog/rename-scanned-documents-automatically',
      after: 'for scanner-specific defaults, naming conventions, and a watch-folder setup.',
    },
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Rename scanned documents automatically',
        description: 'Use Zush to name scanner output by document type, party, and date on Mac and Windows.',
        steps: [
          { name: 'Add your scans', text: 'Drop a folder of scanned PDFs, or point folder monitoring at the folder your scanner saves into.' },
          { name: 'Build a scan template', text: 'Combine document type, vendor or party, and date Naming Blocks — add a Custom AI Block for case numbers or categories.' },
          { name: 'Review and apply', text: 'Preview every proposed name, adjust the template if needed, and apply the batch with undo history available.' },
        ],
      },
      faqItems: scannedDocumentFaq,
      page: {
        pagePath: '/rename-scanned-documents',
        description:
          'AI scan renamer for Mac and Windows. Zush reads scanned PDFs and names them by content: document type, party, and date, with folder monitoring and undo.',
        featureList: [
          'Rename Scan0001.pdf files by what each page actually says',
          'AI vision reads image-only scans without an OCR text layer',
          'Works with ScanSnap, Brother, Epson, Canon, and HP scanner output',
          'Automatic renaming for scanner folders via folder monitoring',
          'Consistent conventions with Templates and Naming Blocks',
          'Private modes: BYOK and Local AI',
          'Preview every filename and undo any batch',
        ],
      },
    }),
  },
  'for-accountants': {
    h1: 'Zush for Accountants and Bookkeepers',
    h1Accent: 'Accountants',
    category: 'pdf',
    definitionTitle: 'What Does Zush Do for Accounting Work?',
    definitionText:
      'Zush reads every invoice, receipt, statement, and scan in a client folder and renames it to your convention — "download (7).pdf" becomes "2026-06-12 – Acme Supply – INV-10234 – 1,204 USD" — so reconciliation and close start from folders that are already inventories.',
    showcaseSlides: accountantSlides,
    faqItems: accountantFaq,
    relatedPages: [
      { title: 'Rename & Organize Invoices with AI', href: '/rename-invoices-with-ai' },
      { title: 'Rename & Organize Receipts with AI', href: '/rename-receipts-with-ai' },
      { title: 'Rename Scanned Documents', href: '/rename-scanned-documents' },
      { title: 'Invoice Template Setup', href: '/docs/templates/invoices' },
      { title: 'AI Folder Sorting: Auto and Custom Rules', href: '/docs/folder-sorting' },
      { title: 'Folder Monitoring Docs', href: '/docs/folder-monitoring' },
      { title: 'Offline AI File Renamer', href: '/offline-ai-file-renamer' },
    ],
    relatedBlogPosts: [
      { title: 'Invoice File Naming Convention', href: 'invoice-file-naming-convention' },
      { title: 'How to Organize Invoices and Receipts', href: 'how-to-organize-invoices-and-receipts' },
      { title: 'Rename Invoices for QuickBooks & Xero', href: 'rename-invoices-for-quickbooks-xero' },
      { title: 'How to Organize Tax Documents', href: 'how-to-organize-tax-documents' },
    ],
    contextualGuideLink: {
      before: 'Building the full filing system? Start with',
      label: 'how to organize invoices and receipts',
      href: '/blog/how-to-organize-invoices-and-receipts',
      after: 'for the intake-rename-archive loop this page automates.',
    },
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Set up AI document renaming for accounting work',
        description: 'Use Zush to keep client invoices, receipts, and scans named to one convention on Mac and Windows.',
        steps: [
          { name: 'Route documents to one intake folder', text: 'Email saves, portal downloads, scanner output, and receipt photos all land in one monitored folder per client.' },
          { name: 'Build a client Template', text: 'Combine date, vendor, invoice number, and amount Naming Blocks; add a Custom AI Block for expense categories.' },
          { name: 'Review and apply batches', text: 'Preview every proposed name, apply with undo history, and let folder monitoring handle new arrivals.' },
        ],
      },
      faqItems: accountantFaq,
      page: {
        pagePath: '/for-accountants',
        description:
          'AI document renamer for accountants and bookkeepers on Mac and Windows. Zush names invoices, receipts, statements, and scans by vendor, date, number, and amount — unmetered, with preview, undo, and private local modes.',
        featureList: [
          'Rename invoices, receipts, and statements by content',
          'Read scans and receipt photos with AI vision',
          'Per-client Templates with consistent vendor spellings',
          'Expense categories via Custom AI Blocks',
          'Folder monitoring for continuous client intake',
          'Unmetered paid plans — no per-document credits',
          'Private modes: BYOK and Local AI',
        ],
      },
    }),
  },
  'for-legal': {
    h1: 'Zush for Legal Teams',
    h1Accent: 'Legal',
    category: 'pdf',
    definitionTitle: 'What Does Zush Do for Legal Files?',
    definitionText:
      'Zush reads every filing, contract, draft, and scan, extracts the matter number, date, document type, and party, and names the batch to your convention — so a sorted matter folder reads as the case chronology.',
    showcaseSlides: legalSlides,
    faqItems: legalFaq,
    relatedPages: [
      { title: 'Rename PDFs with AI', href: '/rename-pdf-with-ai' },
      { title: 'Legal Documents Template Setup', href: '/docs/templates/legal-documents' },
      { title: 'Rename Scanned Documents', href: '/rename-scanned-documents' },
      { title: 'Rename Documents with AI', href: '/rename-documents-with-ai' },
      { title: 'Offline AI File Renamer', href: '/offline-ai-file-renamer' },
      { title: 'Custom AI Blocks Docs', href: '/docs/custom-ai-blocks' },
    ],
    relatedBlogPosts: [
      { title: 'Legal File Naming Conventions', href: 'legal-file-naming-conventions' },
      { title: 'How to Rename Scans: Scanner Settings, OCR & AI', href: 'rename-scanned-documents-automatically' },
      { title: 'Rename PDF Files Automatically', href: 'rename-pdf-files-automatically' },
      { title: 'Cloud AI vs Local AI File Renaming', href: 'cloud-vs-local-ai-file-renaming' },
    ],
    contextualGuideLink: {
      before: 'Defining the firm convention first? Read the',
      label: 'legal file naming conventions guide',
      href: '/blog/legal-file-naming-conventions',
      after: 'for matter-based patterns, versioning rules, and what stays out of filenames.',
    },
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Set up AI document renaming for legal work',
        description: 'Use Zush to keep filings, contracts, and scans named by matter, date, type, and party on Mac and Windows.',
        steps: [
          { name: 'Choose the confidentiality posture', text: 'Local AI keeps supported analysis on the machine; BYOK routes it through the firm’s provider account.' },
          { name: 'Build a matter Template', text: 'Combine a matter-number Custom AI Block with date, document-type, and party blocks.' },
          { name: 'Automate intake', text: 'Point folder monitoring at the e-filing download folder and the scanner output, review batches, apply with undo.' },
        ],
      },
      faqItems: legalFaq,
      page: {
        pagePath: '/for-legal',
        description:
          'AI document renamer for law firms and legal teams on Mac and Windows. Zush names filings, contracts, and scans by matter, date, type, and party, with Local AI, preview, and undo.',
        featureList: [
          'Name documents by matter number, date, type, and party',
          'Extract firm-specific fields with Custom AI Blocks',
          'Read court filings, drafts (DOCX), and scans alike',
          'Matter folders that sort into case chronologies',
          'Local AI and BYOK for confidential documents',
          'Folder monitoring for e-filing and scanner intake',
          'Preview every batch before applying, with undo',
        ],
      },
    }),
  },
  'remove-duplicate-files': {
    h1: 'Remove Duplicate Files While You Rename',
    h1Accent: 'Duplicate Files',
    category: 'general',
    definitionTitle: 'What Is Content-Based Duplicate Detection?',
    definitionText:
      'Zush compares the contents of the files in a batch, so copies are found whatever they are called: "notes (1).txt" and "IMG_2291 copy.png" are matched with their originals by their data, not by the (1) or the word copy. Copies never reach the AI, so they cost nothing, and you decide whether they stay, get marked in the filename, or move to the Trash.',
    showcaseSlides: duplicateSlides,
    faqItems: duplicateFaq,
    relatedPages: [
      { title: 'Duplicate File Handling Docs', href: '/docs/duplicates' },
      { title: 'Batch Rename Files', href: '/batch-rename-files' },
      { title: 'Templates', href: '/docs/templates' },
      { title: 'Undo History', href: '/docs/undo-history' },
      { title: 'AI File Organizer', href: '/ai-file-organizer' },
      { title: 'Folder Monitoring Docs', href: '/docs/folder-monitoring' },
      { title: 'Rename & Organize Invoices with AI', href: '/rename-invoices-with-ai' },
    ],
    relatedBlogPosts: [
      { title: 'Find and Remove Duplicate Files on Mac', href: 'find-remove-duplicate-files-mac' },
      { title: 'Remove Duplicate Files on Windows 11', href: 'remove-duplicate-files-windows-11' },
      { title: 'Deduplicate First, Rename Once', href: 'deduplicate-before-renaming-files' },
      { title: 'Best Duplicate File Finders for Mac', href: 'best-duplicate-file-finders-mac' },
    ],
    contextualGuideLink: {
      before: 'Comparing the alternatives first? Read',
      label: 'how to find and remove duplicate files on Mac',
      href: '/blog/find-remove-duplicate-files-mac',
      after: 'for the Finder, Terminal, and Photos methods alongside this one.',
    },
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Remove duplicate files while renaming',
        description:
          'Use Zush to match copies by content and keep, mark, or trash them during a renaming batch on Mac and Windows.',
        steps: [
          {
            name: 'Turn on duplicate detection',
            text: 'Open the Template you rename with, go to Processing, and turn on Detect duplicate files.',
          },
          {
            name: 'Choose what happens to copies',
            text: 'Pick Keep as is to leave them untouched, Mark in name to label them with the Duplicate Mark block, or Move to Trash to remove them.',
          },
          {
            name: 'Review and apply',
            text: 'Read the Duplicate of labels in the preview, check the count of files that will be removed, then apply the batch with undo available from Activity.',
          },
        ],
      },
      faqItems: duplicateFaq,
      page: {
        pagePath: '/remove-duplicate-files',
        description:
          'Duplicate file remover for Mac and Windows. Zush matches copies by content, keeps them, marks them in the filename, or moves them to the Trash during a renaming batch, with a preview and undo.',
        featureList: [
          'Match copies by content, not by filename',
          'Copies are never sent to the AI and use no credits',
          'Keep copies, mark them with the Duplicate Mark block, or move them to the Trash',
          'A Remove Duplicates Template that changes no filenames',
          'Every removal previewed before it is applied',
          'Undo restores trashed copies to their original folders from Activity',
          'Works on Mac and Windows, with the Recycle Bin on Windows',
        ],
      },
    }),
  },
  mcp: {
    h1: 'Zush MCP: A File Renamer for Claude, Codex and Gemini',
    h1Accent: 'Claude, Codex and Gemini',
    category: 'general',
    definitionTitle: 'What Is Zush MCP?',
    definitionText:
      'Zush MCP is the MCP (Model Context Protocol) server built into the Zush app for Mac and Windows. Connect Claude Desktop, Claude Code CLI, Codex, Antigravity or Gemini CLI with one click, then ask in chat: Zush reads the files, suggests names and folders, creates Templates and finds exact duplicates. The assistant shows you the preview, applies it when you say so, and can undo it from the same chat.',
    showcaseSlides: sharedSlides,
    faqItems: mcpFaq,
    relatedPages: [
      { title: 'MCP Setup Docs', href: '/docs/mcp' },
      { title: 'AI File Organizer', href: '/ai-file-organizer' },
      { title: 'AI File Sorter', href: '/ai-file-sorter' },
      { title: 'Batch Rename Files', href: '/batch-rename-files' },
      { title: 'Templates', href: '/docs/templates' },
      { title: 'Undo History', href: '/docs/undo-history' },
      { title: 'Remove Duplicate Files', href: '/remove-duplicate-files' },
    ],
    relatedBlogPosts: [
      { title: 'Rename and Organize Files from Claude, Codex or Gemini', href: 'rename-files-with-ai-assistant-mcp' },
      { title: 'Claude Desktop MCP: Rename and Sort Files from Chat', href: 'claude-desktop-mcp-file-renamer' },
      { title: 'Codex MCP: Rename and Sort Files from the App or CLI', href: 'codex-mcp-rename-files' },
    ],
    contextualGuideLink: {
      before: 'Using Claude Desktop? Follow',
      label: 'the Claude Desktop MCP setup guide',
      href: '/blog/claude-desktop-mcp-file-renamer',
      after: 'for the connection check, first prompts and fixes.',
    },
    jsonLd: buildFeaturePageJsonLd({
      howTo: {
        name: 'Connect an AI assistant to Zush with MCP',
        description:
          'Connect Claude Desktop, Claude Code CLI, Codex, Antigravity or Gemini CLI to Zush on Mac or Windows, then rename and sort files from chat.',
        steps: [
          {
            name: 'Connect the assistant',
            text: 'Open the assistant, then open Zush, click MCP in the sidebar and click Connect next to the assistant under AI assistants.',
          },
          {
            name: 'Restart and check',
            text: 'Quit and reopen the assistant, start a new chat and ask: Ask Zush which plan I\'m on and how many files I can rename right now.',
          },
          {
            name: 'Preview, apply or undo',
            text: 'Ask the assistant to use Zush to suggest names for a folder and wait for your approval. Reply Apply these changes in Zush to rename, or Undo that change in Zush to reverse the batch.',
          },
        ],
      },
      faqItems: mcpFaq,
      page: {
        pagePath: '/mcp',
        description:
          'Zush MCP connects Claude Desktop, Claude Code CLI, Codex, Antigravity and Gemini CLI to the Zush file renamer on Mac and Windows, so you can rename, sort and undo files from chat.',
        featureList: [
          'One-click Connect for Claude Desktop, Claude Code CLI, Codex, Antigravity and Gemini CLI',
          'Suggest filenames from file contents and review them in chat',
          'Sort files into folders without renaming them',
          'Create reusable Templates from a chat message',
          'Find exact duplicate files by content',
          'Undo a batch from the chat or from Activity',
          'Works on Mac and Windows with the AI mode chosen in Zush',
        ],
      },
    }),
  },
};
