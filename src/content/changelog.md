# Changelog

## [3.36.1] - 2026-12-26
### Improved
- Music with missing tags is now recognized by its sound, so the Artist, Track Title and Genre blocks get filled in. Your own tags always come first. If the song can't be recognized, the file keeps the name its other details give it.
### Fixed
- Dates without a day stay readable in names. For example, 03/2025 becomes 03-2025 instead of 032025.
- E-books with very long chapters are read correctly instead of failing.
- After you close a payment window during checkout, the checkout page always continues.

## [3.36.0] - 2026-12-26
### New
- Ollama setup now suggests models that suit your Mac. On Apple silicon with 16 GB of memory or more, one model names files and another sorts them into folders. Each model has its own download, and you can pick them separately.
- Work through folders with more than 1,000 files. When a batch is done, PRO users can click Add Next to load the following files.
- Problems that used to go unnoticed, such as settings that weren't saved or a shortcut that macOS refused, now show in a small card at the bottom of the window.
### Improved
- Numbers you gave your files stay in the new names, for example 375a, #5 or the B. in front of a title. This also works with offline AI.
- Zush names music after a recognized song only when the match is confirmed. The song also fills the Artist, Track Title and Genre blocks when the file has no tags.
- Offline AI gives documents more precise names on Macs with less memory.
- Adding a folder again skips the files Zush already renamed.
- Monitor now explains that folder sorting skips files in subfolders.
- If Claude's settings file is missing, the MCP tab tells you how to create it.
### Fixed
- Files on some mounted cloud drives, such as those connected with ExpanDrive, can be renamed again after analysis.
- Closing the folder access window during folder sorting no longer marks the whole batch as failed.
- If a template's output folder is unavailable, your files keep their suggested names and can be renamed once the folder is back.

## [3.35.1] - 2026-12-24
### Improved
- Large PDFs, big CSV files and long AI Rename lists take far less time and memory.
- PDF pages are read at full resolution, so scans and small print get more precise names.
- Checking watched folders on a slow server no longer holds up the app.
- When a file is declined by the AI provider's content policy, Zush says so instead of retrying it.
- If Zush can't open its data at launch, it now explains why and offers to try again.
### Fixed
- Words in Word and PowerPoint files are no longer split, values in large Excel workbooks are read correctly, and encoded email subjects and senders are decoded.
- Damaged MKV files and unusual XLS workbooks no longer stop the analysis.
- Monitoring no longer misses files when many arrive at once, and leaves a folder's files alone once you stop watching it.
- A sorted file no longer gets a number in its name because of a file in the folder it came from.
- If your own API key is missing or can't be saved, Zush keeps your choice of AI instead of switching to Zush Cloud AI.
- A name you already have stays in place when regenerating it fails.
- A quick rename and Rename All no longer work on the same file.
- Rename rules about length, style or date position no longer add words from the old file name.
- Names in Hindi, Persian, Bengali and other scripts with joined letters keep all their letters.
- PRO status is more reliable after a purchase and after a renewal.

## [3.35.0] - 2026-12-21
### New
- Zush can now connect to an LM Studio server that requires an API token. The API token field appears in the LM Studio settings when the server asks for one. The token is stored in your Mac's Keychain.
### Improved
- Similar photos get names that tell them apart, and stray text in the background no longer ends up in photo names.
- Book names use the clean title instead of copying site names, list numbers or years from the file's metadata.
### Fixed
- EPUB and FB2 books without a known author no longer get "Unknown" in their names.

## [3.34.0] - 2026-12-20
### New
- Both date format lists now offer every layout: the template's Date format list adds DD.MM.YYYY, and a date block's own menu adds DD-MM-YYYY and MM-DD-YYYY. A date block's Default option shows the layout it writes.
### Improved
- Rename rules now decide the format of dates, whether a book title includes the author, and how recognized music is titled.
- Document numbers and legal abbreviations keep their form in title, sentence, lower and upper case, for example INV-2026-0417 or S.L.U.
- Folder sorting keeps the spelling your files use for Japanese and Chinese names, so books by one author no longer end up in a misspelled second folder.
### Fixed
- When a song match from ShazamKit doesn't fit a meaningful file name, such as your own recording, Zush keeps the name's meaning instead of using the unrelated match.

## [3.33.0] - 2026-12-19
### New
- Connect Zush to your AI assistant with MCP. Claude Desktop, Claude Code, ChatGPT (Codex), Gemini CLI and Antigravity can preview new names and folder sorting, apply them, find exact duplicates, create and edit templates, and undo changes. Everything runs on your Mac. See the [MCP setup guide](/docs/mcp).
- New YYYYMMDD date format.
### Improved
- Undoing a folder sort now also removes the folders it created once they are empty.
- Dates in names always use the Gregorian calendar, also on Macs set to the Japanese, Buddhist or Islamic calendar.
- The long date and 12-hour time blocks follow your region's format, for example 2026年12月18日, and month names use their standalone form.
- Zush reads Japanese dates in documents, including era dates such as 令和8年12月18日.
- Czech titles are spelled more accurately.
### Fixed
- Created, modified and capture dates in names follow your template's date format. With MM-DD-YYYY, dates early in the month no longer swap the day and month.
- The Monitor file types field keeps your selection when you type a type Zush doesn't support, and shows which types it skipped. If no type is allowed, the warning offers Include All File Types.

## [3.32.5] - 2026-12-17
### Improved
- The app icon has a refreshed look.
- Zush now reads text from older PowerPoint (.ppt) presentations directly, so files just downloaded from iCloud get a name too.
- More emails can be read, including messages whose text is only in a forwarded or attached part.
### Fixed
- The Document Date block now takes the date printed in the document instead of the file's creation date. It needs AI analysis for this and stays empty when a document has no date.
- Emails, text and CSV files saved in older encodings are read correctly instead of as garbled characters.
- Excel workbooks with empty text cells no longer give AI the wrong cell values.
- The sound of videos with subtitles is analyzed again.
- If the connection was down when Zush started, the first files you analyze no longer fail once it is back.

## [3.32.4] - 2026-12-15
### Improved
- LM Studio and Ollama now get up to 5 minutes per reply, so larger local models no longer time out.
### Fixed
- Zush now reads frames from more MKV videos in HEVC (H.265).
- If Zush can't confirm access for this Mac, the batch stops right away instead of failing file by file, and you can retry the files afterwards.

## [3.32.3] - 2026-12-13
### Fixed
- If a file is replaced or edited after Zush analyzed it, including Pages, Numbers and Keynote documents, Zush analyzes it again instead of giving it a name meant for the old content.
- Tags and comments that arrive while a batch is being renamed are now written to the renamed files.
- The batch list stays in step when you undo a rename in Activity or remove its record there.
- Rename credits are set aside from the moment a batch is checked until the rename finishes, so two renames at once can't use the same credits.
- The AI method you choose stays selected when saving an API key takes a while.
- An App Store subscription keeps PRO while Apple retries a failed payment.
- A checkout in the browser that failed and timed out now shows as expired instead of waiting.

## [3.32.2] - 2026-12-10
### Improved
- Japanese, Chinese and Korean titles now stay whole in Title Case, and Latin words in them keep their capitals.
- If you quit Zush while files are being renamed, it now explains the short wait and offers Stop and Quit.
- When the AI declines part of a folder sorting plan, the rest of the files are still sorted.
### Fixed
- Each renamed file is recorded in Activity right after it moves, so quitting in the middle of a batch no longer loses its history.
- Activity keeps the records of files on a disconnected drive, so you can undo them once the drive is back.
- A naming pattern with the title followed by the date is no longer reset when Zush starts.
- A PRO subscription no longer switches to the free plan for a moment while it renews.
- Files sent for cloud analysis right after Zush starts no longer fail while the license check is still running.
- If an App Store purchase is already used on the maximum number of Macs, Zush now shows why cloud analysis is limited.

