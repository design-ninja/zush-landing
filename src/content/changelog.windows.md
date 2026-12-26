# Changelog

## [3.28.0.0] - 2026-12-27

### Added
- The Microsoft Store version of Zush can now update itself. When a new version is available, an Update Zush button appears in the sidebar. Settings has a new Updates section, where you can check for a new version and open the changelog. An update doesn't start while Zush is working on your files.
- Some older .mpg, .mpeg and .m2v videos that could only be named from their file name are now read for their content and shown with a thumbnail. This needs the MPEG-2 Video Extension from the Microsoft Store.

### Improved
- When the frames of a video can't be read and its name stays the same, the list now says "Video frames can't be read" instead of "Same name suggested".
- Music tagged with a title but no artist now gets its artist from song recognition when your naming pattern has the Artist block and you use cloud AI.

### Fixed
- A month without a day, such as March 2025 or 2025-03, no longer turns into the first of that month in file names and folder sorting.


## [3.27.0.0] - 2026-12-26

### Added
- Ollama setup now suggests models that suit your PC. With an NVIDIA or AMD graphics card that has 12 GB of memory or more, one model names files and another sorts them into folders. Each model has its own download, and you can pick them separately.
- Work through folders with more than 1,000 files. When a batch is renamed, PRO users can click Add Next to load the following files.
- Problems that used to go unnoticed, such as settings that weren't saved or a shortcut that is already in use, now show in a small card at the bottom of the window.
- Screen readers now read the name of every button, list row and setting, and announce status changes.

### Improved
- Renaming videos is much faster: each file is read once instead of twice, and that happens while you review the names.
- Numbers you gave your files stay in the new names with offline AI, for example 375a, #5 or the B. in front of a title. Offline AI also gives documents more precise names.
- Zush names music after a recognized song only when the match is confirmed. The song also fills the Artist, Track Title and Genre blocks when the file has no tags.
- Text files in older Windows encodings, RTF documents, emails in other character sets and more e-books are now read correctly. Dates in Excel sheets are read as dates, and only real invoices are named as invoices.
- Pausing Monitor no longer loses files: the ones that were waiting and the ones that arrive meanwhile are processed when you resume.
- Large batches of big images and videos are sent in parts, and slow uploads are no longer cut off.
- Ollama models that run in the cloud are marked, and Zush never selects one for you.
- Adding a folder again skips the files Zush already renamed.
- Monitor now explains that folder sorting skips files in subfolders.
- If Claude's settings file is missing, the MCP tab tells you how to create it.
- Large batches, long Activity lists and numbered files take less work, and slow watched folders no longer delay startup.
- Crash reports no longer include environment variables or the text Zush was working on.

### Fixed
- Files on some mounted cloud drives, such as those connected with ExpanDrive, can be renamed again after analysis.
- Renaming a subfolder of a watched folder no longer makes Monitor process its old files again.
- If a template's output folder is unavailable, Zush now names the problem, your files keep their suggested names and can be renamed once the folder is back.
- Files you uncheck in AI Rename stay unchecked, and a failed Regenerate keeps the earlier name.
- Undo works when the original folder no longer exists.
- Rename All no longer fails files that Rename with Zush was already renaming.
- Writing tags into a JPEG keeps the video of a motion photo and the HDR data.
- Choosing your own API key without adding one no longer sends files to Zush Cloud AI. Zush asks for the key instead.
- Changes you make while Zush is starting no longer replace your saved settings.
- A damaged image inside a document no longer stops its offline analysis, and a damaged PDF no longer holds up the files after it.
- Offline speech recognition works when your Windows user name has letters such as é or ü.
- Zush no longer closes when another program's File Explorer extension fails in the file dialog, or when you edit a name in the list.
- If Windows can no longer open your saved PRO access on this PC, Zush now lets you restore it by email.


## [3.26.0.0] - 2026-12-22

### Added
- Zush now works with LM Studio servers that have "Require Authentication" turned on. When LM Studio asks for an API token, an API token field appears under the LM Studio host in the AI Modes tab. The token is stored encrypted on your PC.

### Improved
- When LM Studio needs a valid API token, Zush says so in the settings and on the file, and Monitor pauses instead of failing every file.
- Every error in the Batch Rename list is now shown in orange, so files that need attention are easier to spot.
- Batches with videos that Windows cannot decode in time, such as some AVI files, finish much sooner. After two such videos of the same kind, Zush waits up to 30 seconds instead of two minutes for the next ones and then uses their Explorer thumbnail.


## [3.25.1.0] - 2026-12-20

### Improved
- When a drive or network share disconnects during an analysis, Zush pauses the files on it, keeps analyzing files from other locations and asks you to reconnect it. Once it is back, Reanalyze retries the files that failed and keeps the suggestions that are already ready.
- Renaming a folder in a folder plan for a large batch no longer freezes Zush for several seconds.

### Fixed
- A PDF whose text takes very long to read no longer holds up the whole batch. After two minutes Zush moves on and analyzes the PDF from its page previews.
- Files named with Rename All are now recognized as named by Zush when they are added again, so their names are not generated again. A rename now uses a credit only when the file's name changes, or when Sort files moves it to another folder.
- E-books whose author is given as "Unknown", as calibre writes it, no longer get "by Unknown" in their names.


## [3.25.0.0] - 2026-12-20

### Added
- Every date layout is now offered in both date format lists. The template's Date format list adds DD.MM.YYYY, and a date block's own menu adds DD-MM-YYYY and MM-DD-YYYY. A date block's Default option now shows the layout it writes, such as "Default (DD.MM.YYYY)".

### Improved
- Zush no longer shows an empty white window while it starts, and your chosen theme appears right away.
- Dragging files onto Zush and switching back to its window take less work, so the app stays responsive.
- When folder sorting loses its connection, Zush retries once on its own and then offers Retry Sorting. The message now tells DNS, secure connection and interrupted connection problems apart.

### Fixed
- Document numbers, abbreviations and numbers written with dots or hyphens, such as INV-2026-0417, S.L.U. or 3.669,96, now stay intact when a name style is applied.
- Text exports saved with an .xls extension are now read as text.
- PDF files over 64 MB open much faster and no longer run out of time during analysis.
- PDF previews and analysis no longer fail as busy right after many PDF previews were cancelled at once, for example while scrolling through a large batch.
- When Windows takes too long to decode a video, Zush no longer starts more decodes next to it. This could crash the app with some graphics drivers.
- Zush no longer freezes briefly when Explorer is slow to answer while a reminder could be shown.
- The MCP tab shows a generic icon for Codex when the Codex app is not installed.


## [3.24.0.0] - 2026-12-19

### Added
- Zush now works with the AI assistant you already use through MCP. Open the new MCP tab, connect Claude Desktop, Claude Code, Codex, Antigravity or Gemini CLI, and ask the assistant in chat to rename files, sort them into folders, set up templates or undo changes. The tab also has example prompts to copy.
- YYYYMMDD is now available as a date format.

