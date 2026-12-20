import { getLocalizedPath, isLocalizedRoute, type Locale } from '@/i18n/config';
import { AI_FILE_ORGANIZER_LOCALIZED } from '@/i18n/aiFileOrganizerLocalized';
import { RENAME_VIDEOS_LOCALIZED } from '@/i18n/renameVideosLocalized';

export interface LandingWorkflow {
  heading: string;
  answer: string;
  steps: string[];
  example?: { before: string; after: string; caption: string };
  setupOptions?: Array<{ title: string; instructions: string; href: string; label: string }>;
  image?: { src: string; alt: string; caption: string; width?: number; height?: number };
  limit: string;
  links: Array<{ href: string; label: string }>;
}

const workflows: Record<string, LandingWorkflow> = {
  '/rename-pdf-with-ai': {
    heading: 'Rename PDFs by title, author, or document date',
    answer: 'Zush suggests PDF filenames from document content. For papers, choose author, year, and title; for invoices, vendor, invoice date, and number. It reads available text or analyzes scanned pages with AI vision, then shows the proposed names for review.',
    steps: [
      'Start with copies of a few representative PDFs. Choose one document type and save the fields you need in a Template. If you only need a shared prefix or numbered sequence, use your file manager’s batch rename tools.',
      'Compare each suggestion with the document. Check the paper title rather than a running header, publication year rather than download year, and invoice date rather than due date. Correct uncertain fields and omit information that is missing.',
      'Apply the reviewed names, open a few files, and check rename history. Enable folder monitoring only after the Template works on typical files and difficult scans.',
    ],
    example: { before: 'download (7).pdf', after: '2026_Acme_Annual-Report.pdf', caption: 'Illustrative pattern: verified year + organization + document title. This is a naming example, not an extraction benchmark.' },
    limit: 'AI can misread a scan or choose the wrong date. PDF metadata may also be missing or inaccurate. Renaming does not add an OCR text layer, split a combined PDF, or maintain a citation library. Test copies before renaming files linked from other apps.',
    links: [{ href: '/blog/rename-pdf-files-automatically', label: 'Set up a repeatable PDF intake workflow' }, { href: '/rename-invoices-with-ai', label: 'Choose invoice naming fields' }, { href: '/offline-ai-file-renamer', label: 'Configure local PDF analysis' }],
  },
  '/rename-invoices-with-ai': {
    heading: 'Build an invoice filename you can verify',
    answer: 'Zush suggests invoice filenames from the document date, vendor, and invoice number. Use the printed invoice date rather than the download date, keep the invoice number as issued, and review each field before applying the batch.',
    steps: [
      'Copy a small sample of digital PDFs and scans into an intake folder. In Templates, combine Detected Date, Vendor, and Invoice Number; add Amount only if it helps your filing workflow.',
      'Compare the preview with each invoice. Check invoice date versus due date, supplier versus customer, and total versus tax. Correct uncertain fields and keep missing numbers out of the name.',
      'Apply the reviewed names and test rename history. Assign the Template to folder monitoring only after checking a sample of new arrivals, including credit notes and invoices without numbers.',
    ],
    example: { before: 'download (7).pdf', after: '2026-06-12_Acme-Supply_INV-10234.pdf', caption: 'Illustrative naming pattern: verified invoice date + vendor + invoice number. This is a template example, not a measured extraction result.' },
    limit: 'Renaming does not enter an invoice into accounting software, verify an amount, or detect duplicate payments. Unreadable scans and missing fields still need review. For local analysis, configure and test a compatible local AI mode first.',
    links: [{ href: '/docs/templates/invoices', label: 'Build the invoice Template' }, { href: '/blog/invoice-file-naming-convention', label: 'Choose invoice fields and separators' }, { href: '/offline-ai-file-renamer', label: 'Set up local invoice analysis' }],
  },
  '/batch-rename-files': {
    heading: 'Review a mixed batch before changing filenames',
    answer: 'Zush gives each file its own content-based name while applying one naming convention to the batch. Use it for mixed screenshots, photos, and documents; a simple prefix or numbered sequence may only need your file manager’s rename tools.',
    steps: [
      'Add a small, representative selection of files. Choose the AI mode and a Template with the fields your folder needs.',
      'Generate suggestions and review the whole list. Check missing dates, weak descriptions, duplicate names, and file extensions.',
      'Apply the reviewed batch, open a few renamed files, and check rename history before processing a larger archive.',
    ],
    example: { before: 'Screenshot.png', after: 'Acme_Checkout-Error.png', caption: 'Illustrative pattern: known project prefix + description from the screenshot. Verify the project and description before applying.' },
    limit: 'A consistent pattern does not guarantee correct AI fields. Linked project files can depend on their original names; test copies first and keep a backup.',
    links: [{ href: '/docs/batch-rename-files', label: 'Batch preview and rename steps' }, { href: '/blog/how-to-safely-batch-rename-files', label: 'Check and undo a batch rename' }],
  },
  '/ai-file-organizer': {
    heading: 'Organize a folder in three passes: name, file, automate',
    answer: 'An organizer is more than a mover. Zush first gives every file a searchable name from its content, then optionally files it into folders, then keeps the folder in order as new files arrive. Pick how far to go; you review names and folders before anything changes.',
    setupOptions: [
      { title: 'Rename in place', instructions: 'Keep Sort off. Files stay in their folder and get names built from content, dates, and your Naming Blocks.', href: '/batch-rename-files', label: 'Batch rename files with AI' },
      { title: 'Rename and sort', instructions: 'Turn on Sort. Auto groups files by content, or Folder rules describe the folders, including nested ones such as year and month.', href: '/ai-file-sorter', label: 'Write AI file sorter rules' },
      { title: 'Organize new files', instructions: 'Assign the Template to folder monitoring. New files in Downloads or a scanner folder are named, and sorted if the Template sorts.', href: '/docs/folder-monitoring', label: 'Set up folder monitoring' },
    ],
    steps: [
      'Choose one Downloads or client folder and decide which details you will search for later, such as project, document type, and date. Save those fields as a Template.',
      'Turn on Sort. Leave Folder rules empty for Auto, or describe the grouping, such as “Group invoices by company and receipts by month.” Choose a destination or keep the original folder.',
      'Review the proposed names and folders, then apply. After the result is reliable, assign the Template to folder monitoring so new files are named and sorted as they arrive.',
    ],
    example: { before: 'Downloads/document.pdf', after: 'Clients/Acme/Acme_Service-Agreement.pdf', caption: 'Illustrative path: Clients is the chosen destination, Acme is the folder AI proposed from a rule such as “Group client documents by company.” Review every proposed folder before applying.' },
    image: {
      src: '/images/showcase/macos/folder-sorting-light.webp',
      alt: 'Zush for Mac showing a batch of renamed files grouped into suggested folders before the changes are applied.',
      caption: 'Zush for Mac: proposed filenames grouped by suggested folder. Nothing moves until you apply the batch.',
    },
    limit: 'AI folder sorting moves files, so test on a copy first and keep it off for folders other apps reference by path. Zush clears exact copies of a file when duplicate detection is on, but it does not compare files that merely look alike, clean up disk space, or replace a document-management system. Undo restores the original name and folder.',
    links: [{ href: '/ai-file-sorter', label: 'AI file sorter with your own folder rules' }, { href: '/docs/folder-sorting', label: 'Folder sorting documentation' }, { href: '/docs/folder-monitoring', label: 'Set up folder monitoring' }],
  },
  '/mcp': {
    heading: 'Connect your assistant in one click',
    answer: 'Zush writes the MCP connection into the assistant\'s settings for you, so you never open a JSON or TOML file. After a restart, the assistant can ask Zush to read files, propose names and folders, and apply or undo the result when you tell it to.',
    steps: [
      'Open the assistant once, then open Zush and click MCP in the sidebar. Under AI assistants, click Connect next to Claude Desktop, Claude Code CLI, ChatGPT (Codex), Antigravity or Gemini CLI. Allow access to the settings file or folder if your Mac asks.',
      'Quit and reopen the assistant and start a new chat. Send “Ask Zush which plan I\'m on and how many files I can rename right now.” A reply with your plan means it is connected, and the check uses no rename credits.',
      'Put copies of two files in a test folder and ask: “Use Zush to suggest names for the documents in the Zush Test folder in Downloads. Show me the old and new names side by side and wait for my approval.” Then reply “Apply these changes in Zush” or “Undo that change in Zush.”',
    ],
    image: {
      src: '/images/showcase/macos/mcp-light.webp',
      alt: 'The MCP screen in Zush for Mac with the Zush MCP switch, Connect buttons for Claude Desktop, Claude Code CLI, ChatGPT (Codex), Antigravity and Gemini CLI, and example prompts.',
      caption: 'The MCP screen in Zush for Mac. A green dot next to MCP shows the server is running.',
    },
    limit: 'Zush applies changes as soon as the assistant requests them, so ask for a preview and approve it in chat. Keep Zush open on the same computer as the assistant. On Windows, use the full path of a local folder if Downloads is redirected.',
    links: [{ href: '/docs/mcp', label: 'MCP setup docs and troubleshooting' }, { href: '/blog/claude-desktop-mcp-file-renamer', label: 'Claude Desktop MCP guide' }, { href: '/blog/codex-mcp-rename-files', label: 'Codex MCP guide' }, { href: '/blog/rename-files-with-ai-assistant-mcp', label: 'Prompts for renaming and sorting from chat' }],
  },
  '/ai-file-sorter': {
    heading: 'Describe your folders once, then let Zush file everything',
    answer: 'Zush sorts by what a file contains, not by its extension. Write Folder rules the way you would brief an assistant, or leave them empty for Auto. Rules can create nested folders, such as year and then month. Zush analyzes each file, proposes a filename and a folder, and waits for your review before anything moves.',
    steps: [
      'Open AI Rename, choose a Template for the filenames, and pick a destination with the folder control below the Naming Blocks. Keep the original location if the folders should be created next to the files.',
      'Turn on Sort. Write a rule such as “Group invoices by company and receipts by month, name month folders YYYY-MM,” or leave Folder rules empty for Auto. Zush files into suitable folders you already have; turn on Existing folders only if it should not create new ones.',
      'Add a small batch, review the proposed names and groups, rename a folder or move a file if needed, then apply. Save the setup in a Template and assign it to Monitor to sort new files automatically.',
    ],
    example: { before: 'Downloads/scan_0042.pdf', after: 'Finance/Acme Supply/2026-06-12 – Invoice 10234.pdf', caption: 'Illustrative result: Finance is the destination, Acme Supply is a company folder from the rule “Group invoices by company,” and the filename comes from the Template.' },
    image: {
      src: '/images/showcase/macos/folder-rules-light.webp',
      alt: 'The Folder rules editor in Zush with plain-language grouping instructions and example prompts.',
      caption: 'Folder rules accept up to 5,000 characters of plain-language instructions. Leave the field empty to use Auto.',
    },
    limit: 'Folder sorting moves files, so test on a copy first and keep it off for folders that other apps reference by path. Rules work best when the answer is visible in the file, such as a company name, date, or subject. Files that fit no folder are renamed without being grouped.',
    links: [{ href: '/ai-file-organizer', label: 'AI file organizer workflow: name, sort, and monitor' }, { href: '/blog/ai-folder-sorting-prompts', label: '30 folder sorting prompts to copy' }, { href: '/docs/folder-sorting', label: 'Folder sorting documentation' }, { href: '/blog/sort-files-into-folders-with-ai-windows', label: 'Step-by-step on Windows' }],
  },
  '/offline-ai-file-renamer': {
    heading: 'Set up Zush for offline file renaming',
    answer: 'Use the same Templates, preview, and Rename History while a model on your computer analyzes supported files. Prepare the model while online, then test a small batch before taking the workflow offline.',
    steps: [
      'Install Zush and LM Studio or Ollama, then download a compatible vision-capable model. Check its memory and disk requirements; there is no single hardware minimum that fits every model.',
      'Start the model server. In Zush Settings → AI Modes, choose LM Studio or Ollama, select the installed model, and run Test. Use the loopback endpoint so analysis stays on this computer.',
      'Add copies of a few screenshots, photos, or document previews. Review the suggested titles, apply selected names, and test Rename History. Verify the same small workflow without a network connection before relying on it offline.',
    ],
    setupOptions: [
      { title: 'Zush with LM Studio', instructions: 'Download and load a vision-capable model. In LM Studio, open Developer and start the local server. In Zush AI Modes, select LM Studio, confirm http://127.0.0.1:1234, refresh the model list, select the model, and run Test.', href: '/docs/lm-studio', label: 'Follow the LM Studio setup' },
      { title: 'Zush with Ollama', instructions: 'Install Ollama and download a vision-capable model. Start Ollama, then select it in Zush AI Modes. Confirm http://127.0.0.1:11434, refresh the installed models, select your model, and run Test.', href: '/docs/offline-ai', label: 'Follow the Ollama setup' },
    ],
    image: {
      src: '/images/showcase/macos/lm-studio-light.webp',
      alt: 'Zush AI Modes on Mac with LM Studio selected, the local host 127.0.0.1:1234, a selected model, and a successful connection test.',
      caption: 'Existing Mac product screenshot: LM Studio is selected and the connection test reports success. The model shown is an example configuration, not a required model or an offline performance benchmark.',
    },
    example: { before: 'scan_0042.pdf', after: 'Northstar_Invoice-1042.pdf', caption: 'Illustrative naming pattern: supplier + invoice number. Check every identifier against the scan. This example is not a measured local-model result.' },
    limit: 'FREE includes 50 renames shared across all four AI modes; PRO removes the app limit. Model downloads and app updates require internet. Speed and supported analysis depend on the model, file type, and hardware. BYOK uses a cloud provider, and a remote model-server URL is not on-device processing. Zush does not silently switch to cloud analysis while a local mode is selected.',
    links: [{ href: '/docs/undo-history', label: 'Review and undo an applied batch' }, { href: '/blog/rename-files-with-ai-free', label: 'Try your first 50 renames free' }, { href: '/docs/privacy-security', label: 'Understand processing and privacy' }],
  },
  '/rename-scanned-documents': {
    heading: 'Turn scanner output into names you can verify',
    answer: 'Zush uses AI vision to suggest names from image-only scans without requiring a separate OCR pass. Start with the folder where your scanner saves PDFs or images, then choose document type, sender, and document date as naming fields.',
    steps: [
      'Find the folder where your scanner saves files and copy a few scans into a test folder: a clear page, a multi-page document, and a poor-quality sample.',
      'Add the test scans to Zush and choose an AI mode that supports image analysis. Zush reads each page image, so the PDFs do not need an OCR text layer.',
      'Build a Template from the fields you search by, such as document date, sender, and document type.',
      'Compare every proposed name with the scan. Check that the date is the one printed on the document and not the scan date; correct or set aside unreadable identifiers.',
      'Apply the reviewed names and check rename history. Once the Template holds up on newly arriving scans, assign it to folder monitoring so each new scan is named as it lands.',
    ],
    image: {
      src: '/images/landing/scans/zush-windows-scanned-pdf-names.webp',
      width: 1920,
      height: 783,
      alt: 'Zush for Windows listing four scanned PDFs, such as scan0001.pdf and doc04512320261113.pdf, each with a proposed descriptive name like Riverside Energy Co Electricity Statement October 2026.',
      caption: 'Zush for Windows with four image-only scanned PDFs from our test set and the names it proposed. Nothing is renamed until you apply the batch.',
    },
    example: { before: 'Scan0001.pdf', after: '2026-09-01_Acme_Statement.pdf', caption: 'Illustrative pattern: verified document date + sender + document type. The scan itself is unchanged.' },
    limit: 'Blurred text, handwriting, and conflicting dates can produce plausible but incorrect suggestions. Renaming a scan does not add a searchable OCR text layer to the PDF.',
    links: [{ href: '/blog/rename-scanned-documents-automatically', label: 'Compare scanner settings, OCR rules, and AI' }, { href: '/docs/folder-monitoring', label: 'Configure the scanner intake folder' }],
  },
};