## [3.32.1] - 2026-12-09
### Improved
- Speech from audio and video files is uploaded in a smaller format, so cloud analysis is faster on slow connections.
- Zush now reads web pages, XML and plain text saved with a .doc, .xls or .ppt extension.
- The link for an earlier purchase is now called "Restore purchase", and the PRO window no longer shows it when it opens at the free credit limit.
### Fixed
- If the connection drops during analysis, files that already got results keep them, and the rest show "The network connection was lost" and can be retried.
- When too many new installations from your network were registered in the last 24 hours, Zush shows one clear message instead of failing every file.
- Folder sorting with your own Claude API key no longer fails on larger batches.

## [3.32.0] - 2026-12-06
### Improved
- Auto folder sorting now splits the largest folder into subfolders, such as by vendor, even when some files went to other folders or a vendor appears only once.
- Vendor names that differ only in legal form or letter case, such as Ltd and Limited, now go into the same folder.
### Fixed
- On the free plan, a file that can't be read no longer uses up a free credit: the next file gets it.
- An empty CSV or TSV file now shows "No content to analyze" instead of a read error.

## [3.31.0] - 2026-12-04
### New
- Zush now reads HTML pages and AAC and AIFF audio files.
- Auto folder sorting can also split a batch into subfolders by person, project or event.
- If a PRO purchase in the browser is left unfinished, Zush offers to continue it when you come back.
### Improved
- On the free plan, Zush analyzes as many files as your free credits cover without asking first, and the rest wait for PRO.
- Dropping only archives, such as ZIP files, now explains that the files need to be extracted first.
- The PRO window notes that VAT may apply depending on your country and that payment is handled securely by Paddle.
### Fixed
- Folder sorting shows a clear message instead of a file error when a destination folder is deleted while the plan is being prepared.

## [3.30.0] - 2026-12-03
### New
- When Auto folder sorting would put every file into one folder, it now splits them into clearer subfolders, such as by vendor, app, trip, year or month.
- The PRO window shows how many files in your batch are waiting for PRO, and their analysis resumes automatically after you upgrade.
### Improved
- When missing blocks are skipped, a marked copy keeps its original's name, and a copy mark at the start of a pattern gets a separator.
### Fixed
- Activity no longer shows rows of the previous filter when a filter fails to load, and keeps your search after you clear the history.
- Fixed a crash after allowing speech recognition in AI Setup on macOS 15.

## [3.29.0] - 2026-12-01
### New
- Templates can write your own text, such as "Unknown", in place of a naming block that has no value.
- Filter Activity by AI Rename, Monitor, Sort or Duplicates, search it by file name, and scroll through up to 5,000 recent files.
### Improved
- Custom AI Block instructions can be up to 1,000 characters, and values listed in an instruction are written exactly as listed.
- The naming preview shows sample text for every block in the pattern.
- List thumbnails stay sharp for wide and portrait images.
- Cloud AI analysis recovers faster after a dropped network connection.
- Document titles keep full legal company names.
### Fixed
- Local Ollama analysis works when the server unloads the model right after loading it.

## [3.28.0] - 2026-11-29
### New
- Report an unhelpful or inappropriate AI-generated name directly from the file row menu.
- See when the AI suggests a file's current name, and retry those files together with one click.
- Added the latest Gemini, OpenAI, and Claude models for Bring Your Own Key.
### Improved
- Cloud AI analysis is faster.
- File rows now show "Regenerating" while Zush generates a new name for an already named file.
- Video previews keep the video's aspect ratio for more accurate AI names.
- Local Ollama models automatically request a larger context window when long rename rules do not fit.
- Delivery notes and forms more reliably keep the counterparty or employer name in the title.
- Row menus now show clearer action icons.
### Fixed
- Files whose AI reply has no usable title are no longer renamed to "Untitled" in AI Rename or folder monitoring.
- Folder monitoring now notifies you when files are skipped because the AI could not name them.
- Older saved OpenAI BYOK models automatically switch to their current replacements instead of falling back to another model.

## [3.27.0] - 2026-11-26
### New
- Right-click a folder in Finder and choose Rename with Zush to rename the files inside it. Files in subfolders stay as they are.
- See and edit each file's Finder tags in the file list before you rename.
### Improved
- Cloud AI analysis is faster, and a slow reply switches to a backup service sooner.
- Large batches of videos use less memory.
- Rename & sort keeps the list grouped by folder while files are renamed.
- Activation errors are clearer, and Zush asks you to check your internet connection only when the connection is the problem.
- More of the app is translated, including privacy prompts, icon tooltips and color names.
### Fixed
- Undo All no longer lists files it has already put back.
- Names with extensions such as .tar.gz keep the full extension when the name is already taken.
- Tags and descriptions now reach files that were renamed while Zush was still reading them, and tags you edited stay.
- Folder monitoring tries interrupted sorting again instead of reporting it as failed.
- Fixed a crash when reading location data from some videos.

## [3.26.0] - 2026-11-24
### New
- Zush can add a file's AI description to its Spotlight comment, so Spotlight finds files by what's in them. Turn on Make files searchable in Spotlight. Undo puts back the comment the file had before.
- In the version downloaded from zushapp.com, the description also shows as the file's comment in Finder's Get Info window once you allow Zush to control Finder.
- Rename rules and folder rules can now be up to 5,000 characters.
### Improved
- AI names keep useful details from the original file name, such as a part, chapter or episode number, a version, a status like final or signed, and the account a file was saved from.
- If you close the template editor with unsaved changes, Zush asks whether to save them.
- If a template or the Smart Rename settings can't be saved, Zush says so and keeps your changes.
- The rename rules field explains that its rules apply to every file the template renames.
### Fixed
- Office documents saved in the newer format but named .xls or .ppt are now read correctly.
- Folder monitoring no longer touches files inside packages such as .xcarchive.
- When a folder that sorting planned to create already exists, the files wait for a new plan instead of failing.

## [3.25.0] - 2026-11-22
### New
- The new Financial Statements template names bank, card, mortgage, loan and investment statements by date, bank, account holder and account number.
### Improved
- Sketch files are now named by what their design shows.
- Movie and TV recognition keeps working when the online catalog is busy.
- Client Meeting Notes, Store Orders & Shipping and Travel Bookings are no longer added as new templates. If you already have them, they stay.
### Fixed
- Zush no longer freezes for a moment while it waits for files that are still downloading from iCloud.
- Statistics show the right days when your Mac uses a non-Gregorian calendar, such as Buddhist or Japanese.

## [3.24.0] - 2026-11-19
### New
- Rename files right from Finder: right-click them, choose Rename with Zush, then Smart or one of your templates. Turn it on in Settings under Quick Rename. It replaces the Rename with Zush item in the Services menu.
- Folder sorting has a new Existing folders only option: files go only into folders that are already there, and files that fit none stay where they are.
### Improved
- Renaming and sorting start sooner for files in folders that hold many items.
- Folder sorting with a small local AI model finishes its plan more reliably.
- The progress percentage no longer moves back when a step needs more work than expected.
### Fixed
- When an AI service can't come up with a name for a file, a backup service names it instead of showing an error.

## [3.23.4] - 2026-11-18
### Improved
- The file list stays fast with batches of up to 1,000 files, and photo previews appear sooner.
- While files are renamed or sorted, the bar at the bottom shows the progress.
- Folder sorting with your own folder rule uses the names you typed by hand.
- Cloud AI tries again once when uploading a large file to the server takes too long.
### Fixed
- The file list no longer goes blank after jumping to the end of a large batch sorted into many folders.
- Hidden "._" files that macOS leaves on external drives, network shares and zip archives are no longer added to AI Rename or Quick Rename.
- When Cloud AI can't reach the server, for example because a VPN or firewall blocks it, the file says so instead of showing a technical error.
- Switching folder sorting from Auto to your own rule asks again for file descriptions that failed before.
- Parts of the original name that your rename rule keeps, such as a date, are kept even when a backup AI service names the file.
- Activity shows the right AI service for every file in a large batch.