### Improved
- Month names, long dates and 12-hour times in names now follow the regional format set in Windows instead of always being written in English. The year is always in the Gregorian calendar.
- Japanese dates in documents are now recognized, including era dates such as 令和8年12月18日 and short forms such as R8.12.18.

### Fixed
- When LM Studio cannot load the selected model, Zush now says so and suggests loading the model in LM Studio or choosing a smaller one, instead of asking you to start the server. Requests that LM Studio rejects get their own message.


## [3.23.7.0] - 2026-12-18

### Improved
- The app icon has a refreshed look.
- Batches with many large PDF files need much less memory.

### Fixed
- The Document Date block now takes the date printed in the document instead of the file's creation date. It needs AI analysis for this and stays empty when a document has no date.
- Dates written with dots, such as 04.11.2026, are read day first whatever the region set in Windows.
- Names of purchase orders now use the supplier instead of the buyer who issued the order.
- Numbers and codes found deep inside a long PDF are no longer lost before the file is analyzed.


## [3.23.6.0] - 2026-12-16

### Fixed
- A batch no longer gets stuck when Windows stops responding while it reads the sound of a video. That video is analyzed from its frames and name, and the other files continue.
- Cancel now works right away even when Windows does not finish reading a file.
- Undo now also removes an empty folder that sorting created when the folder is marked read-only.


## [3.23.5.0] - 2026-12-14

### Fixed
- A file that was edited or replaced after its analysis is no longer renamed with a name for its old content. In AI Rename it is marked so you can choose Retry analysis, and in monitored folders it is analyzed again.
- Writing properties to PNG and PDF files now keeps the other details that apps stored in them, such as author, copyright and rating, and XMP sidecar files made by other apps are no longer removed.
- If another program saves a file while Zush writes its properties, during a rename or an Undo, Zush keeps that program's version. Undo and Restore with New Name now tell you when they kept such a version instead of restoring the properties.
- Undo All now restores every step of a file with embedded properties that was renamed several times.
- When properties cannot be written to a PNG or PDF file, Zush now shows a warning instead of skipping it silently, and properties are now written to files with very long names.
- Long generated names now leave room for the XMP file that is renamed together with the file.
- Monitoring no longer skips a new file saved under a name that Zush gave to an earlier file.
- After a switch to Offline AI or a pause, files that were already prepared are no longer sent to a cloud provider, and the folders for files waiting to be sorted are planned with the AI mode you use now.
- Resuming monitoring after a provider problem no longer renames files in a folder you removed from monitoring in the meantime.
- If Ollama cannot be turned on, Zush keeps the AI mode you used before.
- Zush no longer applies an outdated account state when several account checks finish out of order.


## [3.23.4.0] - 2026-12-11

### Improved
- AI Rename now prepares a batch in list order, so the files at the top of the list get their names first.
- Batches with scanned PDFs are analyzed much faster, especially on displays scaled above 100%.
- Large photos without text are prepared for analysis faster.


## [3.23.3.0] - 2026-12-11

### Improved
- Scanned PDFs are read at full resolution, and up to five of their pages are used, so their names are more accurate. Japanese and Chinese text recognized in images no longer gets spaces between characters.
- Text files, CSV files and music tags saved in older Japanese, Korean and Chinese encodings are now read correctly.
- In names with Japanese, Korean or Chinese text, Title Case keeps Latin capitals, as in "国内EC市場", and the hyphens in codes such as "AP-500".
- Quitting Zush while Rename All is running now waits for the files being renamed, so Activity keeps a record of every change. Stop and Quit skips the files that have not started yet.

### Fixed
- Undo for a file on a disconnected drive or network folder now asks you to reconnect it and keeps its record, instead of saying the file no longer exists. Undo All shows these files as skipped.
- PRO subscribers no longer lose PRO for a while when their subscription renews.


## [3.23.2.0] - 2026-12-10

### Improved
- The link for buyers in the PRO window and in About is now called "Restore purchase". When the PRO window opens because the free credits ran out, it shows only the plans.

### Fixed
- When the free credits ran out while renaming from the File Explorer context menu or a monitored folder, the PRO window now opens, and monitoring no longer stops until Zush is restarted.
- A batch of PDF files no longer gets stuck when Windows does not finish drawing a PDF page. That file is analyzed without its page images.
- A PDF that Windows cannot draw no longer stops thumbnails from appearing for other files in AI Rename and Activity.


## [3.23.1.0] - 2026-12-08

### Improved
- Speech in audio and video files is uploaded in a much smaller format, so cloud analysis of these files is faster on slow connections.
- Activity and AI Rename rows grow with the Windows text size setting, and a long file name ends in an ellipsis and shows in full in a tooltip.

### Fixed
- A batch of videos no longer gets stuck when reading the speech of one video does not finish. That video is analyzed from its frames and name.
- Undo in Activity now shows a message when it cannot run yet or fails, instead of doing nothing.


## [3.23.0.0] - 2026-12-06

### Improved
- Auto folder sorting now splits the main new folder into subfolders even when a few files go to other folders, keeps one-off vendors in the main folder, and treats names like "Acme" and "Acme Inc." as one vendor.

### Fixed
- When Undo cannot move a file because another app has it open, Zush now names that app so you can close it and undo again.
- On the free plan, a file Zush cannot read no longer holds on to a free credit: the credit goes to the next file waiting for PRO.
- An empty CSV or TSV file no longer uses a free credit.
- Zush now retries more kinds of brief server errors, such as during a license check, before showing a problem.


## [3.22.0.0] - 2026-12-04

### Added
- Zush now reads HTML pages and AAC, AIFF, WMA and Opus audio files.
- Auto folder sorting can also split a batch into subfolders by person, project or event.
- If a PRO purchase in the browser is left unfinished, Zush offers to continue it when you come back.

### Improved
- On the free plan, Zush analyzes as many files as your free credits cover without asking first, and the rest wait for PRO.
- Dropping only archives, such as ZIP files, now explains that the files need to be extracted first.
- The PRO window notes that VAT may apply depending on your country and that payment is handled securely by Paddle.


## [3.21.0.0] - 2026-12-03

### Added
- When Auto folder sorting would put every file into one new folder, it now splits them into clearer subfolders, such as by vendor, app, trip, year or month.

### Improved
- Text in images is recognized two images at a time, so batches of images and scanned documents are analyzed faster.

### Fixed
- The AI Rename drop zone prompt no longer says you can click it to select files. Use the Select files button instead.


## [3.20.0.0] - 2026-12-02

### Added
- Templates can write your own text, such as "Unknown", in place of a naming block that has no value. Choose it under When nothing is found in the template editor.
- Filter Activity by AI Rename, Monitor, Explorer, Sort or Duplicates, search it by file name, and scroll through up to 5,000 recent files.

