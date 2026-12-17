# Photo organizers on Windows: six apps, one 30-photo set

Run on 30 November 2026 on Windows 11 Pro 25H2 (ARM64) in a Parallels virtual machine on an Apple Silicon Mac, with 6 GB of RAM for the VM. Zush ran this test for its own website, so it is not an independent review. Every app got a fresh copy of the same 30 photos and its default settings. The write-up is part of [Best Photo Organizer for Windows 11](https://zushapp.com/blog/best-photo-organizer-windows-11#hands-on-test-six-apps-the-same-30-photos), and the method follows the [Zush methodology](https://zushapp.com/methodology).

## Results

| App (version) | Build on the test PC | Account before first result | RAW thumbnails (of 10) | HEIC thumbnails (of 10) | Search: subjects found (of 10) | Exact copies found (of 3) | Sorts files into folders | Photo files after the test |
|---|---|---|---|---|---|---|---|---|
| XnView MP 1.12.3 | x64, emulated | No | 10 | 10 | 0, file-name filter only | 3 | No | Unchanged |
| digiKam 9.1.0 | x64, emulated | No | 10 | 10 | 0 | 3 | No | Unchanged; 4 database files (2.2 MB) added to the folder |
| FastStone Image Viewer 8.5 | x86, emulated | No | 10 | 10 | 0, file-name filter only | No duplicate finder | No | Unchanged |
| IrfanView 4.76 | x64, emulated | No | 10 | 10 | 0, file name and metadata search | No duplicate finder | No | Unchanged |
| Mylio Photos 24.8 | ARM64 | Yes, email | 9 | 10 | 2 | 3 (removal needs Mylio Photos+) | No | Unchanged; hidden lock file added |
| Zush 3.19.9 | ARM64 | No | 10 | 10 | 5, in the new file names | 3, marked in the name | Yes, by content | Renamed; contents unchanged; Undo All restored 30/30 in 0.9 s |

All 10 JPG files showed thumbnails in every app.

## What happened in each app

- **XnView MP** (winget, per-user install; the machine-wide installer needs an administrator prompt). It browses the folder in place with no import. All 30 thumbnails appeared within about 5 seconds of opening the folder. The Quick filter matches file names, so "dog" returned nothing. Tools > Find similar files with "Same file data" listed all 3 copy pairs in under 6 seconds and left deleting to the user.
- **digiKam** (setup wizard of 7 steps). By default the wizard keeps the photo database inside the photo folder and writes no metadata into the photos. After the wizard it asks to download 11 model files (1.2 GiB) for faces, auto-tags and aesthetics; we accepted, then deleted them after the test. Auto-tags Assignment took about 105 seconds and gave 13 of 30 photos one English label each (for example "tiger cat", "alp", "spoonbill"). None of the 10 search words found its photo. Similarity > Duplicates, after building fingerprints, found all 3 copies with the default 90 to 100% similarity range.
- **FastStone Image Viewer** (32-bit x86). Opens the folder in place; all thumbnails appeared about 16 seconds after launching the app with the folder. The search box filters file names. The Tools menu has batch convert and rename and a manual side-by-side compare, but no duplicate finder.
- **IrfanView** (64-bit with the plugin pack). The Thumbnails window showed all 30 thumbnails about 12 seconds after launch. Options > Search files can look in IPTC, EXIF and comment text; "dog" found nothing.
- **Mylio Photos** (Microsoft Store, native ARM64). An email sign-in is required before the first photo. The import offers Copy, Move or Link Folder; we linked the folder, which leaves files in place. It showed one Canon EOS R6 Mark III CR3 (`IMG_4842.CR3`) as an unsupported or corrupt file; the other apps displayed it. Dynamic Search found the boat and the bird. Photo DeDupe listed all 3 copy pairs, and a dialog said removing them needs a Mylio Photos+ subscription.
- **Zush** (Microsoft Store, native ARM64, no account, Pro licence; the free tier's 50 renames cover this set). It is not a library: it renames the files and can sort them into folders. All 30 photos got descriptive names, with every name shown before anything changed. Undo All restored all 30 original names in 0.9 seconds, checked by SHA-256. With Detect duplicate files on and "Mark in name", all 3 copies got the original's new name plus "DUPLICATE". Sort into folders on Auto put 31 of the 33 files into one Photos folder. With six lines of Folder rules (Animals, People, Food & Drink, Nature, City & Transport, Other) it placed all 30 photos in those folders and showed the groups before moving anything (`zush-names.csv`). The AI is not deterministic, so the second run produced different names from the first.

## Test set

- 30 photos, all CC0: 10 RAW files in eight formats (CR3 x2, CR2, NEF x2, RAF, ARW, ORF, RW2, DNG) from [raw.pixls.us](https://raw.pixls.us/), 10 JPG from Wikimedia Commons and Flickr via Openverse, and 10 HEIC converted from CC0 JPG photos.
- `inputs/` holds the 20 JPG and HEIC files exactly as tested. The RAW files are linked in `manifest.json`.
- `manifest.json` lists every file with its SHA-256, licence, author, source page and the search subject it stands for.

## How it was measured

- A fresh copy of the set for every app. File lists were captured with SHA-256 before and after each run, so changes on disk were checked by content.
- Thumbnails were checked by scrolling the full grid in each app.
- Search: 10 words (dog, beach, bridge, cake, bicycle, sunset, coffee, boat, snow, bird), each tied to one photo. A word counts as found when its photo appears in the results. In XnView MP, FastStone and IrfanView only "dog" was typed in the app; the other nine words appear in no file name or metadata in the set, so those filters cannot find them. For Zush, which has no search box, the count is the new file names that contain the word (`searches.csv`).
- Duplicates: 3 exact copies added to the set (`IMG_7240 - Copy.JPG`, `IMG_4399 (1).HEIC`, `DSC_5410 - Copy.NEF`), then removed after each app.
- Times were read from screenshots taken about once a second. x64 apps ran under emulation on ARM, so use them to compare apps in this setup only.

## Files

- `results.csv`: one row per app with every measured value.
- `searches.csv`: every app and search word, the target photo and whether it was found.
- `zush-names.csv`: original names, Zush names from the default run, and folder paths from the Folder rules run.
- `manifest.json` and `inputs/`: the test set.