## [3.23.3] - 2026-11-17
### Improved
- Folder sorting with Auto starts faster: files that already have AI names are grouped by those names without being read again.
- Sorting with your own folder rule reads each file once instead of twice.
- Sorting starts when you close the sorting settings, so picking a rule no longer starts grouping with the one you didn't want.
- While sorting reads your files, the status shows Reading files, then Grouping files while it plans the folders.
- TV episodes get a season and episode number only when the file name, metadata, subtitles, speech or on-screen text gives it, and an episode without one is named by what happens in it.
### Fixed
- Videos from DVD rips (MPEG-2 in MKV), AVI files, more MKV formats and 4:2:2 Motion JPEG are now named by what they show.
- A song playing in a long video, such as a film soundtrack, no longer becomes the video's name.

## [3.23.2] - 2026-11-16
### Improved
- Free users can add a full batch of files to AI Rename. Files covered by your free credits are analyzed right away, and the rest wait for PRO.
- Cloud AI names are more specific: invoices include the vendor and period, books the author, and screenshots the app and what it shows. Photos get a place name only when the file states it.
- Names no longer repeat a person, company, number or date that one of your naming blocks already adds.
- Start LM Studio now starts LM Studio's server for you, so you don't have to turn it on in the app.
- Ollama and LM Studio give documents more descriptive names, and Ollama keeps video frames in its analysis.
### Fixed
- Zush no longer quits at launch when a saved template is damaged.
- When Ollama can't load a model, the batch stops with a clear message instead of failing every file.
- LM Studio explains why a model failed to load.
- Pausing or clearing Monitor while it waits for an offline destination folder no longer renames the waiting files afterwards.

## [3.23.1] - 2026-11-14
### Improved
- Monitor waits for a destination folder that is offline, such as a disconnected drive, and renames the files when it is back. Files changed while waiting are analyzed again.
- Monitor skips files it can't read instead of stopping, and keeps retrying files on a share that drops for a moment.
- Built-in templates name files more predictably, and rename rules that ask not to include a date or other part of the original name are followed.
- Large batches are sent in smaller parts, so they no longer fail for being too big.
- Text recognition in scanned documents waits longer on slower Macs before switching to a faster method.
- Zush starts faster.
### Fixed
- A file that was moved or deleted before renaming is kept in the list with its result instead of failing the whole batch.
- A Mac where Zush was reinstalled is recognized again instead of showing that it can't be verified.
- iCloud Drive, Dropbox and Google Drive folders can be watched in the App Store version.
- iCloud files that start downloading slowly are no longer reported as stuck.
- Checkout no longer stops with an error when it takes longer to open.
- More EPUB books can be read.
- Local AI models in Ollama no longer get stuck repeating the same tags, and model loading errors are explained.
- The welcome window no longer shows a gray strip at the bottom.

## [3.23.0] - 2026-11-12
### New
- Find duplicate files in AI Rename: turn on Detect duplicate files in a template's settings, then keep the copies as they are, mark them in the name or move them to the Trash. Copies don't use credits.
- The new Remove Duplicates template moves exact copies to the Trash and leaves file names unchanged.
- Copies moved to the Trash are listed in Activity, and Undo puts them back.
- Buying PRO opens checkout in your browser, where you can pay with Apple Pay or Google Pay.
### Improved
- A redesigned welcome window explains that nothing changes before you click Rename, how undo works, how your files are used and where to find offline AI.
- The Custom AI Blocks group in Naming Blocks can be collapsed, and templates have new icons.
- Quick Rename handles large Finder selections more reliably, and more EPUB books can be read.
### Fixed
- Silent or damaged audio files are named from their details instead of failing.
- Checkout no longer reports an error for a typo you can fix in the payment form.

## [3.22.2] - 2026-11-10
### Improved
- The checkout now shows the full order summary, a field for discount codes and tax details.
- MP4 recording dates follow the camera's time zone, and more videos now get a recording date.
### Fixed
- Your settings and folder setups are kept if Zush can't read them at launch, instead of being reset.
- Settings no longer freeze while checking the Start at Login option.
- Monitor no longer misses a file added right after resuming, and a watched folder that comes back is watched again.
- Files added while names are being regenerated are analyzed right away.
- Rename works again after a failed move into folders.
- Cancelling an Ollama model download no longer selects the unfinished model.

## [3.22.1] - 2026-11-05
### Improved
- Custom AI Blocks are less likely to make up a value when a file has none.
- Ollama and LM Studio keep the finished title and description when a long reply is cut off.
- Folder sorting with Ollama or LM Studio asks the model again about files it left unsorted.
### Fixed
- The template picker no longer grows past the screen with many templates and keeps the selected template in view.
- When Zush AI is briefly unavailable, files are retried instead of asking you to check a provider account.

## [3.22.0] - 2026-10-31
### New
- Upgrade to PRO right from the batch limit message or after your last free credit.
### Improved
- Folder sorting follows nested rules to the full folder depth.
- Folder names from your rules and files are kept exactly as written.
- Faster folder sorting with custom rules and no long waits on slow responses.
- Cleaner file names without random IDs copied from the original name.
- Monitor starts on files already in the folder sooner.
### Fixed
- Monitor waits until images finish saving before renaming them.
- The activation link in the purchase email now also works on your other Macs.
- A payment is no longer interrupted by a temporary availability check error.
- More reliable speech recognition in videos.

## [3.21.0] - 2026-10-29
### Improved
- Faster batch renaming and more reliable folder sorting.
- Clearer Ollama model choices, with text-only models now able to analyze text documents.
### Fixed
- Improved local analysis of empty documents.
- More reliable speech recognition downloads after a connection drops.

## [3.20.1] - 2026-10-26

### New

- Add speech recognition to Ollama and LM Studio to help name audio and video locally.

### Improved

- Better local analysis of PDFs and Office documents, including later sections and embedded images.
- More accurate movie names and faster preparation of long audio files.

### Fixed

- More reliable file downloads from iCloud.
- Fixed PRO activation when switching from the App Store to the direct version.

## [3.20.0] - 2026-10-24

### New

- Monitor folders on external drives, including after reconnecting a drive.
- Name videos using speech, embedded subtitles, and metadata, including supported MKV files.

### Improved

- Long audio files use a short excerpt for analysis.
- More reliable audio naming, with fewer incorrect titles from music or silence.
- Faster, more accurate automatic folder sorting.

## [3.19.0] - 2026-10-22

### New

- Add sequence numbers to filenames, with your own starting number and leading zeros. Numbering continues separately in each folder.

### Improved

- More compact naming block options, with text before and after the value on one row.
- More reliable folder sorting when a local AI model returns incomplete details.

### Fixed

- Fixed slow or unresponsive file previews and renaming on network drives.
- You can now manage a subscription when a renewal payment needs attention.
- Fixed an issue that could duplicate built-in templates on launch.

## [3.18.0] - 2026-10-20

### New

- Added Czech language support.
- Undo All now shows restored files and files that need attention, with an option to restore conflicting files under a new name.

### Improved

- Improved folder sorting for large collections and naming of duplicate files.
- Improved audio analysis reliability.

### Fixed

- Fixed image statistics for SVG files.

## [3.17.1] - 2026-10-18

### Improved

- Improved AI analysis of images and documents.
- More reliable cloud AI and faster analysis.
- Clearer PRO plans, pricing, and benefits.

### Fixed

- Fixed an error when switching plans during checkout.

## [3.17.0] - 2026-10-15

### New