### Improved
- Custom AI Block instructions can be up to 1,000 characters.
- The naming preview shows sample text for every block in the pattern.
- Cloud AI analysis retries once when a request fails before it reaches the server.
- The template editor scrolls at a normal speed with the mouse wheel and touchpad.
- The subfolder offer's dismiss button now reads Skip subfolders.

### Fixed
- Cloud AI analysis works behind corporate proxies that require Windows sign-in.
- Local Ollama analysis fits long text to the model's context when the server unloads the model right after loading it.


## [3.19.9.0] - 2026-11-29

### Added
- Preview and edit the metadata tags AI Rename will write to each file before renaming.
- AI Rename flags files when the suggested name matches the current one. Use Retry unchanged to request a different name.

### Improved
- Rename errors explain why access was denied. Long messages appear as a short note with the full text on hover.
- Video analysis starts sooner and checks the first 90 seconds for speech.
- List thumbnails stay sharp for tall or wide images, including long screenshots.
- AI Rename shows when it is regenerating names for files that already have suggestions.
- The naming block add button and row action buttons take up less space.

### Fixed
- Batch analysis can continue when Windows stalls while reading a file's media properties.
- Clicking the background of the AI Rename drop zone no longer opens the file picker.
- Corrected a spelling error in Portuguese reports.


## [3.19.8.0] - 2026-11-26

### Improved
- Videos and multi-page PDFs are shown to the AI as larger frames laid out in their own shape instead of small squares, so it sees more detail.
- Adding many videos uses much less memory: Zush decodes at most three videos at a time, and AI tags for a list are prepared one file at a time in the background. Rename then only analyzes the files that are not done yet.

### Fixed
- Zush could freeze and close after adding videos on some graphics drivers. If the video decoder crashes, Zush now uses the File Explorer thumbnail for videos from then on.
- A Microsoft Store update closed Zush as not responding and left it closed until the next sign-in. Zush now closes properly for the update and asks Windows to start it again in the tray afterwards.
- Crash reports from the Microsoft Store version were never sent, even with crash reporting allowed.
- When Offline AI ran out of time on every file while sorting a folder, the error did not say that the model had timed out.


## [3.19.7.0] - 2026-11-26

### Added
- Rename with Zush in the File Explorer context menu now works on folders. Right-click one or more folders, or folders and files together, and Zush renames the files directly inside them. Files in subfolders stay as they are, and a large folder is renamed up to the batch limit. Available in the Microsoft Store version.
- A Reanalyze button in AI Rename runs the analysis again for files that failed because of a timeout, a network problem or a server error.

### Improved
- Text, Markdown, JSON, CSV and Word files now show a preview of their text in AI Rename instead of a placeholder.
- Undo All removes the empty folders that sorting created for the files it puts back. Folders that were there before, or that still hold files, stay.
- The Undo All and Clear Activity confirmations show how many entries they will affect, not just the ones loaded on screen.
- Diagnostic reports no longer include file paths or file names.

### Fixed
- After monitoring paused because of an AI provider error, saving settings could discard the files that were waiting, and monitoring stayed off after a restart.
- A brief "too many requests" response could show the upgrade prompt and use up the free renames left.
- Files added to AI Rename near the end of an analysis could stay waiting.
- Monitoring and AI Rename could both try to rename the same file.
- Undo All could list files it had already put back as needing review.
- With the desktop in focus, the shortcut could rename a file selected in a File Explorer window in the background.
- Undo could stay unavailable for a file if Zush closed while it was saving the file's title and description.
- Zush could close when checking a Gemini or Claude API key that contained a line break, when files were dragged in from some apps, or when reading some damaged files.
- Offline speech recognition could fail on a valid file while antivirus software briefly held a temporary file.
- Memory use grew each time you went back to AI Rename or AI Modes.


## [3.19.6.0] - 2026-11-23

### Added
- A Financial Statements template for bank, card, mortgage, loan and investment statements. Files are named by statement date, institution, account holder and account number.

### Improved
- The template editor asks before closing with unsaved changes, so you can save them, discard them or keep editing. This includes changes to rename rules and to a template's name, description, icon and color.
- The rename rules help text now explains that rules apply to every file in the template and should describe how to name files, not give a name.
- Folder rules can now be up to 5,000 characters long, up from 2,000.
- The Smart Metadata section now explains what is saved to renamed files and where it appears in File Explorer.

### Changed
- Client Meeting Notes, Store Orders & Shipping and Travel Bookings are no longer included in new installs. If you already have them, they stay.


## [3.19.5.0] - 2026-11-19

### Added
- Rename with Zush in the File Explorer context menu: right-click files and choose Smart, Screenshots or one of your templates to rename them in the background without opening Zush. Available in the Microsoft Store version.
- A new Existing folders only option for folder sorting. Files go only into folders that are already there, and files that fit none stay where they are. It replaces Reuse existing folders, since existing folders are now always reused.

### Improved
- Templates that read file details are faster for files in large folders.
- The progress shown next to Rename no longer moves back while a step runs, and no percentage is shown for a step with a single request.

### Fixed
- Sorting into folders with duplicate detection on could keep planning folders and make Zush unresponsive.
- Small local AI models (Ollama, LM Studio) could fail to finish a folder plan.


## [3.19.4.0] - 2026-11-18

### Added
- While Rename All runs, AI Rename shows "Renaming files…" with its progress. Sorting files into folders shows "Sorting files…".

### Improved
- Videos are prepared for analysis faster and upload less data, so video batches finish sooner.
- Scrolling through large AI Rename lists is smoother, and thumbnails stay sharp after you move Zush to a display with a different scale.
- Photos and PDFs saved with a Word, Excel or PowerPoint extension are now named from their actual content.

### Fixed
- Documents that are open in Word, Excel or PowerPoint can now be analyzed without closing them first.
- Hidden "._" files that macOS leaves on shared and external drives are no longer added to the list.
- Files with very long names can now be renamed when they have a metadata sidecar file.
- When Zush cannot reach its server, it now says so and suggests checking the connection, instead of showing a generic error.


## [3.19.3.0] - 2026-11-17

### Improved
- Folder sorting starts after you close the Sort settings, so you can finish choosing your options first.
- Auto sorting is faster when filenames already include AI titles. A progress indicator shows when Zush is still reading files for a folder plan.

### Fixed
- Offline speech recognition can now be set up in the Microsoft Store version.
- Fixed a crash when analyzing some MKV videos.
- Fixed a case where choosing Get PRO from the system tray opened the main window without showing the PRO window.

## [3.19.2.0] - 2026-11-16

### Added
- Free users can add up to 1,000 files to AI Rename at once. Files beyond your free credits stay in the list as Awaiting PRO and are analyzed once you get PRO.
- Before analyzing more files than your free credits cover, Zush lets you analyze the covered files now or get PRO for the whole batch.