const documents: Record<Locale, LandingWorkflow> = {
  en: {
    heading: 'Name documents and ebooks from the fields that matter',
    answer: 'Zush reads supported document content to suggest names for Word files, spreadsheets, presentations, and ebooks. Choose fields for the job: client and subject for a proposal, reporting period for a spreadsheet, or author and title for a book.',
    steps: ['Start with a small folder of copies and choose a Template for that document type.', 'Generate names, then verify clients, dates, versions, authors, and titles against the source. Leave missing details out instead of accepting a guess.', 'Review duplicate names and extensions, apply the batch, and test rename history before processing the archive.'],
    example: { before: 'Document1.docx', after: 'Acme_Project-Proposal.docx', caption: 'Illustrative filename: verified client + document purpose. The document contents stay unchanged.' },
    limit: 'A workbook can cover several topics, and an ebook can have incomplete metadata. Review uncertain results individually. Documents linked from other projects may depend on their original filenames.',
    links: [{ href: '/blog/ai-document-renamer-guide', label: 'Choose and verify document naming fields' }, { href: '/blog/batch-rename-epub-fb2-files', label: 'Name EPUB and FB2 books by author and title' }],
  },
  de: {
    heading: 'Dokumente und E-Books nach passenden Angaben benennen',
    answer: 'Zush liest unterstützte Dokumentinhalte und schlägt Namen für Word-Dateien, Tabellen, Präsentationen und E-Books vor. Wähle Kunde und Thema für Angebote, den Berichtszeitraum für Tabellen oder Autor und Titel für Bücher.',
    steps: ['Beginne mit wenigen Dateikopien und einer Vorlage für den Dokumenttyp.', 'Prüfe Kunden, Daten, Versionen, Autoren und Titel anhand der Originale. Lass fehlende Angaben weg, statt eine Vermutung zu übernehmen.', 'Prüfe doppelte Namen und Dateiendungen, wende den Stapel an und teste den Umbenennungsverlauf vor dem gesamten Archiv.'],
    example: { before: 'Dokument1.docx', after: 'Acme_Projektangebot.docx', caption: 'Namensbeispiel: geprüfter Kunde + Dokumentzweck. Der Dokumentinhalt bleibt unverändert.' },
    limit: 'Tabellen können mehrere Themen enthalten; Buchmetadaten können fehlen. Prüfe unklare Ergebnisse einzeln. Verknüpfte Dokumente können auf ihre bisherigen Dateinamen angewiesen sein.',
    links: [{ href: '/blog/ai-document-renamer-guide', label: 'Namensfelder auswählen und prüfen (Englisch)' }],
  },
  fr: {
    heading: 'Nommer documents et livres avec les bonnes informations',
    answer: 'Zush lit le contenu des documents pris en charge pour proposer des noms aux fichiers Word, tableaux, présentations et livres numériques. Choisissez le client et le sujet pour une proposition, la période pour un tableau, ou l’auteur et le titre pour un livre.',
    steps: ['Commencez par quelques copies et un modèle adapté au type de document.', 'Vérifiez clients, dates, versions, auteurs et titres dans les originaux. Omettez les informations manquantes plutôt que d’accepter une supposition.', 'Vérifiez les doublons de noms et les extensions, appliquez le lot, puis testez l’historique de renommage avant de traiter les archives.'],
    example: { before: 'Document1.docx', after: 'Acme_Proposition-Projet.docx', caption: 'Exemple de nom : client vérifié + objet du document. Le contenu reste inchangé.' },
    limit: 'Un classeur peut couvrir plusieurs sujets et les métadonnées d’un livre peuvent être incomplètes. Vérifiez les cas ambigus. Les documents liés à un projet peuvent dépendre de leur ancien nom.',
    links: [{ href: '/blog/ai-document-renamer-guide', label: 'Choisir et vérifier les champs du nom (anglais)' }],
  },
  es: {
    heading: 'Nombra documentos y libros con los datos adecuados',
    answer: 'Zush lee el contenido compatible para proponer nombres a archivos de Word, hojas de cálculo, presentaciones y libros electrónicos. Elige cliente y tema para propuestas, periodo para hojas de cálculo, o autor y título para libros.',
    steps: ['Empieza con unas copias y una plantilla para ese tipo de documento.', 'Comprueba clientes, fechas, versiones, autores y títulos en los originales. Omite los datos que faltan en lugar de aceptar una suposición.', 'Revisa nombres duplicados y extensiones, aplica el lote y prueba el historial de renombrado antes de procesar el archivo completo.'],
    example: { before: 'Documento1.docx', after: 'Acme_Propuesta-Proyecto.docx', caption: 'Ejemplo de nombre: cliente verificado + finalidad del documento. El contenido no cambia.' },
    limit: 'Una hoja de cálculo puede abarcar varios temas y los metadatos de un libro pueden estar incompletos. Revisa los casos dudosos. Los documentos enlazados a proyectos pueden depender de sus nombres originales.',
    links: [{ href: '/blog/ai-document-renamer-guide', label: 'Elegir y verificar los campos del nombre (inglés)' }],
  },
  'pt-br': {
    heading: 'Nomeie documentos e livros com os campos certos',
    answer: 'O Zush lê o conteúdo compatível para sugerir nomes a arquivos Word, planilhas, apresentações e ebooks. Escolha cliente e assunto para propostas, período para planilhas ou autor e título para livros.',
    steps: ['Comece com algumas cópias e um modelo para esse tipo de documento.', 'Confira clientes, datas, versões, autores e títulos nos originais. Omita os dados ausentes em vez de aceitar uma suposição.', 'Revise nomes duplicados e extensões, aplique o lote e teste o histórico de renomeação antes de processar todo o acervo.'],
    example: { before: 'Documento1.docx', after: 'Acme_Proposta-Projeto.docx', caption: 'Exemplo de nome: cliente verificado + finalidade do documento. O conteúdo permanece igual.' },
    limit: 'Uma planilha pode tratar de vários assuntos e os metadados de um livro podem estar incompletos. Revise os casos incertos. Documentos vinculados a projetos podem depender dos nomes originais.',
    links: [{ href: '/blog/ai-document-renamer-guide', label: 'Escolher e conferir os campos do nome (inglês)' }],
  },
  it: {
    heading: 'Nomina documenti ed ebook con i dati utili',
    answer: 'Zush legge i contenuti supportati per suggerire nomi a file Word, fogli di calcolo, presentazioni ed ebook. Scegli cliente e argomento per le proposte, periodo per i fogli di calcolo oppure autore e titolo per i libri.',
    steps: ['Inizia con alcune copie e un modello adatto al tipo di documento.', 'Verifica clienti, date, versioni, autori e titoli negli originali. Ometti i dati mancanti invece di accettare una supposizione.', 'Controlla nomi duplicati ed estensioni, applica il lotto e prova la cronologia delle rinomine prima di elaborare l’intero archivio.'],
    example: { before: 'Documento1.docx', after: 'Acme_Proposta-Progetto.docx', caption: 'Esempio di nome: cliente verificato + scopo del documento. Il contenuto resta invariato.' },
    limit: 'Un foglio di calcolo può coprire più argomenti e i metadati di un libro possono essere incompleti. Verifica i casi dubbi. I documenti collegati a progetti possono dipendere dai nomi originali.',
    links: [{ href: '/blog/ai-document-renamer-guide', label: 'Scegliere e verificare i campi del nome (inglese)' }],
  },
  nl: {
    heading: 'Geef documenten en ebooks namen met de juiste gegevens',
    answer: 'Zush leest ondersteunde inhoud en stelt namen voor Word-bestanden, spreadsheets, presentaties en ebooks voor. Kies klant en onderwerp voor voorstellen, verslagperiode voor spreadsheets of auteur en titel voor boeken.',
    steps: ['Begin met enkele kopieën en een sjabloon voor het documenttype.', 'Controleer klanten, datums, versies, auteurs en titels in de originelen. Laat ontbrekende gegevens weg in plaats van een gok te accepteren.', 'Controleer dubbele namen en extensies, pas de batch toe en test de hernoemgeschiedenis voordat je het hele archief verwerkt.'],
    example: { before: 'Document1.docx', after: 'Acme_Projectvoorstel.docx', caption: 'Voorbeeldnaam: gecontroleerde klant + documentdoel. De inhoud blijft ongewijzigd.' },
    limit: 'Een werkmap kan meerdere onderwerpen bevatten en boekmetadata kunnen onvolledig zijn. Controleer twijfelgevallen apart. Gekoppelde documenten kunnen afhankelijk zijn van hun oorspronkelijke naam.',
    links: [{ href: '/blog/ai-document-renamer-guide', label: 'Naamvelden kiezen en controleren (Engels)' }],
  },
  tr: {
    heading: 'Belge ve e-kitapları gerekli bilgilerle adlandırın',
    answer: 'Zush, desteklenen içerikleri okuyarak Word dosyaları, tablolar, sunumlar ve e-kitaplar için ad önerir. Tekliflerde müşteri ve konuyu, tablolarda rapor dönemini, kitaplarda yazar ve başlığı seçin.',
    steps: ['Birkaç dosya kopyasıyla başlayın ve belge türüne uygun bir şablon seçin.', 'Müşteri, tarih, sürüm, yazar ve başlık bilgilerini asıllarıyla karşılaştırın. Eksik bilgilerin yerine tahminleri kabul etmeyin.', 'Yinelenen adları ve uzantıları kontrol edip toplu işlemi uygulayın. Tüm arşivi işlemeden önce yeniden adlandırma geçmişini deneyin.'],
    example: { before: 'Belge1.docx', after: 'Acme_Proje-Teklifi.docx', caption: 'Örnek ad: doğrulanmış müşteri + belgenin amacı. Belge içeriği değişmez.' },
    limit: 'Bir çalışma kitabı birden fazla konuyu kapsayabilir; kitap meta verileri eksik olabilir. Belirsiz sonuçları tek tek inceleyin. Projelere bağlı belgeler eski dosya adlarına ihtiyaç duyabilir.',
    links: [{ href: '/blog/ai-document-renamer-guide', label: 'Adlandırma alanlarını seçme ve doğrulama (İngilizce)' }],
  },
  ja: {
    heading: '必要な情報から文書や電子書籍に名前を付ける',
    answer: 'Zushは対応する文書の内容を読み取り、Wordファイル、表計算、プレゼンテーション、電子書籍の名前を提案します。提案書には顧客と件名、表計算には対象期間、書籍には著者とタイトルを選びます。',
    steps: ['少数のコピーから始め、文書の種類に合うテンプレートを選びます。', '顧客、日付、版、著者、タイトルを元の文書と照合します。不明な情報は推測を採用せず省きます。', '名前の重複と拡張子を確認して適用します。アーカイブ全体を処理する前に、名前の変更履歴から元に戻せることを試します。'],
    example: { before: '文書1.docx', after: 'Acme_プロジェクト提案書.docx', caption: '名前の例：確認済みの顧客名＋文書の目的。文書の内容は変わりません。' },
    limit: 'ブックには複数の主題が含まれ、書籍のメタデータが欠けている場合もあります。不確かな結果は個別に確認してください。他のプロジェクトから参照される文書は、元のファイル名に依存することがあります。',
    links: [{ href: '/blog/ai-document-renamer-guide', label: '名前に使う情報の選び方と確認方法（英語）' }],
  },
  ko: {
    heading: '필요한 정보로 문서와 전자책 이름 만들기',
    answer: 'Zush는 지원되는 문서 내용을 읽어 Word 파일, 스프레드시트, 프레젠테이션, 전자책의 이름을 제안합니다. 제안서에는 고객과 주제, 표에는 보고 기간, 책에는 저자와 제목을 선택하세요.',
    steps: ['소수의 복사본으로 시작하고 문서 유형에 맞는 템플릿을 선택하세요.', '고객, 날짜, 버전, 저자, 제목을 원본과 대조하세요. 누락된 정보는 추측을 받아들이지 말고 생략하세요.', '중복 이름과 확장자를 확인한 뒤 적용하세요. 전체 자료를 처리하기 전에 이름 변경 기록에서 복원되는지 테스트하세요.'],
    example: { before: '문서1.docx', after: 'Acme_프로젝트-제안서.docx', caption: '이름 예시: 확인한 고객명 + 문서 목적. 문서 내용은 변경되지 않습니다.' },
    limit: '통합 문서에는 여러 주제가 있을 수 있고 책의 메타데이터가 불완전할 수도 있습니다. 불확실한 결과는 개별 확인하세요. 프로젝트에 연결된 문서는 원래 파일 이름에 의존할 수 있습니다.',
    links: [{ href: '/blog/ai-document-renamer-guide', label: '이름 필드 선택 및 확인 방법(영어)' }],
  },
  'zh-cn': {
    heading: '用所需信息为文档和电子书命名',
    answer: 'Zush读取支持的文档内容，为Word文件、电子表格、演示文稿和电子书建议名称。提案可选客户与主题，表格可选报告期间，书籍可选作者与书名。',
    steps: ['先用少量副本测试，并选择适合文档类型的模板。', '对照原文核实客户、日期、版本、作者和书名。缺失的信息应省略，不要直接接受猜测。', '检查重名和扩展名后应用更改。处理整个档案前，先测试通过重命名历史恢复原名。'],
    example: { before: '文档1.docx', after: 'Acme_项目提案.docx', caption: '命名示例：已核实的客户＋文档用途。文档内容保持不变。' },
    limit: '一个工作簿可能涉及多个主题，书籍元数据也可能不完整。请逐项核查不确定的结果。被其他项目引用的文档可能依赖原始文件名。',
    links: [{ href: '/blog/ai-document-renamer-guide', label: '选择并核实命名字段（英文）' }],
  },
};