- Sort files into folders while keeping their current names, in AI Rename and Folder Monitoring.

### Improved

- Custom folder rules are saved when you switch to Auto.
- Turn on folder sorting after analysis without losing your prepared filenames.

## [3.16.3] - 2026-10-15

### Fixed

- More reliable PRO activation after payment, with repeat purchases blocked while activation is in progress.
- More reliable sorting into folders.
- The update button now appears when a background update is ready to install.

## [3.16.2] - 2026-10-13

### Improved

- Your own folder rules can now use file details such as size, dates, camera, duration, and page count.
- More accurate sorting for rules about file age, such as files older than a year.
- The Template block starts collapsed on new installations.

## [3.16.1] - 2026-10-13

### Improved

- More reliable video analysis and local AI processing.
- Better folder sorting and completion feedback.
- The Template editor starts expanded on new installations.

### Fixed

- Fixed repeated file extensions in suggested names.
- Improved reading of email files.

## [3.16.0] - 2026-10-10

### New

- Sort files into nested folders with your own rules, such as year and month.
- Sort files after renaming them, without using another rename credit.

### Improved

- More responsive batch renaming and folder monitoring.
- Better grouping of music albums with different track artists.
- Undo now restores the original name and folder after sorting.

## [3.15.0] - 2026-10-07

### New

- New Movies & TV template names films and episodes using titles, years, seasons, and episode numbers.
- Auto sorting can group episodes by show and season, and music from the same album by artist and album.

### Improved

- Better analysis of long documents.
- More reliable file processing and folder access.

## [3.14.3] - 2026-10-05

### Fixed

- Fixed folder sorting failures on large batches.
- Unavailable files can be retried without blocking the rest of the batch.
- Improved responsiveness when sorting files on slower storage.
- Custom sorting rules follow the folder-name format in your examples more closely.
- Updated the Gemini model list.
- The update button now shows progress as soon as you click it.

## [3.14.2] - 2026-10-04

### Fixed
- Grouping files into folders now finishes on large batches, including files Zush renamed before.
- The file list no longer goes blank after files are grouped into folders.
- Folder Monitoring with your own folder rules now handles large batches of documents.

## [3.14.1] - 2026-10-03

### Fixed
- Rename & sort now works for large batches sorted with your own folder rules.
- Grouping files into folders keeps running when you switch to another section.

## [3.14.0] - 2026-10-02

### Improved
- Faster, more reliable text recognition in images and scanned documents.
- Clearer message when the selected destination folder is unavailable.

### Fixed
- Temporary Microsoft Office files are no longer added for renaming.

## [3.13.0] - 2026-09-25

### New
- Sort files into folders with AI, automatically or with your own instructions.
- Choose where renamed files are saved.
- Import and export Templates to share or reuse your settings.

### Improved
- Improved handling of PDF and ebook files.

## [3.12.0] - 2026-09-23

### Improved
- Zush can download updates automatically and install them when you are ready.
- Files stored in the cloud show download progress before renaming.
- PRO activation emails arrive more reliably.

### Fixed
- More reliable renaming when files disappear or become unavailable during processing.
- Filename templates can preserve your chosen `|` separator.
- Notification settings open more reliably.

## [3.11.7] - 2026-09-18

### Fixed
- More reliable renaming when files have the same name.
- Improved processing of small images.
- Clearer instructions for password-protected PDFs.

## [3.11.6] - 2026-09-16

### Improved
- Updated app icon.
- Edit suggested filenames with a double-click or the Rename menu.
- Faster text recognition and smoother processing of large files.
- Improved startup, folder monitoring, and Undo.

### Fixed
- Fixed text recognition for Figma, Illustrator, and SVG files.

## [3.11.5] - 2026-09-15

### Improved
- Updated app icon and improved window layout
- More reliable PRO activation
- Better document analysis when previews are unavailable

## [3.11.4] - 2026-09-13

### Improved
- More reliable analysis of large documents
- Better analysis of Figma files using embedded previews

### Fixed
- Filename suggestions now update correctly when you change templates

## [3.11.3] - 2026-09-11

### Improved
- Better analysis of documents with scans, images, or short text
- Improved responsiveness when preparing files and clearing the file list

## [3.11.2] - 2026-09-09

### Added
- Drag screenshots and images into AI Rename and save them in your screenshots folder

### Improved
- Smoother naming block reordering
- Easier-to-read previews for long filenames

### Fixed
- Offers now refresh while Zush stays open

## [3.11.1] - 2026-09-05

### Improved
- More accurate EPUB titles, authors, and publication dates
- Customize naming blocks and save changes automatically
- See download status while preparing cloud files

### Fixed
- More reliable document analysis and folder monitoring
- Fixed Undo for case-only renames and metadata changes
- Improved purchase and subscription syncing

## [3.11.0] - 2026-09-02

### Added
- Rename EPUB and FB2 ebooks using their title, author, subjects, and cover
- Use OpenRouter with your own API key and choose a compatible AI model

### Improved
- Better handling of cloud files, external drives, and saved folder access
- More reliable long document analysis and batch renaming
- Empty naming fields and duplicate files are handled more safely

## [3.10.5] - 2026-08-30

### Fixed
- Fixed analysis getting stuck on scanned or multi-page documents
- Improved reliability when reading files from cloud storage and external drives
- Kept sidebar icons consistently sized across macOS versions

## [3.10.4] - 2026-08-29

### Added
- Added a Created Time block for file names

### Improved
- Improved custom AI and metadata naming blocks
- Improved Ollama and LM Studio setup, connections, and model startup
- Made naming behavior more consistent across cloud and local AI
- Improved handling of longer files with local AI

### Changed
- Local AI now connects through Ollama or LM Studio instead of using a bundled model

## [3.10.3] - 2026-08-27

### Added
- Monitor an entire cloud drive for newly added supported files

### Improved
- Folder monitoring recovers more reliably after interrupted file system events
- Existing files stay untouched when cloud drive monitoring starts

### Fixed
- Fixed crashes while loading PDF thumbnails

## [3.10.2] - 2026-08-26

### Improved
- Batch analysis now shows each result as soon as it is ready
- Local AI setup, model selection, and cancellation are more reliable
- Menu bar access remains available more consistently

### Fixed
- Cloud AI no longer shows Offline AI errors after switching AI modes

## [3.10.1] - 2026-08-24

### Improved
- Custom AI Blocks extract requested details more accurately and preserve visible formatting
- Local AI and LM Studio handle longer analyses and mode changes more reliably
- File drag and drop works more reliably on the latest macOS versions

### Fixed
- Missing custom details no longer appear as "null" in file names

## [3.10.0] - 2026-08-23
### Added
- Introduce Built-in and LM Studio local AI modes

### Improved
- Progressively display batch analysis results
- Enhance local AI performance and mode selection
- Improve overall AI analysis pipeline efficiency

### Fixed
- Resolve app hangs and various provider errors
- Prevent cloud analysis and fallback in local AI mode
- Improve local AI setup, stability, and mode switching
- Refine local AI mode cards and setup flow

## [3.9.5] - 2026-08-21

### Fixed
- Preserve Bring Your Own Key (BYOK) models across tabs and sessions
- Prevent denied cloud retries for enhanced privacy
- Show ready status for offline AI configurations
- Handle permanent processing failures more robustly
- Accept raw document exports from iWork applications
- Clarify Bring Your Own Key and Ollama AI error messages
- Enforce BYOK state and block cloud analysis when Ollama is active
- Stop AI fallback for moderated content

## [3.9.4] - 2026-08-17

### Added
- Open the active AI mode directly from the usage area

### Improved
- Better PDF and iWork document analysis, including support for your own OpenAI and Claude keys
- Custom AI fields now preserve visible formatting such as currency symbols, separators, and decimal precision