### Improved
- Starting LM Studio from Zush now also starts its local server, so Zush can connect without you opening the app.
- After your first analysis, the rename button briefly lights up to show the next step.

### Fixed
- Renaming an online-only file that could not be downloaded no longer gets stuck. If the sync app stops responding, the file keeps its name and you can retry.
- Suggesting names for files in online-only folders no longer downloads other files from those folders.


## [3.19.1.0] - 2026-11-15

### Improved
- AI Rename starts downloading online-only files in the background while it prepares the batch. If a download fails, Zush can suggest a name from the existing filename. If the sync app is closed, Zush asks you to start it.
- Built-in templates give more useful names to screenshots, design assets, receipts, meeting notes, legal documents, and travel bookings. Default naming rules update automatically.
- LM Studio setup stays responsive while Zush checks for the app and opens it.

### Fixed
- Windows notifications work again, including opening Zush when you click a notification while the app is closed.
- Offline speech setup now checks for the Visual C++ runtime version it needs and tells you when to update it.
- Batch rename finishes promptly and shows a clearer message when a file was moved or deleted after analysis.

## [3.19.0.0] - 2026-11-13

### Added
- Find duplicate files in AI Rename: turn on Detect duplicate files in a template's settings, then keep the copies as they are, mark them in the name or move them to the Recycle Bin. Copies don't use credits.
- The new Remove Duplicates template moves exact copies to the Recycle Bin and leaves file names unchanged.
- Copies moved to the Recycle Bin are listed in Activity, and Undo puts them back.
- Buying PRO opens checkout in your browser, where you can also pay with Google Pay.
- A welcome window on first launch explains that nothing changes before you click Rename, how undo works and how your files are used.

### Improved
- The Custom AI Blocks group in Naming Blocks can be collapsed.
- When Zush starts with Windows, it opens its window only when you need it, so sign-in is lighter.
- A file another app keeps open stays ready in the list, so you can rename it with the next Rename once it is free.

### Fixed
- Audio files with no sound data, such as incomplete downloads, are named from their details instead of failing.
- Zush starts normally after a newer version of Zush was used on the same PC.
- Hints you have already seen, such as the note about closing Zush to the tray, no longer come back.

## [3.18.1.0] - 2026-11-10

### Added
- When Zush runs as administrator, the AI Rename drop area explains why files cannot be dragged in from File Explorer, shows how to fix it and offers to select the files instead.

### Improved
- Video recording dates come from the clip's own tags, so names keep the local time the video was recorded, whatever time zone the PC is in.
- Recording dates no longer fall back to the date a file was copied to the computer.
- Complete local analysis reads PDFs whose text cannot be extracted by recognizing the text on their pages.

### Fixed
- Removing many selected files from the AI Rename list no longer freezes the window.
- Files the AI service could not analyze are now marked as failed instead of being renamed "Untitled".
- The PayPal window opened during checkout now appears in front of the checkout instead of behind it.
- PRO no longer briefly switches back to Free limits after a purchase or activation.
- Fixed a rare case where the app could stop responding for good after a short pause.

## [3.18.0.0] - 2026-11-04

### Improved
- Smaller download and install size: the app now takes about 200 MB on disk instead of about 350 MB.
- More reliable naming with small Ollama and LM Studio models: a reply that is cut off or keeps repeating itself still gives a usable name instead of an error.
- Folder sorting with Ollama and LM Studio asks the model once more about files its first answer left out, so fewer files stay unsorted.
- Updated to .NET 10 and Windows App SDK 2.6.

### Fixed
- Custom folder rules keep reading file details such as dates and page counts for the other files on a drive when one file there is slow to open.

## [3.17.1.0] - 2026-10-31

### Improved
- Monitored folders wait until a file has finished downloading, copying or saving before analyzing it, and hold images that are still incomplete until they are fully written.
- Faster folder sorting with custom rules on large batches.
- When the free batch limit shortens a selection, the alert offers an upgrade to PRO.
- Clearer messages when Windows denies access to a file during renaming and when a checkout has already ended.
- Faster startup, and the Rename button updates right away when folder sorting settings change.

### Fixed
- A file that is slow to open, such as one still syncing with the cloud, no longer holds up other files in monitored folders.
- Custom rules with nested folders place every file at the full depth the rule describes, instead of directly in a folder that has subfolders.
- Titles suggested by Ollama and LM Studio no longer include random IDs copied from file names.

## [3.17.0.0] - 2026-10-29

### Added
- New per-template option to retry unchanged names. It is off by default, so a name that already fits can stay as it is.

### Improved
- Faster batch analysis and name regeneration, with smoother updates when many files use cached results or local metadata.
- The Ollama model picker now labels models that can read images and avoids automatically selecting a text-only model.
- More reliable folder sorting for large batches: later files can reuse folders proposed for earlier files, and readable parts can still be sorted when another part fails.
- Offline speech model downloads resume after an interrupted connection.

### Fixed
- PDF analysis works for files stored in very long folder paths.
- Better handling of interrupted or unusable local AI replies.

## [3.16.2.0] - 2026-10-28

### Fixed
- More reliable closing and quitting while the app is still starting, including on slow connections.
- Offline AI can name empty documents using their filename and metadata, with clearer messages when a document is damaged or cannot be read.
- Folder sorting preserves company, person and place names from your files without abbreviating or translating them.

## [3.16.1.0] - 2026-10-26

### Added
- Optional on-device speech recognition for Offline AI. Download it from AI settings to use spoken content from audio and video in filename suggestions, without uploading the recordings.

### Improved
- Offline AI reads excerpts across long documents, including later pages, spreadsheet sheets, presentation notes, charts, and embedded image text.
- More efficient document and image analysis with Ollama and LM Studio, including models with smaller context windows.
- Music identification handles batches more reliably when the recognition service is busy.

### Fixed
- Movie filenames retain recognizable titles and years without treating codec labels as part of the title or a year as an episode number.
- Empty image files receive a clearer message when there is no content to analyze.



## [3.16.0.0] - 2026-10-24

### Added
- Cloud AI can identify music without track tags and use a matching song title and artist when naming files.
- Video analysis can use spoken content, embedded MKV text subtitles, and video metadata alongside preview frames.

### Improved
- Audio analysis distinguishes speech from music and sound effects, including speech after a musical intro, for more relevant filename suggestions.
- Long audio recordings and videos use shorter speech excerpts for analysis.

### Fixed
- Music compilations use the track's contributing artist instead of a generic compilation or album artist.
- Audio analysis preserves the original filename and available tags as naming context.
- Monitored folders release removable drives when Windows requests safe removal and resume watching if removal is cancelled.

## [3.15.0.0] - 2026-10-23

### Added
- Sequence Number naming block with a custom starting number and leading zeros. Number files in AI Rename, monitored folders, and Quick Rename, continuing the sequence separately in each destination folder.

### Improved
- More compact naming block options with localized Text Before and Text After fields.
- Manage an existing subscription even when a payment needs attention, directly from About or the checkout message.