const germanBatch: LandingWorkflow = {
  heading: 'Einen gemischten Stapel vor dem Umbenennen prüfen',
  answer: 'Zush gibt jeder Datei einen eigenen inhaltsbasierten Namen innerhalb derselben Namenskonvention. Für gemischte Bilder und Dokumente ist das hilfreich; für ein gemeinsames Präfix oder eine Nummernfolge genügt oft die Umbenennen-Funktion des Dateimanagers.',
  steps: ['Füge eine kleine, typische Dateiauswahl hinzu. Wähle den KI-Modus und eine Vorlage mit den benötigten Feldern.', 'Erzeuge Vorschläge und prüfe fehlende Daten, unklare Beschreibungen, doppelte Namen und Dateiendungen.', 'Wende den geprüften Stapel an, öffne einige Dateien und teste den Umbenennungsverlauf, bevor du das Archiv verarbeitest.'],
  example: { before: 'Screenshot.png', after: 'Acme_Fehler-beim-Bezahlen.png', caption: 'Namensbeispiel: bekanntes Projekt + Bildschirminhalt. Prüfe beide Angaben vor dem Anwenden.' },
  limit: 'Ein einheitliches Muster garantiert keine korrekten KI-Angaben. Verknüpfte Projektdateien können ihre ursprünglichen Namen benötigen. Teste zuerst Kopien und behalte ein Backup.',
  links: [{ href: '/docs/batch-rename-files', label: 'Stapelvorschau und Umbenennen (Englisch)' }],
};