### Fixed
- Emoji are preserved in generated filenames
- Zush stays in the menu bar when it starts at login
- The App Sounds setting now applies consistently

## [3.9.3] - 2026-08-11

### Added
- Rename up to 1,000 files at once with PRO

### Improved
- Rename Rules now apply consistently to every AI-generated name
- Purchase activation and automatic renaming are more reliable
- AI naming recovers better from incomplete provider responses

### Fixed
- Fixed edge cases in checkout, monitoring, and batch renaming

## [3.9.2] - 2026-08-08

### Added
- Create folders directly while choosing files or a watched folder

### Improved
- Get started faster with a shorter first-run setup
- File pickers now stay in front of Zush windows
- Clearer provider selection when switching AI modes

### Fixed
- More reliable rename handling when a file already has its Zush name

## [3.9.1] - 2026-08-05

### Added
- Read and rename legacy Excel files in the older .xls format

### Improved
- Offline AI now sizes each request to fit your model, so long documents and scans no longer fail partway
- AI Setup is now called AI Modes, with a clearer description of each option
- Your remaining free renames now show as a countdown ring
- The whole AI mode row is clickable, and the setup links stay available while you read them

### Fixed
- Ollama problems now explain what actually went wrong instead of showing a generic message
- Title formatting no longer leaves underscores inside names
- Files that failed analysis keep their actions, so you can retry them from the row menu
- Better contrast for the "Best value" badge in dark mode

## [3.9.0] - 2026-08-03

### Added
- Use your own AI provider key or private Ollama models on every plan
- Download the first recommended Ollama model with one click

### Improved
- The free plan now includes 50 renames across Cloud, BYOK, and Offline AI
- Clearer AI setup and provider switching
- More reliable analysis for documents, audio, video, and design files

## [3.8.5] - 2026-08-01

### Improved
- Larger, easier-to-click checkboxes in AI Rename
- Rename ready files while other items in the batch are still being analyzed
- Clearer selection layout and smaller warning icons

### Fixed
- Fixed checkbox clicks for very wide image previews
- A completed rename no longer appears to fail if Activity or usage syncing is temporarily unavailable

## [3.8.4] - 2026-07-30

### Improved
- Custom AI Blocks now keep exactly the format you ask for
- PDF and document analysis is more reliable when an AI service is temporarily unavailable
- Folder monitoring starts more smoothly with saved folders
- Updated support for the latest Gemini models

### Fixed
- Zush now retries automatically when an AI service returns an empty answer

## [3.8.3] - 2026-07-29

### Added
- Pick files to rename straight from the File menu, or with Command-O
- The main window reopens at the size and position you left it

### Improved
- When the AI suggests the name a file already has, the row now says it is trying again
- Clearer messages when a provider turns down your API key
- PRO and Offline AI messages now appear in your language

### Fixed
- Very long AI names no longer stop a file from being renamed
- The file list no longer freezes while it previews files on network or external drives
- Folder monitoring now pauses when your AI provider is unavailable instead of retrying without end
- Renames no longer fail when the AI service answers with nothing
- Purchase problems in the PRO window are now shown instead of failing quietly
- The notification permission status refreshes when you come back to Zush

## [3.8.2] - 2026-07-25

### Improved
- The template picker opens short: Smart Rename plus the templates you used recently, with the rest one click away under "All templates"
- The edit action in the picker now names the template it opens, so you always know what you are about to change
- Example filenames moved into tooltips, keeping the list compact and easy to scan

## [3.8.1] - 2026-07-22

### Improved
- Cloud AI setup now shows compatible models for each provider
- API keys and provider switching are more reliable
- Direct-download update checks are clearer

### Fixed
- Fixed occasional stale model and connection states in Cloud AI settings

## [3.8.0] - 2026-07-21

### Added
- Select multiple AI Rename results to update their names or remove them together

### Improved
- Clearer guidance when a batch is larger than the available free credits
- Refreshed PRO, Bring Your Own Key, and Offline plan details
- More reliable credit counting across large rename batches

### Fixed
- Selected files now stay checked while their names are regenerated

## [3.7.5] - 2026-07-21

### Improved
- More reliable app update checks, audio analysis, and folder monitoring
- A less distracting Update Names action

### Fixed
- Analysis errors no longer interrupt your workflow with a modal

## [3.7.4] - 2026-07-17

### Improved
- AI Rename now retries suggestions that match the current file name
- Reanalyze unchanged or failed files together with one click
- Scanned PDFs keep more visual context for better name suggestions
- Clearer guidance when macOS Keychain prevents cloud AI from working

### Fixed
- Batch errors are easier to read and whole-batch failures now show an alert

## [3.7.3] - 2026-07-15

### Improved
- Folder access now stays active during large batch renames
- Audio files are processed more reliably during AI Rename

### Fixed
- Custom AI instructions are validated before a rename starts
- Saved AI provider settings no longer interfere with free accounts

## [3.7.2] - 2026-07-13

### Improved
- Larger Naming Block setups now keep every custom AI instruction
- AI Rename and folder monitoring recover more reliably from interruptions
- AI setup links now open the latest setup guides

### Fixed
- Fixed occasional freezes around file pickers, sounds, and settings updates

## [3.7.1] - 2026-07-12

### Improved
- Custom rename rules now preserve the title style you request
- Saved folder access is faster and more reliable
- Naming Blocks open in a cleaner, more compact view

## [3.7.0] - 2026-07-11

### Added
- Create your own AI-powered Naming Blocks with custom instructions

### Improved
- Naming Blocks and templates are easier to customize and preview
- AI Rename has clearer progress, editing, and retry controls
- Free users can try rename customizations while credits remain
- More reliable folder monitoring, startup, and settings updates

### Fixed
- Fixed custom Naming Blocks losing their style while editing
- Fixed saved Finder bar preferences after app updates
- Improved audio previews and cloud AI error recovery

## [3.6.3] - 2026-07-06

### Improved
- More reliable AI Rename when cloud requests time out
- More dependable folder monitoring during large file changes
- Zush now asks App Store users for a rating after successful Pro rename sessions

### Fixed
- Fixed startup setup after completing onboarding
- Fixed update prompts in the direct-download version
- Reduced unnecessary macOS keychain prompts

## [3.6.2] - 2026-07-04

### Improved
- Faster, more reliable batch renaming for large selections
- Clearer progress and failure summaries during AI Rename

### Fixed
- Fixed hangs and crashes during Finder tag updates
- Improved recovery when cloud AI providers fail or time out

## [3.6.1] - 2026-07-02

### Improved
- AI Rename and Monitor are more reliable during cloud processing

### Fixed
- Fixed a missing template picker icon on some macOS versions

## [3.6.0] - 2026-06-29

### Improved
- AI Rename can now add more files to an analyzed batch without starting over
- Auto language now follows your macOS language and shows which language will be used
- Batch progress and drag-and-drop feedback are clearer during AI Rename
- Settings opens more reliably from the app menu

### Fixed
- Fixed Auto language handling for Norwegian system language settings
- Fixed several batch rename edge cases when adding or removing files

## [3.5.4] - 2026-06-24

### Improved
- Naming Blocks now keep separate custom text parts in saved settings and presets
- Preview thumbnails are easier to see on light backgrounds

### Fixed
- Improved handling when a generated file name already exists

## [3.5.3] - 2026-06-23

### Improved
- Added one App sounds setting for all Zush sounds
- Improved checkout reliability during repeated purchase attempts

## [3.5.2] - 2026-06-18

### Improved
- More reliable AI Rename fallback when cloud AI needs to switch providers
- Better PDF analysis reliability during fallback processing

### Fixed
- Removed unavailable Groq models from Bring Your Own Key model choices

## [3.5.1] - 2026-06-14

### Improved
- More reliable activation and subscription status sync
- Smoother recovery when account access needs to refresh