### Fixed
- More reliable numbering when selecting files, regenerating suggestions, sorting into new folders, or sharing a folder between AI Rename and monitoring.
- Correct rename credit accounting when sequence numbers change the final filename.
- Better reading of Word XML documents and Office packages with unusual internal layouts.
- Custom folder sorting can continue when the requested detail is absent from the files.
- Portable installations add the application folder to PATH more reliably.

## [3.14.0.0] - 2026-10-20

### Added
- Czech interface and Microsoft Store listing.
- Undo All now lists restored files and files that need attention, with an option to restore under a new name when the original location is occupied.

### Improved
- More responsive batch updates when changing naming settings or refreshing suggestions.
- Clearer messages when Cloud AI is temporarily unavailable for a new installation.

### Fixed
- When several files receive the same suggested name, the original keeps the plain name and numbered copies follow File Explorer order.
- TypeScript source files with the .ts extension are analyzed as text instead of video.
- More reliable reading of Office documents saved with a mismatched extension, with clearer handling of encrypted documents.
- Undo All no longer shows an earlier failure after a later retry successfully restores the file.


## [3.13.2.0] - 2026-10-18

### Improved
- Clearer messages when PRO checkout is unavailable for your region or email, or service availability cannot be verified.

### Fixed
- PRO checkout no longer closes because an earlier availability check fails after you update your email or billing country.

## [3.13.1.0] - 2026-10-17

### Improved
- Refreshed the PRO plan cards with clearer pricing and license benefits.
- Simplified the collapsed template bar in AI Rename.
- Clearer feedback when the analysis service is temporarily unavailable during regeneration.

### Fixed
- Fixed text extraction from EPUB books whose chapters include a document type declaration.


## [3.13.0.0] - 2026-10-15

### Added
- Sort files into folders while keeping their current names, both in AI Rename and monitored folders.

### Improved
- Turn on folder sorting after analysis without updating the suggested names. Zush prepares the extra file descriptions in the background.
- A clearer Sort menu brings automatic and custom rules, keeping current names, and reusing existing folders together.
- Switching to automatic sorting remembers your custom rule for later.
- Clearer explanations when a PRO purchase cannot start, with purchase buttons locked while a completed payment is being activated.

### Fixed
- The template editor remembers whether you left it expanded or collapsed more reliably when its settings file is temporarily busy.

## [3.12.1.0] - 2026-10-13

### Added
- Custom folder rules can use file size, photo capture dates and camera details, media duration, document metadata, and file age.

### Improved
- Faster metadata reading when naming files and lower memory use when sending images and audio for analysis.
- The AI Rename Template starts collapsed on new installations and remembers your choice.

### Fixed
- Correct PDF document dates across regional settings and more accurate orientation metadata for TIFF, RAW, and HEIC photos.
- Folder sorting retries metadata after a temporary file lock and stops waiting for unresponsive storage.
- More reliable sorting when the destination folder has been replaced since the preview was prepared.
- Better handling of empty or damaged Office documents.
- Improved responsiveness when checking whether Zush starts with Windows.

## [3.12.0.0] - 2026-10-11

### Added
- Sort files into nested folders with your own rules, such as year folders with month subfolders.
- Sort already renamed files into folders without renaming them again or using another rename credit.
- Undo a rename and its later sorting steps together to restore the original filename and folder.

### Improved
- Folder previews show full nested paths, which you can rename or move while keeping their structure.
- Activity refreshes file availability when you return to the app and follows files through later rename and sorting operations.
- Keep usable rename suggestions when regeneration reaches the Free analysis limit.
- Clearer sorting completion feedback and more consistent template navigation and expansion preferences.

### Fixed
- Improved undo reliability for files whose metadata changed during renaming.
- Improved responsiveness when showing background notifications.
- More reliable handling of empty, removed, unreadable, and linked video files.

## [3.11.0.0] - 2026-10-08

### Added
- Movies & TV template and naming blocks for movie titles, release years, seasons, episode numbers, and episode titles, with names ready for Plex, Jellyfin, and Infuse.
- Support for MKV, AVI, and WMV videos.
- Automatic folder sorting for TV episodes by show and season, and tagged music by album artist and album.

### Improved
- Reuse recent analysis suggestions when adding unchanged files again, reducing repeated analysis.
- More complete extraction of labelled fields from long PDFs and more reliable processing of scans and large batches.
- More reliable folder sorting with many existing folders. Unavailable files can be retried while other files continue.
- Offline AI handles slow Ollama responses more reliably and adapts image processing to the model's available context.
- Clearer Free analysis-limit messages and batch-size hints showing the Free and PRO allowances.

### Fixed
- Preserve media-library extras and keep series with the same title but different release years in separate folders.
- Clearer errors for damaged or incorrectly labelled PDFs.
- Offer a copyable link when Windows cannot open verification, billing, or support links.

## [3.10.5.0] - 2026-10-05

### Improved
- With an Ollama model that does not support images, screenshots and other files that contain text are now analyzed from that text.
- When Windows denies access to a folder sorting destination, Monitor keeps the files in place and explains what to fix, while other destinations continue to work.
- Folder sorting settings now mention that nested folders aren't supported yet.

### Fixed
- If the activity history is damaged, Zush now tries to repair it at startup and keeps a backup copy, instead of stopping.
- If Zush cannot open its database, it now explains the problem instead of starting with default settings that cannot be saved.
- Adding SVG files no longer freezes the window. SVG files now show a generic icon in the file list.
- Fixed a rare crash at launch.


## [3.10.4.0] - 2026-10-03

### Improved
- Folder sorting continues when part of the file analysis fails and uses the results from the remaining files.
- Folder sorting with Ollama and LM Studio assigns files to folders more reliably.

### Fixed
- If your saved BYOK API key cannot be read on this device, BYOK stays on and Zush explains how to fix it instead of switching to Zush Cloud AI.
- Temporary Office lock files, whose names start with "~$", are no longer picked up for renaming or sorting.


## [3.10.3.0] - 2026-10-01

### Added
- Available PRO One-Time offers now show the discounted price and a promo code you can copy into checkout.

### Improved
- A clearer message explains when Zush Cloud AI is unavailable for your installation and points to Ollama and LM Studio as local alternatives.

### Fixed
- File selection no longer fails when Windows includes items without a local file path.
- Improved file and folder selection for batch renaming and template import.


## [3.10.2.0] - 2026-09-30

### Improved
- Folder sorting errors now name your AI provider and explain how to fix account issues such as exhausted credits or an invalid API key.
- When your AI provider account has no credits left, the error appears right away instead of after several retries.
- The checkout window stays open through brief slowdowns instead of switching to your browser.
- A message now explains when the selected or dropped files contain no supported formats.
- Dropping a folder whose supported files are only in subfolders now offers to add them.