const germanScans: LandingWorkflow = {
  heading: 'Vom Scan-Ordner zu Dateinamen, die du prüfen kannst',
  answer: 'Zush liest auch reine Bild-Scans ohne OCR-Textebene. Fang mit dem Ordner an, in den dein Scanner speichert, und lege fest, welche Angaben jeder Name enthalten soll: meist Dokumentdatum, Absender und Dokumentart.',
  steps: [
    'Finde den Ordner, in den dein Scanner oder die Scanner-App speichert, und kopiere einige Scans in einen Testordner: eine gut lesbare Seite, ein mehrseitiges Dokument und einen schlechten Scan.',
    'Füge die Testdateien in Zush hinzu und wähle einen KI-Modus mit Bildanalyse. Zush liest das Seitenbild, deshalb ist keine Texterkennung vorab nötig.',
    'Baue eine Vorlage aus den Angaben, nach denen du später suchst, zum Beispiel Datum, Absender und Dokumentart. Für Aktenzeichen oder Kategorien ergänzt du einen eigenen KI-Baustein.',
    'Vergleiche jeden Vorschlag mit dem Scan. Prüfe, ob das Datum vom Dokument stammt und nicht vom Scantag. Unlesbare Angaben korrigierst du oder lässt sie weg.',
    'Wende die geprüften Namen an und sieh dir den Umbenennungsverlauf an. Wenn die Vorlage auch bei neuen Scans passt, weist du sie der Ordnerüberwachung zu.',
  ],
  image: {
    src: '/images/landing/scans/zush-windows-scanned-pdf-names.webp',
    width: 1920,
    height: 783,
    alt: 'Zush für Windows mit vier gescannten PDFs wie scan0001.pdf und doc04512320261113.pdf und je einem vorgeschlagenen beschreibenden Namen.',
    caption: 'Zush für Windows mit vier reinen Bild-Scans aus unserem Testsatz und den vorgeschlagenen Namen. Umbenannt wird erst, wenn du den Stapel anwendest.',
  },
  example: { before: 'Scan0001.pdf', after: '2026-09-01_Finanzamt_Steuerbescheid.pdf', caption: 'Beispielmuster: geprüftes Dokumentdatum + Absender + Dokumentart. Der Scan selbst bleibt unverändert.' },
  limit: 'Unscharfer Text, Handschrift und mehrere Daten auf einer Seite können zu plausiblen, aber falschen Vorschlägen führen. Das Umbenennen fügt dem PDF keine durchsuchbare Textebene hinzu.',
  links: [{ href: '/de/blog/gescannte-dokumente-automatisch-umbenennen', label: 'Scanner-Einstellungen, OCR-Regeln und KI im Vergleich' }, { href: '/docs/folder-monitoring', label: 'Scan-Ordner überwachen (Englisch)' }],
};

export function getLandingWorkflow(route: string, locale: Locale): LandingWorkflow | undefined {
  if (locale !== 'en' && (route === '/ai-file-organizer' || route === '/rename-videos-with-ai')) {
    const { workflow } = (route === '/ai-file-organizer' ? AI_FILE_ORGANIZER_LOCALIZED : RENAME_VIDEOS_LOCALIZED)[locale];
    const localize = (href: string) => isLocalizedRoute(href) ? getLocalizedPath(href, locale) : href;
    return {
      ...workflow,
      links: workflow.links.map((link) => ({ ...link, href: localize(link.href) })),
      setupOptions: workflow.setupOptions?.map((option) => ({ ...option, href: localize(option.href) })),
    };
  }
  if (route === '/rename-documents-with-ai') return documents[locale];
  if (route === '/batch-rename-files' && locale === 'de') return germanBatch;
  if (route === '/rename-scanned-documents' && locale === 'de') return germanScans;
  return locale === 'en' ? workflows[route] : undefined;
}