### Fixed
- Fixed a startup issue that could require restarting Zush
- Fixed welcome window positioning on launch

## [3.5.0] - 2026-06-11

### Improved
- AI Rename now keeps generated names in the source language by default
- Faster batch renaming for large groups of files
- Clearing Activity now keeps your rename statistics intact
- Fewer unnecessary folder access prompts during direct rename

### Fixed
- Batch rename jobs now finish more reliably after large rename runs

## [3.4.6] - 2026-06-09

### Added
- New welcome screen with clearer privacy information

### Improved
- More consistent AI Rename language handling
- Better support for keeping useful details in file names
- Clearer subscription legal links in the purchase flow

### Fixed
- Fixed accented characters in AI-suggested file names

## [3.4.5] - 2026-06-08

### Improved
- More reliable AI Rename activity reporting
- Reduced background work during batch rename

### Fixed
- Fixed a crash when regenerating names during batch rename

## [3.4.4] - 2026-06-07

### Improved
- More reliable AI Rename progress and activity reporting
- Better diagnostics when rename workflows need troubleshooting

### Fixed
- Fixed usage reporting edge cases for batch rename workflows

## [3.4.3] - 2026-06-07

### Improved
- More reliable monitoring for cloud folders on macOS
- Clearer privacy settings and Full Disk Access guidance
- Better translations for settings and template labels

## [3.4.2] - 2026-05-31

### Improved
- More reliable folder access during batch rename
- Smoother first-run data consent flow

### Fixed
- Fixed file access prompts while renaming selected files
- Fixed unwanted Keychain prompts for existing users
- Fixed the welcome sound on first launch

## [3.4.1] - 2026-05-30

### Improved
- Faster first launch with fewer setup prompts
- More reliable AI fallback during busy usage periods
- More reliable audio and iWork document analysis

### Fixed
- Fixed unnecessary Keychain prompts during startup
- Fixed several batch rename edge cases

## [3.4.0] - 2026-05-29

### Added
- Choose a specific model for Bring Your Own Key providers

### Improved
- Smarter file names for documents, media, images, and design files
- Faster batch rename preparation
- More reliable Offline AI and Bring Your Own Key settings
- Free credits are now counted when files are actually renamed

### Fixed
- Fixed rename credit and batch rename edge cases
- Fixed provider settings getting out of sync
- Fixed several thumbnail and preview reliability issues

## [3.3.0] - 2026-05-25

### Improved
- Smarter AI names for documents, audio, video, images, and design files
- More reliable Bring Your Own Key analysis
- Better fallback handling when an AI provider is busy or unavailable
- Clearer usage limits, upgrade messages, and translations

### Fixed
- Fixed several batch rename edge cases
- Fixed audio analysis routing for Bring Your Own Key users

## [3.2.0] - 2026-05-24

### Improved
- Smarter file names for more document and media types
- Templates now focus on renaming first, with Finder tags and Spotlight metadata off by default
- Renaming can skip unused metadata work when tags or Spotlight metadata are disabled
- More reliable free-tier limit handling and quieter recoverable warnings

## [3.1.0] - 2026-05-21

### Improved
- Smarter content-aware AI file naming
- More reliable metadata handling for audio, video, and documents
- PRO prices and status now refresh more reliably
- Clearer PRO screen loading state in the App Store build

### Fixed
- Fixed purchase activation edge cases after upgrading to PRO
- Fixed file-backed naming blocks when local metadata is missing

## [3.0.0] - 2026-05-19

Zush 3 is live!

### Added
- Added 11 Templates for common file renaming workflows
- Added a brand-new file name builder with 145 Naming Blocks
- Added separator controls and drag-and-drop support for building file names
- Added processing statistics
- Added support for audio, iWork, and design files
- Added a monthly Zush PRO plan

### Improved
- Improved onboarding and Settings
- Improved file previews for documents, videos, audio, and design files
- Improved folder monitoring and batch rename progress
- Improved localization across the app

### Fixed
- Fixed several purchase, restore, and subscription management edge cases
- Fixed supported-format and preview handling issues

## [2.1.0] - 2026-05-11

### Added
- Added Hindi interface language

### Improved
- Improved quick rename errors when the backend is unavailable
- Improved batch rename analysis for spreadsheets, videos, and unusual file paths
- Improved monitoring behavior when AI provider keys, quotas, or models fail
- Reduced extra notifications while you are already working in Zush

### Fixed
- Fixed rename counts when some files fail
- Fixed version display in About

## [2.0.0] - 2026-05-08

### Added
- Added video analysis with sampled frames and subtitle context
- Added support for many more image, document, spreadsheet, presentation, subtitle, and video formats
- Added Rename with Zush from the file context menu

### Improved
- Improved Offline AI setup with clearer Ollama status and model checks
- Improved Settings navigation, drag-and-drop, and monitoring file type controls

### Fixed
- Fixed several layout, localization, and supported-format edge cases

## [1.9.1] - 2026-05-01

### Added
- Added app interface translations for more languages
- Added a language preference for the app

### Improved
- Improved PDF, document, spreadsheet, and presentation analysis
- Refreshed the app icon

### Fixed
- Fixed a Keychain prompt that could appear on launch
- Fixed localized AI error messages and missing UI translations

## [1.9.0] - 2026-04-27

### Added
- Added Offline AI mode with local Ollama analysis
- Added provider-scoped Bring Your Own Key setup for PRO users
- Added secure customer portal links for subscription management

### Improved
- Improved AI setup with clearer cloud and local mode controls
- Improved PDF and document analysis reliability
- Improved PRO onboarding, feature copy, and welcome screen guidance
- Improved usage limit display and AI error visibility

### Fixed
- Fixed BYOK provider keys persisting across app launches
- Fixed device authentication and activation rollout edge cases
- Fixed customer portal and purchase status syncing reliability
- Fixed missing-file and batch picker handling during rename flows

## [1.8.6] - 2026-04-22

### Added
- Undo now restores original Finder tags and comments
- Better placeholders for document, spreadsheet, and presentation files

### Improved
- Cleaner thumbnails in AI Rename, Activity, and queue views
- Smoother Settings and menu bar updates while Zush is working
- More reliable App Store consent flow during setup

### Fixed
- Removed the old AI category field from rename analysis
- Better recovery when Groq returns invalid structured responses

## [1.8.5] - 2026-04-19

### Added
- 🧹 Added a Clear action for activity history without changing files on disk
- ⚠️ Added missing-file warnings in Activity when renamed files were moved or deleted

### Improved
- ✨ Improved title regeneration with more varied rename suggestions
- 🎨 Refined the PRO upgrade flow, CTA visibility, and upgrade screen contrast
- 🧭 Moved shortcut settings into Preferences and stabilized the Settings window layout
- 📊 Added richer device and purchase metadata for status checks and purchase notifications

### Fixed
- 🛡️ Hardened App Store verification, purchase syncing, and backend status handling
- 🩹 Fixed Settings sidebar update glitches during view refreshes
- 🔄 Removed the extra onboarding prompt before starting AI Rename

## [1.8.4] - 2026-04-13

### Improved
- ⚡ Improved BYOK saving, provider switching, and sync reliability across supported AI providers
- 🧭 Updated Settings to a more native macOS split-view navigation with cleaner toolbar behavior
- 🔄 Improved monitor, hotkey, and AI Rename coordination to reduce duplicate or stuck processing

### Fixed
- 🐛 Fixed BYOK requests using out-of-sync provider state during analysis
- 🩹 Fixed Restore Purchases so local PRO entitlement refreshes more reliably
- 🔧 Fixed Groq timeout and fallback handling for faster recovery from provider stalls
- 🛡️ Fixed migration and network-monitor edge cases that could leave app state inconsistent

## [1.8.3] - 2026-04-04