### Fixed
- Folder monitoring waits for files that are still being written, such as scans or printed PDFs, instead of processing them while they are empty.
- Dropping a file together with the folder that contains it no longer shows the batch limit warning.
- The drop area no longer calls files unsupported when the batch is busy or full.
- Fixed an error that could occur when monitoring settings changed while the app was starting.


## [3.10.1.0] - 2026-09-28

### Improved
- Offline AI can process images with long naming templates by using a larger model context when the model supports it.
- Folder monitoring keeps running when AI cannot find sorting details for a file; that file is left unchanged with a notice.

### Fixed
- The app no longer closes unexpectedly when a menu cannot open.
- EPUB books with an unusual archive layout are read correctly.
- Renaming into a destination folder now applies on the first click when file metadata is enabled.
- Folder sorting works with long folder paths and skips subfolders that cannot be read.
- The template reset button no longer appears when a template already matches its default settings.


## [3.10.0.0] - 2026-09-27

### Added
- Organize files into folders with AI, using automatic grouping or your own folder rules.
- Preview destination folders before applying changes and reuse existing folders when appropriate.
- Import and export naming templates, including custom AI blocks and folder rules, to reuse workflows on another computer.

### Fixed
- Photo templates can identify the subject with AI when it is missing from file metadata.

## [3.9.6.0] - 2026-09-25

### Improved
- The PRO upgrade window opens sooner when the connection is slow.
- Checkout can continue in your browser if the payment window cannot load.

### Fixed
- Improved PRO activation feedback when completing payment in a browser.
- Unreadable images now show an error instead of generating suggestions from the filename alone, while other files continue processing.
- Improved SVG preview cancellation and stability.
- Clearer checkout and billing messages.

## [3.9.5.0] - 2026-09-23

### Improved
- Cloud files are prepared more reliably before AI analysis, while other files can continue when a cloud download stalls.
- Added text extraction for older Word `.doc` documents.
- Batch name updates remain responsive when changing naming settings.
- Added a shortcut to Windows notification settings from Preferences.

### Fixed
- Office documents being used by another app are retried instead of failing immediately.
- Missing or unreadable JPEG files now show a clear error instead of producing a filename-only suggestion.
- Improved handling of file links and unreadable files during rename operations.


## [3.9.4.0] - 2026-09-18

### Improved
- Smoother Naming Block reordering with a clearer drag preview and more reliable positioning when the window is resized.
- Improved reading of Word documents containing imported HTML or plain text.

### Fixed
- Unreadable documents no longer prevent other files in a batch or monitored folder from being processed.
- Clearer guidance for password-protected PDFs, inaccessible files, and unsupported document content.
- Improved file preview cancellation and stability.

## [3.9.3.0] - 2026-09-16

### Improved
- Edit suggested filenames with a double-click or the Rename action before applying a batch.
- Improved analysis of Office and OpenDocument files, including embedded images and text.
- Faster file previews with lower memory usage and smoother folder monitoring for large queues.
- Refreshed the app icon.

### Fixed
- Added clearer guidance when custom instructions exceed the length limit and preserved monitoring warnings.
- Hid word separator options for camelCase and PascalCase naming styles.
- Corrected the version shown in About to display the public release number.

## [3.9.2.0] - 2026-09-12

### Fixed
- Fixed opening the Pro upgrade from files waiting for Pro and improved checkout reliability.
- Improved responsiveness while monitoring folders.
- Improved stability when saving template settings and date formats.
- Fixed retrying AI name suggestions when saved custom instructions are too long.
- Short document text is now preserved during analysis, helping generate more accurate filenames.

## [3.9.1.0] - 2026-09-06

### Added
- Add text before and after Naming Block values, with custom separators between blocks. Empty values no longer leave unwanted punctuation.
- Choose all authors or the first author for book filenames, with a custom author separator.
- Find book metadata more easily in the new Books & Publications group.

### Improved
- EPUB filenames use book titles, authors, and publication dates more accurately.
- Cloud files show clearer preparation and download progress before analysis.
- Folder monitoring handles temporary service failures more reliably, and batch analysis stops cleanly when the service is unavailable.

### Fixed
- Improved recovery after interrupted renames, preserving rename history and companion metadata files.
- Undo remains available when a file is temporarily missing, and deleted history stays deleted after recovery.
- Fixed settings reverting during rapid edits and improved responsiveness of the monitoring queue and Activity list.

## [3.9.0.0] - 2026-09-04

### Added
- Connect to LM Studio to rename files with local AI models running on your computer.
- Use OpenRouter with your own API key for access to additional cloud models.
- Rename EPUB and FictionBook ebooks, including `.fb2` and `.fb2.zip` files.
- Restore built-in Smart Rename templates to their original settings.

### Improved
- Improved date detection and naming consistency across documents, images, media, and mixed file batches.
- Improved compound extension handling, AI setup feedback, file previews, and overall reliability.


## [3.8.10.0] - 2026-08-29

### Added
- A new Created Time Naming Block can include the original file creation time in reusable naming templates.

### Improved
- AI Rename now produces more consistent names and metadata across images, PDFs, documents, spreadsheets, presentations, videos, audio, and design files.
- Batch analysis shows suggestions as they arrive and handles mixed file sets more reliably.
- Offline AI setup, remote Ollama connections, model recovery, and PDF analysis are more reliable and provide clearer guidance.
- Folder monitoring recovers more reliably when cloud-synced files or folders are temporarily unavailable.

### Fixed
- Canceling or clearing an AI Rename run no longer leaves stale analysis results.
- Metadata-based Naming Blocks now use available file details more consistently when AI analysis is not needed.


## [3.8.9.0] - 2026-08-21

### Improved
- Smart Metadata updates and Undo are safer, protecting files changed after a rename and preserving existing metadata files.
- Ollama and Bring Your Own Key setup errors are clearer and include more actionable guidance.
- Technical address and API key fields no longer show irrelevant spell-check suggestions.

### Fixed
- Fixed launch failures after Store installation on PCs without a separately installed .NET 8 runtime.
- Improved checkout and license activation recovery after temporary connection issues.


## [3.8.8.0] - 2026-08-20

### Improved
- Batch Rename can now accept larger batches even when fewer free rename credits remain, with a clear Upgrade to PRO action instead of interrupting the rename flow.
- Reduced the Microsoft Store download size while keeping required Windows components installed automatically.

### Fixed
- Fixed an issue where the Include subfolders option in folder monitoring could revert or fail to save during quick changes.


## [3.8.7.0] - 2026-08-18

### Improved
- Smart Metadata now adapts to each file format and generates descriptions and tags only when they can be saved safely.
- Folder monitoring now uses every remaining free rename credit and makes it clearer when an upgrade is needed.
- Generated names preserve valid punctuation, apostrophes, acronyms, and case formatting more reliably.

### Fixed
- Added clearer feedback when an AI content filter blocks a file, and fixed a template icon fallback on Windows 10.


