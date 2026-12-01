# AI file sorters on Mac: five apps, one 33-file folder

Run on 1 December 2026 on a MacBook with Apple M5 and 16 GB of RAM, macOS 26.6.2, natively, not in a virtual machine. Zush ran this test for its own website, so it is not an independent review. Every app got a fresh copy of the same unsorted folder as the [Windows sorter test](../windows-ai-sorters-2026-11-30/README.md), its default settings with English output, and the same request where the app takes one: sort the files into folders by what they are.

## Results

| Run | Sign-up before the first sort | Files moved into folders | Folders created | Renamed in the same pass | Exact copies flagged (of 3) | Undo of the whole sort |
|---|---|---|---|---|---|---|
| Zush 3.28.0, Auto, duplicates marked | No | 33 of 33 | 5 | 33 | 3, marked in the name | Undo All: all 33 back, SHA-256 checked |
| Files Magic AI 2.1, AI Organize (Power User template) | No separate sign-up | 33 of 33 | 11, inside "Magic Library" | 0 | 0 | One click: all 33 back, SHA-256 checked |
| Floxtop 1.25.0 demo | No | 33 of 33 | 7 | 0 | 0 | Edit > Undo: all 33 back, SHA-256 checked |
| Sortio 9.1.1, Free trial | Signed in (account already on this Mac) | 30 of 33, plus 3 copies to `_Duplicates` | 9 | 0 | 3, copies moved to `_Duplicates` | "Undo": all 33 back, SHA-256 checked |
| RenameClick 4.2.4, Sort on (Everyday preset) | No account; AI needs your own API key or a 3.67 GB local model | 26 of 33 | 8 | 26 | 0 | Toolbar Undo: all 33 back, SHA-256 checked |

`results.csv` lists, for every run and every file, what the file is, the folder it ended up in, and its name afterwards.

## What happened in each app

- **Zush** (direct download, native Apple Silicon, no account, Pro license). Sort into folders on Auto, with duplicate detection set to mark copies in the name. Names were on screen in under 8 seconds and the folder plan in about 21 seconds, grouped by target folder before anything moved. Zush renamed all 33 files and moved them into Financial Documents (11), Personal Documents (7), Work Documents (2), Notes and Lists (2) and Photos (11). Bills, the payslip, the warranty, the estimate, the insurance notice and both spreadsheets went to Financial Documents; the lease, CV, tickets, parking citation, delivery card and order confirmation went to Personal Documents. All 3 exact copies were found by content and marked "DUPLICATE" next to the original. Undo All brought every file back with its original name; the 5 created folders stay behind empty.
- **Files Magic AI** (native Apple Silicon, Free plan with one manual AI Organize run a month). The Power User template was preselected. It proposed a folder tree in 15 to 25 seconds and then a per-file list where each destination can be changed. All 33 files went into `Magic Library` under Media, Finance, Work, Learning and Archive, with 11 folders at the bottom level. All photos, including the receipt photo and the delivery card, went to Media/Photos; the lease, budget, expense report, recipe and packing list to Learning/Notes; the train ticket and the renovation estimate to Finance/Receipts; the electricity bill, warranty and payslip to Archive/Scans. Copies stayed next to the originals. After the run the app switched Auto-organize on for the folder. "Undo this organize" restored all 33 files in one click and paused Auto-organize; two empty helper folders (Manual Library, Recents) remained.
- **Floxtop** (demo, native Apple Silicon, 100 files a month, Apple Intelligence off for this run). It sorts into 7 ready-made workflows (Documents, Education & Learning, Finance & Invoices, Shopping & Purchases, Technology & Manuals, Travel & Vacation, Work & Projects) whose parent folder is `~/Documents` by default; we pointed it at the test folder before moving anything. Classification of 33 files took under a minute, with a card per file showing the category and destination. All 33 moved, none renamed. The invoice and the electricity bill, each with its copy, and the parking citation went to Finance & Invoices; the lease, the car insurance notice and the packing list to Travel & Vacation; both spreadsheets, the recipe, the status report and the 3 RAW files to Technology & Manuals; the payslip and the warranty to Shopping & Purchases. Edit > Undo restored all 33 in one step; the Activity list has no undo button, and the 7 folders stay behind empty.
- **Sortio** (universal build, Free plan with a hosted AI trial; the app opened signed in to an existing account). With the content language on "System default" the first plan named folders in Russian; it was not applied, the content language was set to English and the same prompt sent again. The plan came back in under a minute and sorted by file format: Images (Camera JPG, Camera HEIC, Screenshots), PDF (all 9 PDFs, scans included), Documents (Word, Spreadsheets), RAW and Text. "Set aside duplicate files" was on by default in this build, and all 3 exact copies went to `_Duplicates`. No file was renamed ("Give files clearer names" is a separate switch, off by default). The English plan used 4% of the trial.
- **RenameClick** (Electron, native Apple Silicon, Sort turned on with the default Everyday preset, tester's OpenAI key). Analysis took 81 seconds. It skipped the 3 RAW files and put 4 files (the delivery card photo, the recipe, the packing list and the renovation estimate) under "Needs your choice"; the default button, "Organize 26 files", leaves those in place. The other 26 were renamed and moved into 8 folders: Contracts & Legal, Invoices & Receipts, Photos, Screenshots, Spreadsheets & Data, Tax & Government, Travel & Tickets, Work & Career. Two copies got the original's new name with a `_1` suffix; the copy of the dog photo got a different description. The toolbar Undo restored the whole folder in one click.

## Also looked at

- **Sparkle** 1.7.2 (Every). It scanned the folder ("We found 33 files to organize", about 40 seconds) and then showed its plans; the sort plan comes after a plan or a free trial is chosen. We did not start a trial, so the folder stayed as it was.
- **FilesDesk** 1.0.37. Its Organize Flow moves files by filename keywords after an AI rename in a watched folder (for example "Filename contains invoice"), with a destination folder set for each rule. It is a rule-based mover, so it is described here and not run as an AI sorter.

## Test set

- The same 33 files as the Windows sorter test: the 30 files of the [renamer test](../windows-ai-renamers-2026-11-25/README.md) (20 fictional documents including 4 scanned PDFs without a text layer, 3 RAW, 4 JPG, 3 HEIC) plus 3 exact copies: `invoice (1).pdf`, `IMG_7240 - Copy.JPG`, `scan0001 (2).pdf`.
- `manifest.json` lists every file with its SHA-256 and what it is. The documents and JPG/HEIC photos are in `../windows-ai-renamers-2026-11-25/inputs/`.

## How it was measured

- A fresh copy of the folder for every run, in a dedicated test folder. File lists were captured with SHA-256 before the sort, after it and after undo, so moves, renames and restores were checked by content.
- Copies have the same content as their originals, so in `results.csv` the copy and the original of a pair can appear in either row.
- Every app was set to English output. Where an app followed the Russian macOS language, that result was discarded before anything moved.
- Times come from on-screen timers where the app has one, otherwise from screenshots and folder polling. Use them to compare apps inside this setup.
- Competitors ran on free tiers or demos. RenameClick has no hosted AI of its own, so it used the tester's OpenAI key. Zush ran on Pro; its free tier has the same features and 50 free renames.