### Added
- ✨ Added more naming-pattern title variants for filename formatting
- 🔄 Added `Check for Updates...` to the app menu

### Improved
- ⚡ Improved monitor reliability around pause, retry, and watched-folder recovery
- 🛡️ Hardened Supabase edge functions, config loading, and Paddle processing
- 📊 Improved AI Rename progress messaging and drop-zone clarity

### Fixed
- 🐛 Fixed monitor batches continuing after pause or connection loss
- 🩹 Fixed retry and undo flows so reverted files can be processed again
- 📂 Fixed watched-folder handling when monitored folders are deleted or unavailable
- 🔧 Fixed same-name renames failing in monitor and activity flows

## [1.8.2] - 2026-03-26

### Added
- 📄 Added `.xls` support in document analysis and extraction flows
- 📬 Added automated Telegram metrics digests for release monitoring

### Improved
- ⚡ Improved failed-processing retry flow and error visibility
- 📊 Improved metrics digest calculations and reporting consistency

### Fixed
- 🛡️ Hardened Paddle webhook signature validation and retry handling
- 🩹 Reduced noisy monitoring/Sentry events in backend processing

## [1.8.1] - 2026-03-22

### Added
- 📊 Added TelemetryDeck funnel tracking for first rename flow
- 🌍 Added country to new install Telegram notifications

### Improved
- ⚡ Kept AI Rename prompt visible until valid files are actually added
- 🔔 Added explicit consent and unsupported-file feedback in AI Rename
- 🧭 Added deferred dropped-file recovery through onboarding and consent setup

### Fixed
- 🐛 Fixed duplicate new install notifications from concurrent status checks
- 🩹 Reduced duplicate status refreshes during app launch
- 🔧 Captured processing failures in Sentry for analysis and rename flows

## [1.8.0] - 2026-03-19

### Added
- 🎉 Added AI-powered document renaming for supported files
- 📄 Added native PDF text extraction with visual fallback
- 🗂️ Expanded Zush from image rename to file rename

### Improved
- ⚡ Improved supported file handling across batch rename, monitor, and hotkey flows
- 🖼️ Restored PDF previews in the batch rename list
- ✏️ Updated app copy and onboarding text for file-based workflows

### Fixed
- 🐛 Fixed legacy `.doc` and `.ppt` fallback analysis
- 🐛 Fixed document placeholders and thumbnail handling in batch rename
- 🔧 Updated CI to match the local Xcode 26.3 toolchain

## [1.7.1] - 2026-03-18

### Fixed
- 🐛 Fix batch hangs and use PDF thumbnails
- 🐛 Stabilize app store IAP verification and clean legacy purchase objects
- 🐛 Retry analyze provider timeouts
- 🐛 Harden file hashing and analyze timeouts
- 🐛 Refine welcome copy
- 🐛 Restore data consent view wiring
- 🐛 Replace `any` types, extract subscription status helper
- 🐛 Keychain access refactoring

## [1.7.0] - 2026-03-08
### Added
- 🎉 Implemented custom AI prompts for image analysis
- 🔑 Implemented comprehensive data consent management
- 📦 Integrated StoreKit for promoted purchases in App Store version

### Improved  
- ⚡ Enhanced AI prompt customization and error handling
- ⚡ Enhanced data consent handling in welcome flow
- ⚡ Improved StoreKit product loading with retry logic
- ⚡ Improved SVG rendering for AI analysis and recognition

### Fixed
- 🐛 Restored AI prompt base for image analysis
- 🐛 Fixed custom output language not being applied correctly with custom AI prompts
- 🐛 Prevented onboarding window from freezing
- 🐛 Stabilized App Store IAP verification and cleaned up legacy objects
- 🐛 Show data agreement only for App Store builds
- 🔧 Adopted Liquid Glass toolbar on macOS 26

## [1.6.1] - 2026-02-09
### Added
- 🎉 Added appearance preference settings with UI integration

### Improved  
- ⚡ Refactored LicenseService for better tier management

### Fixed
- 🐛 Fixed settings window title visibility issue
- 🔧 Refactored SettingsTabView layout for better organization

## [1.6.0] - 2026-02-09
### Added
- 🎉 Introduced activity and processing tabs with UI enhancements
- 🖼️ Added brand color support and updated UI components
- 🔑 Added license upgrade option to settings
- 🔔 Updated app menu to reflect onboarding status

### Improved  
- ⚡ Enhanced onboarding flow and window management
- ⚡ Improved UsageScale layout in settings
- 🔄 Updated drop area behavior in BatchRenameSection

## [1.5.3] - 2026-02-05
### Added
- 🎉 Enhanced debug and settings management features added
- 🔑 App Store version now sandboxed with updated entitlements

### Improved  
- ⚡ Updated hotkey instructions for App Store version
- ⚡ Improved license and store kit services

### Fixed
- 🐛 Fixed project file references for Zush.storekit

## [1.5.2] - 2026-02-04
### Added
- 🎉 Unlocked all PRO features for FREE account (except BYOK)
- 🎉 Enhanced onboarding experience and debug features
- 🖼️ Added unit tests for AI analysis and bookmark persistence
- 🔑 Added debug section in preferences

### Improved  
- ⚡ Improved settings management in AppDelegate and SettingsViewModel

### Fixed
- 🐛 Adjusted Finder layout script for DMG creation

## [1.5.1] - 2026-02-03
### Added
- 🖼️ Added tests for Zush functionality

### Improved  
- ⚡ Improved image analysis order in AI Service
- ✏️ Updated documentation with new features and architecture details

## [1.5.0] - 2026-02-01
### Added
- 🎉 Implemented lifetime credit model for Zush
- 🔑 API keys are now securely stored in Keychain
- 🖼️ Added Help menu link to zushapp.com
- 📦 Track app version in devices table

### Improved  
- ⚡ Enhanced AIService with better error handling and BYOK support
- ⚡ Streamlined API key clearing in BYOK section
- ⚡ Optimized device activation and rate limiting logic

### Fixed
- 🐛 Redirect PRO users to BYOK tab when limit is reached
- 🐛 Fixed BYOK banner visibility based on active setting
- 🐛 Hardened edge functions with encryption and rate limiting

## [1.4.0] - 2026-01-30
### Added
- 🎉 Implemented BYOK (Bring Your Own Key) for unlimited processing
- 🔑 Added support for OpenAI and Claude in BYOK
- 💎 Added Zush PRO one-time purchase option
- 🚀 Added force update options to release script

### Improved  
- ⚡ Enhanced DeviceService for better device ID management
- ⚡ Improved BYOK functionality and UI
- ⚡ Updated UI for simplified pricing model

### Fixed
- 🐛 Fixed checkout URL and simplified LicenseService logic
- 🐛 Fixed AI provider defaults for processed files
- 🐛 Hid 'Get More Credits' for PRO users

## [1.3.1] - 2026-01-30
### Added
- 📂 Added directory access for hotkey file processing in sandboxed environments
- 🔑 Implemented directory access for batch renaming in sandboxed environments

### Improved  
- ⚡ Improved asynchronous initialization and device ID retrieval

## [1.3.0] - 2026-01-29
### Added
- 🚀 Distribute Zush on the Mac App Store
- 🔑 Verify App Store subscriptions with Supabase function
- 📦 Upload dSYMs to Sentry during release for better crash reporting

## [1.2.9] - 2026-01-27

### Improved  
- ⚡ Improved folder validation by moving it to a background thread

### Fixed
- 🎨 Updated app icon assets for better consistency

## [1.2.8] - 2026-01-27
### Added
- 📂 Enhanced file monitoring and processing indicators

### Improved  
- ⚡ Improved folder monitoring and file processing
- 🎨 Updated color scheme in HotkeyRecorder and SuggestedShortcuts views
- 🔄 Streamlined activity display and undo functionality