## [3.8.6.0] - 2026-08-17

### Added
- PDFs can now be sent directly to supported Bring Your Own Key providers for richer analysis while keeping visual previews.

### Improved
- Custom AI Blocks are easier to read and edit with better-sized menus and controls.
- AI Rename stays more responsive during network changes, slow file access, and preference updates.

### Fixed
- Fixed occasional UI stalls when opening previews, restoring the window, playing the completion sound, or updating AI Rename settings.

## [3.8.5.0] - 2026-08-16

### Improved
- Batch AI renames and selected suggestion updates now run faster, especially for larger sets of files.
- Free-credit limits are clearer: Zush shows the upgrade screen immediately when no credits remain and after the last credit is used.
- The usage ring now animates as credits change, and AI mode and template controls keep their state more reliably.

### Fixed
- Canceling AI Rename now stops analysis and clears the current list.
- Fixed startup-to-tray state, notification sound preferences, and Windows 10 visual fallbacks.
- Improved reliability for monitored folders, file metadata, and temporary network failures.


## [3.8.4.0] - 2026-08-14

### Improved
- Zush now includes the required app runtimes, so a separate Microsoft .NET Desktop Runtime installation is no longer needed.
- Improved startup responsiveness, file previews, and monitored folders on slow or temporarily unavailable drives.
- Offline AI with Ollama now detects models more reliably, validates image support, retries incomplete responses, and shows clearer setup errors.

### Fixed
- Fixed launch failures on some Windows 10 PCs.
- Restored notifications when newer Windows notification services are unavailable.
- Fixed intermittent stalls and stale status updates during Offline AI setup and folder monitoring.


## [3.8.3.0] - 2026-08-12

### Improved
- Improved reliability when monitoring and renaming PDFs, including files on network and removable drives.
- Made large rename queues and temporarily unavailable files more resilient.

### Fixed
- Fixed an issue where cleared batch items could start regenerating again.


## [3.8.2.0] - 2026-08-08

### Improved
- Batch Rename now handles unchanged and capitalization-only names more reliably, including correct credit use and undo history.
- Amounts in invoices and documents are recognized more consistently across regional number formats.
- AI mode setup and provider selection states are clearer and more reliable.


## [3.8.1.0] - 2026-08-08

### Improved
- Monitored folders now reconnect automatically after a drive or folder becomes available again, and Zush catches up recent files created while monitoring was paused.
- Custom AI Blocks now preserve the exact formatting requested in their instructions.
- Monitoring warnings and unavailable-folder states are clearer and display better in narrow windows.


## [3.8.0.0] - 2026-08-06

### Added
- Choose Cloud AI, your own provider key, or Offline AI during the new AI Setup experience.
- Install or start Ollama from Zush and download the recommended local model with live progress.

### Improved
- BYOK, Offline AI, Smart Rename templates, Naming Blocks, and custom prompts are now available on the Free plan; PRO removes rename limits across all AI modes.
- More reliable file-ready detection, CSV and TSV handling, legacy Office document analysis, filename validation, and credit synchronization after successful renames.
- Refined onboarding, AI mode settings, and PRO screens for a clearer setup and upgrade experience.


## [3.7.0.0] - 2026-07-28

### Added
- Turkish interface language.

### Improved
- The template picker now opens with Smart Rename and your recently used templates, with the full catalog one click away under "All templates".
- Each template row shows a filename example on hover, and the edit action names the template it will open.
- Large batch renames and undo no longer freeze the window while files are moved on disk.
- Refreshed the PRO plan cards with clearer wording about unlimited cloud renames and using your own AI provider key.

### Changed
- Hindi is no longer offered as an interface language or as a filename output language.

### Fixed
- Closing Zush no longer crashes or leaves the app running in the background.
- Removed false "not responding" reports after waking the computer from sleep.
- More reliable checkout when the built-in browser component is unavailable, with a cleaner fallback to your default browser.


## [3.6.0.0] - 2026-07-22

### Added
- Select multiple AI Rename results to update their names, regenerate suggestions, or remove them together

### Improved
- Clearer guidance when a batch is larger than the available free credits, with remaining files ready to continue after upgrading
- Refreshed PRO, Bring Your Own Key, and Offline plan details
- Remaining free renames are now visible at a glance
- More reliable checkout with automatic retry and a browser fallback

### Fixed
- Selected files now stay checked while their names are regenerated


## [3.5.3.0] - 2026-07-21

### Fixed

- Fixed a crash when creating or editing Custom AI Blocks from the template editor.
- Improved error handling when opening checkout and activating Zush PRO.


## [3.5.2.0] - 2026-07-19

### Fixed
- Naming blocks now stay perfectly synchronized between AI Rename and template settings when adding, removing, or reordering blocks.

### Improved
- Improved reliability and feedback around unexpected app errors and Windows startup settings.


## [3.5.1.0] - 2026-07-13

### Fixed
- Kept template edits synchronized between Templates and AI Rename, including naming blocks, output language, metadata options, and custom instructions.
- Prevented template-specific changes from overwriting Smart Rename settings.

### Improved
- Improved Naming Blocks search with expanded matching groups and a clearer empty state.

## [3.5.0.0] - 2026-07-12

### Added
- Create reusable Custom AI Blocks that extract client names, brands, invoice fields, case numbers, and other details from file content.
- Build filenames in the redesigned Naming Blocks editor with search, drag-and-drop ordering, separators, and formatting controls.

### Improved
- Refined Smart Rename templates and batch rename controls for a clearer review workflow.
- Improved reliability and feedback across Cloud AI, BYOK, and Offline AI.
- Improved music sidecar metadata handling for structured naming templates.


## [3.4.2.0] - 2026-07-05
### Improved
- Improved stability when opening Zush from activation links and returning from checkout.
- Made drag and drop more reliable for files and folders from different Windows sources.
- Improved folder monitoring reliability and reduced duplicate background work.
- Improved performance and responsiveness when working with larger rename histories and statistics.
- Updated app dependencies for security and reliability.


## [3.4.1.0] - 2026-06-30

### Fixed
- Fixed a startup issue that could prevent Zush from opening correctly for some existing Windows users.


## [3.4.0.0] - 2026-06-30
### Improved
- Automatic output language now follows your Windows language when set to Auto, while keeping explicit language choices saved in templates.
- AI Rename batches can now accept more files before renaming, with clearer drag-and-drop prompts and remaining-slot handling.
- Completed batches keep the workspace cleaner by hiding the add-files action after all files are renamed.


## [3.3.3.0] - 2026-06-28
### Improved
- PDF renaming now uses richer document context for more specific suggested names.
- File previews stay stable after renaming, including RAW photo workflows.
- RAW photo rename handling is safer and avoids unnecessary metadata rewrites.
- File and folder picker reliability has been improved on Windows.


## [3.3.2.0] - 2026-06-26
### Fixed
- Improved reliability when reopening Zush from a shortcut while it is already running.
- Made drag-and-drop file handling more resilient.
- Improved stability for folder monitoring and batch analysis.

