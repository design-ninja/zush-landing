# AI file sorters on Windows: four apps, one 33-file folder

Run on 25 November 2026 (Zush, RenameClick) and 30 November 2026 (AI File Sorter, Sortio) on Windows 11 Pro (ARM64) in a Parallels virtual machine on an Apple Silicon Mac, with 6 GB of RAM for the VM. Zush ran this test for its own website, so it is not an independent review. Every app got a fresh copy of the same unsorted folder and its default settings, unless a row says otherwise.

## Results

| Run | Sign-up before the first sort | Files moved into folders | Folders created | Renamed in the same pass | Exact copies flagged (of 3) | Undo of the whole sort |
|---|---|---|---|---|---|---|
| Zush 3.19.2, Auto | No | 33 of 33 | 7 | 33 | 3, marked in the name | Undo All: all 33 names back in the original folder |
| Zush 3.19.2, Folder rules (8 named folders) | No | 33 of 33 | 8 | 33 | 3, marked in the name | Undo All |
| RenameClick 4.1.4 | No account; AI needs your own API key or a 4 GB local model | 21 of 33; 2 copies left the folder | 7 | 21 | Badge on the originals | Toolbar Undo; 3 copies kept their new names |
| AI File Sorter 2.0.0 | No account; AI needs your own API key or a local model | 32 of 33 | 13 top-level, 22 in all | 0 | 0 | "Undo this change": all 33 files back, SHA-256 checked |
| Sortio 9.1.1, first-run setup (Free) | No for this sort; sign-in required right after it | 17 of 33 | 4 | 0 | 0 | "Undo": all 33 files back, SHA-256 checked |
| Sortio 9.1.1, signed in, content analysis on (Free) | Yes | 33 of 33 | 14 (3 top-level) | 0 | 0 | "Undo": all 33 files back, SHA-256 checked |
| Sortio 9.1.1, signed in, content analysis on, "Give files clearer names" and "Set aside duplicate files" switched on (Free) | Yes | 30 of 33 (3 copies to _Duplicates) | 9 | 4 | 3, copies moved to _Duplicates | "Undo": all 33 files back, SHA-256 checked |

`results.csv` lists, for every run and every file, what the file is, the folder it ended up in, and its name afterwards.

## What happened in each app

- **Zush** (Microsoft Store, native ARM64, no account, Pro license). Sort into folders on Auto, with duplicate detection on. Zush renamed all 33 files and moved them into Documents, Invoices, Photos, Receipts, Recipes, Spreadsheets and Tickets. You see the folders and names before anything moves. Auto placed the lease, CV, warranty, insurance notice and four more documents in a general Documents folder and the payslip in Invoices. With Folder rules, a 630-character paragraph naming eight household folders (Bills & Invoices, Receipts & Orders, Work & Pay, Home & Insurance, Travel, Letters & Notices, Personal, Photos), 32 of 33 files landed in the folder the rules asked for; the trip expense report went to Work & Pay instead of Travel. All 3 exact copies were found by content and marked "DUPLICATE" next to the original.
- **RenameClick** (x64, Sort on, preset Everyday, user's OpenAI key). It skipped the 3 RAW files and moved 21 files into 7 folders: Contracts & Legal, Invoices & Receipts, Photos, Screenshots, Spreadsheets & Data, Travel & Tickets, Work & Career. Seven documents stayed in place. The payslip and the parking citation went to Invoices & Receipts. The DUPLICATE badge landed on originals, and 2 files left the folder (one was found in the Recycle Bin).
- **AI File Sorter** (Microsoft Store, x64, ChatGPT provider with the user's OpenAI key, model gpt-4o-mini, mode "Create category folders"). Analysis took 26 seconds. The default mode, "Use existing folder structure", proposed nothing for a folder without subfolders: every file came back as an invalid category. In "Create category folders" mode it moved 32 files. Invoices, the CV, meeting notes, the status report and the budget got matching folders. The lease, train ticket, payslip, packing list and both electricity-bill scans went to three folders named "Unrestricted", "Unrestricted Category" and "Unrestricted Documents". The renovation estimate went to "Quotes/Inspirational Quotes". Image analysis needs a downloaded local vision model or a vision-enabled custom API connection, so with defaults the RAW and HEIC photos went to "Uncategorized/General". Rename suggestions are offered per row and are off by default.
- **Sortio** (x64 installer from getsortio.com, Free plan, hosted AI trial). The first-run setup sorted the folder without an account. Content analysis is off by default, so that plan was built from file names and metadata. The setup preview considered 17 files and skipped 12 media files ("Images and videos are indexed with Pro"). Its four folders were Financial, Resumes, Scans and Documents; the five scans went to Scans whatever they contained. Opening the app afterwards required sign-in (email or Google). Signed in, with Settings > General > "Analyze file contents" turned on, the prompt "Sort the files in this folder into folders by what they are" produced a plan for all 33 files in under 46 seconds and used 8% of the one-time trial allowance. Documents went into subfolders mostly named by format (PDFs, Word, Rich Text, Spreadsheets, Screenshots, Scans), photos into Photos, RAW and HEIC into Misc. "Give files clearer names" and "Set aside duplicate files" are separate switches, off by default. In a third run with both switched on, the plan was rebuilt after each switch and the folder layout changed each time. Sortio found all 3 exact copies and moved the copies to `_Duplicates`. It renamed 4 files: `New Text Document.txt` became `Camping_Packing_List.txt`, and the other three changes were spacing or capitals (`Document (3).docx` to `Document_3.docx`). Scans, photos, invoices and screenshots kept their names. Three files stayed in place (the scanned parking citation, the train ticket and the meeting notes), and the lease, recipe, status report, an invoice and the renovation estimate shared a "Letters and Reports" folder. This run used 16% of the trial allowance.

## Test set

- The same 30 files as the [Windows AI renamer test](../windows-ai-renamers-2026-11-25/README.md) (20 fictional documents including 4 scanned PDFs without a text layer, 3 RAW, 4 JPG, 3 HEIC), plus 3 exact copies: `invoice (1).pdf`, `IMG_7240 - Copy.JPG`, `scan0001 (2).pdf`.
- `manifest.json` lists every file with its SHA-256 and what it is. The documents and JPG/HEIC photos are in `../windows-ai-renamers-2026-11-25/inputs/`.

## How it was measured

- A fresh copy of the folder for every run. File lists were captured with SHA-256 before the sort, after it and after undo, so moves, renames and restores were checked by content.
- Times come from app logs where available, otherwise from screenshots. Use them to compare apps inside this setup; x64 apps ran under emulation on ARM.
- Competitors ran on free tiers. RenameClick and AI File Sorter have no hosted AI of their own, so they used the tester's OpenAI key. Zush ran on Pro; its free tier has the same features and 50 free renames.