### Fixed
- 🐛 Adjusted window height in build-dmg script for better layout

## [1.2.7] - 2026-01-25
### Added
- 🎉 Added quick rename shortcut for Finder files
- 🖼️ Added monitor options section with file prefix filter
- 🔑 Added symlink for Supabase Postgres best practices

### Improved  
- ⚡ Improved layout and text in Hotkey settings
- 🚀 Enhanced Finder file selection with timeout handling
- 📈 Optimized Supabase database performance and RLS policies
- 💚 Updated App logo

### Fixed
- 🐛 Prevented potential out-of-bounds access in HotkeyService
- 🎨 Updated design credit color in AboutTab view

## [1.2.6] - 2026-01-23
### Added
- 🚀 Added Sentry crash reporting and error analytics
- 🔑 Added missing database indexes for query optimization

### Improved  
- ⚡ Improved ViewModel guidelines with data persistence and accessibility

### Fixed
- 🐛 Addressed code review issues with constants and error handling

## [1.2.5] - 2026-01-22
### Added
- 🖼️ Implemented onboarding permissions view for new users
- 🔑 Allow subscription downgrades for existing users

### Improved  
- ⚡ Updated upgrade modal UI with plan comparison layout
- 🔔 Enhanced notification handling throughout the app
- 📈 Updated credit display and license status on activation

### Fixed
- 🐛 Reordered menu items and removed unnecessary key equivalents

## [1.2.4] - 2026-01-19
### Added
- 🎉 Credit-based pricing model for flexible usage
- 🔑 Support for original name token in file renaming
- 🖼️ Date format support for file renaming

### Improved  
- ⚡ Enhanced license upgrade flow with URL parameters
- ✏️ Clarified ProModal feature description for localization
- 📈 Improved email validation in customer portal

## [1.2.3] - 2026-01-18
### Added
- 🎉 Implemented monthly Pro Upgrade flow for users
- 🖼️ Added color scheme support and enhanced progress view styling

### Improved  
- ⚡ Enhanced SettingsViewModel with monitoring paths

### Fixed
- 🐛 Updated ProModal description for accurate language support count

## [1.2.2] - 2026-01-18
### Added
- 🎉 Implemented batch renaming functionality for improved file management
- 🔔 Added success notification for batch renaming operations
- 📂 Implemented folder monitoring during onboarding
- ✨ Introduced confetti animation for visual feedback
- 🔊 Added batch rename completion notification sound

### Improved  
- ⚡ Enhanced URL handling and ProModal display logic
- ⚡ Improved settings modal behavior with ProModal integration
- ⚡ Enhanced onboarding process with notifications

### Fixed
- 🐛 Fixed display issues in ActivationSuccessModal

## [1.2.1] - 2026-01-17
### Added
- 🎉 Implemented limit exceeded alert with dynamic messaging
- 🖼️ Added `onChange` handlers to save naming pattern settings

### Improved  
- ⚡ Optimized WindowManager settings window handling
- ⚡ Improved memory management for SwiftUI views

## [1.2.0] - 2026-01-16
### Added
- 🖼️ Added support for RAW image formats
- 💬 Added Canny feedback link in About Tab and update tab's design

### Improved  
- ⚡ Improved batch image analysis with individual processing
- ⚡ Enhanced batch analysis with timestamps and progress tracking
- ⚡ Improved AI service error handling with localized descriptions

### Fixed
- 🐛 Fixed deployment on build failure in release script

## [1.1.0] - 2026-01-16
### Added
- 🎉 Implemented batch file processing limits with alerts

### Improved  
- ⚡ Optimized image loading and thumbnail generation for better quality
- 🎨 Updated rename text field with hover and focus styling
- ✏️ Updated Spotlight feature descriptions to use 'metadata'

## [1.0.0] - 2026-01-13
### Added
- 🎉 Implemented folder monitoring with a new Monitor tab
- 🚀 Added Groq provider support for AI image analysis
- ✨ Introduced image thumbnail previews in file lists
- 🔔 Added dock icon visibility preference in settings
- 🖼️ Added output language setting for AI-generated file names
- 📂 Added drag & drop and custom scheme URL support for files

### Improved  
- ⚡ Enhanced batch renaming with analysis and progress tracking
- ⚡ Added pause functionality and status bar icon handling
- 🎨 Improved UI components for language selection and Pro features

## [0.9.0] - 2026-01-13
### Added
- 🎉 Added Groq provider support for enhanced AI processing
- 🖼️ Added image thumbnail previews in file list items
- 🔑 Added dock icon visibility preference with settings management
- 📂 Added folders monitoring toggle in settings
- 🌐 Added offline mode handling with network status monitoring

### Improved  
- ⚡ Improved file handling with drag & drop and custom scheme URLs

## [0.8.0] - 2024-01-09
### Added
- 🎉 Added SVG, PDF, and TIF file format support
- 🚀 Implemented activity tab with undo functionality
- 📦 Added chunked processing for batch rename
- 🖼️ Added analyzing text to batch rename items

### Improved  
- ⚡ Refactored about tab and updated naming pattern variables
- ⚡ Refined activity and batch rename UI
- ⚡ Simplified menu bar usage view with tier name and counter
- ⚡ Show settings window on launch and dock click
- ⚡ Unified file list items with shared FileListItemView component

### Fixed
- 🐛 Added white background for SVG and PDF rendering to JPEG
- 🐛 Prevented file re-processing after undo
- 🐛 Fixed open panel permissions on welcome screen

## [0.7.0] - 2026-01-08
### Added
- 🖼️ Show floating settings window after onboarding
- 🔔 Added notification, URL handling, window management services
- 📂 Added naming pattern and smart metadata sections to processing queue
- ✨ Added email validation and refined success message UI

### Improved  
- ⚡ Improved pro modal limit message and menu bar upgrade visibility

## [0.6.0] - 2026-01-05
### Added
- 🎉 Implemented free tier folder watch limits and pro status UI
- 🖼️ Added advanced filename pattern options with live preview

### Improved  
- ⚡ Reorganized settings tabs for better user experience
- 🛠️ Improved filename sanitization for better file handling

## [0.5.0] - 2024-01-05
### Added
- 🎉 We now ship Zush as a `.dmg` file instead of a `.zip` for easier installation.
- 🖼️ Zush now sends lower quality images for AI analysis to improve performance.
- 🔑 Pro features, the general tab, and the onboarding views now have a new primary button style.
- 🔔 You'll now receive update notifications and dock badge updates thanks to the new update management system.

### Improved  
- ⚡ Refined onboarding view layout and styling, including path shortening.

## [0.4.0] - 2026-01-04
### Added
- 🎉 Welcome onboarding screen for first-time users
- 📂 Folder selection during onboarding
- 📍 Menu bar location hint for new users
- 🔔 Notification when monitoring starts
- ✏️ Change watched folder button in settings

### Fixed
- 🐛 Screenshot detection for macOS temp files

## [0.3.0] - 2026-01-02
### Added
- 🔄 Batch image analysis with processing queue
- 🖼️ Image compression service

### Improved
- 📊 Display AI usage count in General tab
- 🎨 Pro features view layout optimization
- 🔖 Exclude color names from AI tags
- 📁 Auto-detect macOS screenshot folder

## [0.2.0] - 2025-12-31
### Added
- ✨ Added automatic update checking via Sparkle
- 🔄 Check for Updates option in Settings and Menu Bar
- ⚙️ Automatic updates toggle

## [0.1.0] - 2025-12-30
### Initial Release
- 🚀 First public release of Zush
- 🤖 AI-powered image organization with automatic tagging
- 📁 Smart folder monitoring for new images
- 🏷️ Automatic Finder tags based on AI analysis
- 📝 Custom naming patterns for organized files
- 🎨 Beautiful native macOS interface