### Changed
- Added subtle themed borders around file previews in AI Rename and Activity.


## [3.3.1.0] - 2026-06-23

### Fixed
- Fixed folder monitoring so files inside newly moved folders are detected reliably.
- Reduced duplicate monitoring work when existing watched folders change.
- Fixed a dialog crash that could happen when editing templates.
- Preserved custom text blocks in naming patterns when changing case style.

### Improved
- Added a global Zush sounds preference across all supported interface languages.
- Matched naming case style menu labels with the macOS app.


## [3.3.0.0] - 2026-06-21
### Added
- Added automatic output language matching so AI rename suggestions can follow the primary language of file contents.
- Added a Preferences toggle for the rename-complete success sound.

### Improved
- Updated Cloud AI and BYOK model defaults for current provider compatibility.
- Improved activation link recovery with clearer messages for used or expired links.
- Made folder monitoring catch-up more resilient around inaccessible folders and unsupported files.


## [3.2.3.0] - 2026-06-08

### Improved
- Improved AI Rename activity reporting.
- Reduced background work during batch rename.
- Improved batch rename reliability for larger rename sessions.


## [3.2.2.0] - 2026-06-07
### Improved
- AI Rename now records richer workflow events for file selection, analysis, and rename completion so issues can be diagnosed more accurately.
- Cloud, local metadata, and PRO rename paths now report workflow progress consistently without double-counting completed renames.
- Usage metrics keep file names and file paths out of event metadata.


## [3.2.1.0] - 2026-06-03
### Fixed
- Long BYOK provider keys no longer push action buttons outside the AI Setup card


## [3.2.0.0] - 2026-06-02
### Improved
- BYOK and Offline AI setup now show clearer model status, defaults, and provider diagnostics.
- Batch rename application is faster, with fixed elapsed timing and smoother progress updates.
- Free rename usage and PRO state now stay accurate after rename credit consumption.
- Fixed first-run folder monitoring defaults, preview fill mode, and Naming Blocks reset badge layout.

## [3.1.0.0] - 2026-05-26
### Improved
- Added broader design-file support, including PSD and Adobe Illustrator files.
- Improved previews and AI Rename handling for SVG, images, audio, video, documents, and batch workflows.
- Made provider errors clearer when cloud or local AI setup needs attention.
- Refined bundled templates and Store listing text across supported languages.


## [3.0.0.0] - 2026-05-24
### Added
- Added Smart Rename templates for common workflows like invoices, screenshots, documents, and media
- Added a naming blocks editor with detected fields, custom formatting, separators, and reusable presets
- Added a Statistics tab with rename activity totals and recent processing insights
- Added local Offline AI setup and BYOK cloud provider controls inside the Windows app
- Added broader analysis coverage for 98 supported file extensions, including audio, video, documents, spreadsheets, presentations, images, RAW files, subtitles, and text formats

### Improved
- Redesigned the Windows interface for closer parity with the latest Zush experience
- Improved Batch Rename progress, skipped-file summaries, retry behavior, and editable suggested names
- Improved document, PDF, video, audio, and image analysis inputs for more useful file names
- Improved PRO checkout, activation recovery, and subscription management
- Improved localized UI coverage across supported Store languages

### Fixed
- Fixed template restore, locked-template indicators, and naming block menu state
- Fixed batch rename elapsed timers and progress updates during long analysis runs
- Fixed Paddle checkout error handling before and after the checkout view loads


## [2.0.0] - 2026-05-11
### Added
- Expanded AI analysis support to 90+ image, document, spreadsheet, subtitle, RAW, and video formats
- Added video preview frames and subtitle context for smarter video file names
- Added per-format monitoring controls so watched folders can focus on the file types you actually want renamed
- Added Windows notifications for monitoring, hotkey rename completion, paused states, and setup issues

### Improved
- Refined Cloud/BYOK and Offline AI setup with clearer Ollama status, model refresh, and configuration prompts
- Improved image, PDF, document, spreadsheet, and RAW preview payloads for more accurate AI naming
- Completed localized Windows UI coverage across supported Store languages
- Polished drag and drop, quick rename, queue status, and metadata handling for closer macOS parity

### Fixed
- Pauses monitoring on provider quota, billing, model, or API key failures instead of repeatedly retrying doomed batches
- Fixed hotkey completion notifications when selected files are skipped or already processed
- Fixed Microsoft Store resource metadata for localized app names and Chinese Simplified package language
- Improved fallback behavior for unsupported previews and failed file analysis batches

## [1.2.1] - 2026-05-06
### Fixed
- Blocked Regenerate name and Retry analysis when a free account has reached its AI batch rename limit
- Kept existing analyzed names intact when a regenerate action is blocked by the usage limit
- Widened the checkout recovery dialog so the Still waiting message fits cleanly
- Fine-tuned rename result arrow alignment in AI Rename and Activity


## [1.2.0] - 2026-05-04
### Added
- German, French, Portuguese, Spanish, Dutch, Italian, Japanese, Korean, Chinese, and Hindi app localization
- Refreshed app icon assets

### Improved
- AI document analysis inputs
- Localized Windows UI parity

### Fixed
- Interface language now persists on shutdown
- Localization placeholders are now honored


## [1.1.0] - 2026-04-29
### Added
- Offline AI mode with local Ollama analysis
- Cloud and Local AI settings with model selection, refresh, and connection tests
- AI content reporting for generated file names

### Improved
- BYOK provider keys are validated by the backend and stored only on this Windows device
- Cloud AI privacy copy clarifies when selected previews and text are sent to the chosen AI provider
- PDF and document analysis now uses sampled preview pages for better payloads
- Monitoring can continue without internet when Offline AI mode is enabled

### Fixed
- Activation, analysis, BYOK, and billing portal flows now use device-authenticated backend calls
- Billing portal links can be opened or sent by email for authenticated devices


## [1.0.2] - 2026-04-25
### Added
- Automated Windows Store release flow that reads the live Store version, builds `.msixupload` packages, publishes GitHub releases, updates the Windows changelog, and submits the Store update.
- Purchase activation link in the PRO dialog for smoother checkout recovery.

### Improved
- App version display now reads from the packaged app version.
- PRO status refreshes after checkout, and upgrade actions stay hidden until license status finishes loading.

### Fixed
- Test assets now resolve from repo-relative paths for more reliable local and CI runs.


## [1.0.1] - 2026-04-24

### Added
- Initial Microsoft Store release of Zush for Windows
- AI-powered file renaming for images, PDFs, and supported documents
- Batch rename, folder monitoring, quick rename shortcut, and undo history
- Custom naming patterns, smart metadata, and BYOK support

## [1.0.0] - 2026-04-23

### Added
- First Windows Store build prepared for certification
- Store packaging, signing, and Microsoft Store identity setup
