import type { Locale } from '@/i18n/config';
import { PRO_PRICING } from '@/constants/pricing';

type InternalLocale = Exclude<Locale, 'en'>;
export type LegalRoute = '/privacy-policy' | '/terms-of-service' | '/refund-policy';

type LegalMarkdownByRoute = Record<LegalRoute, string>;

const LEGAL_MARKDOWN: Partial<Record<InternalLocale, LegalMarkdownByRoute>> = {
  de: {
    '/privacy-policy': `Diese Datenschutzerklärung erklärt, wie Zush ("Kirill Isachenko", "wir", "uns" oder "unser") deine Informationen erfasst, nutzt und schützt, wenn du unsere macOS- und Windows-Apps sowie zugehörige Dienste verwendest.

### 1. Informationen, die wir erfassen

**1.1 Datei-Inhaltsdaten**
Um KI-gestützte Organisations- und Umbenennungsfunktionen bereitzustellen, verarbeitet Zush die Dateien, die du auswählst oder überwachst:

- **Visuelle Dateien** wie Bilder, RAW-Vorschauen, SVGs und einige PDFs können vor der Analyse in ein komprimiertes Vorschaubild umgewandelt werden.
- **Unterstützte Dokumente** wie Textdateien, E-Mails, Tabellen, Präsentationen und einige PDFs können mit extrahiertem Text oder einer kompakten Inhaltszusammenfassung analysiert werden, die auf deinem Gerät erstellt wird, bevor die Anfrage gesendet wird.

Deine originalen Dateien in voller Auflösung verlassen dein Gerät im normalen Cloud-Betrieb nicht. Wenn du den Offline-KI-Modus aktivierst, läuft die unterstützte Dateianalyse über private lokale Modelle via Ollama oder LM Studio statt über Zush Cloud oder Drittanbieter-KI.

**1.2 Prompt- und Anweisungsdaten**
Wenn du den KI-Prompt-Editor oder andere Anpassungsfunktionen verwendest, werden der eingegebene benutzerdefinierte Umbenennungs-Prompt und Tagging-Prompt mit der Analyseanfrage gesendet, damit der KI-Anbieter deinen Anweisungen folgen kann.

**1.3 Gerätekennung**
Eine anonyme Gerätekennung (Machine UUID) wird mit jeder Analyseanfrage für Nutzungsverfolgung, Rate Limiting und Lizenzdurchsetzung gesendet. Diese Kennung enthält keine personenbezogenen Informationen.

Unter Windows kann die kostenlose Version zusätzlich eine gehashte PC-Kennung senden. Damit wenden wir das kostenlose Kontingent einmal pro PC an, auch nach einer Neuinstallation, und beugen Missbrauch vor. Die ursprüngliche Kennung wird nicht gesendet, und der Hash wird nicht für Werbung verwendet. Wir bewahren ihn auf, solange das kostenlose Kontingent gilt.

**1.4 Lizenz- und Nutzungsdaten**
Wir erfassen Informationen, die für die Verwaltung deiner Lizenz und die Durchsetzung von Nutzungslimits erforderlich sind:

- E-Mail-Adresse: Wird beim Kauf angegeben.
- Lizenzstatus: Informationen über deine PRO-Lizenz oder dein PRO-Abonnement.
- Nutzungszähler: Wir erfassen die Anzahl KI-verarbeiteter Dateien, um Nutzungslimits zu verwalten.

**1.5 Zahlungsinformationen**
Wir speichern oder verarbeiten deine Kreditkartendaten nicht. Alle Zahlungen werden sicher von unseren Zahlungsdienstleistern abgewickelt: [Paddle.com](https://www.paddle.com) (für Käufe auf unserer Website und in den Zush-Apps, einschließlich der Microsoft-Store-Version) und [Apple](https://www.apple.com/legal/privacy/) (für Mac-App-Store-Käufe). Bitte lies deren Datenschutzerklärungen für Details.

Bei Store-Käufen sendet Zush Store-Produkt- und Transaktionskennungen an das Zush-Backend, um PRO-Berechtigungen zu verifizieren, Käufe wiederherzustellen, Missbrauch zu verhindern und den Kontostatus zu pflegen.

### 2. Wie wir deine Informationen verwenden

Wir verwenden die erfassten Informationen, um:

- den Dienst bereitzustellen und zu betreiben.
- deine PRO-Lizenz zu verarbeiten und zu verifizieren.
- Dateien mit KI zu analysieren und beschreibende Dateinamen, Tags und Metadaten zu erzeugen.
- benutzerdefinierte Umbenennungs- oder Tagging-Anweisungen anzuwenden, die du bereitstellst.
- technische Hinweise, Updates und Support-Nachrichten zu senden.

### 3. Datenverarbeitung und KI

Zush sendet Datei-Analyse-Payloads zur Analyse an Drittanbieter-KI-Dienste:

- **Standardablauf (Zush Cloud AI):** Datei-Analyse- und Ordnersortierungsanfragen werden je nach Plan, Nutzung, Dateityp, Verfügbarkeit und Fallback-Routing über Zush-Server an Google Gemini, OpenRouter oder Alibaba Cloud Model Studio (Qwen) weitergeleitet. OpenRouter leitet eine Anfrage an den Anbieter weiter, der das gewählte Modell bereitstellt, etwa DeepSeek-Modelle bei Inferenzpartnern von OpenRouter. Anfragen zur Audio-Transkription gehen an Groq.
- **Globale Qwen-Verarbeitung:** Wenn der globale Dienstbereitstellungsbereich von Alibaba Cloud Model Studio verwendet wird, bleiben statische Anfragedaten in der ausgewählten US-Region (Virginia), während verschlüsselte transiente Inferenzdaten auf verfügbaren Knoten in anderen Regionen verarbeitet werden können, einschließlich innerhalb oder außerhalb Chinas. Transiente Inferenzdaten werden vom Inferenzknoten nicht dauerhaft gespeichert. Nutzer mit geografischen Anforderungen an die Datenspeicherung sollten Offline-KI oder eine BYOK-Anbietervereinbarung verwenden, die diese Anforderungen erfüllt.
- **Bring Your Own Key (BYOK):** Nutzer aller Pläne können eigene API-Schlüssel für Google Gemini, OpenRouter, OpenAI oder Anthropic Claude konfigurieren. BYOK-Schlüssel werden lokal im sicheren Systemspeicher abgelegt. Im BYOK-Modus wird der Schlüssel nur zur Validierung und Verarbeitung von KI-Anfragen an das Zush-Backend und den ausgewählten KI-Anbieter gesendet. Bei OpenRouter können sowohl OpenRouter als auch der Anbieter des ausgewählten Modells die Anfrage verarbeiten. Das Zush-Backend speichert BYOK-API-Schlüssel nicht dauerhaft.
- **Offline-KI-Modus:** Nutzer aller Pläne können unterstützte Dateien mit privaten lokalen Modellen via Ollama oder LM Studio verarbeiten. Im Offline-KI-Modus werden Datei-Inhalte auf dem Gerät des Nutzers verarbeitet und nicht zur Analyse an Zush-Server oder Drittanbieter-KI gesendet. Zush kann weiterhin Backend-Dienste für Lizenzierung, Updates, Support oder nicht-inhaltliche Betriebsprüfungen kontaktieren.

**Was in Cloud- und BYOK-Modi gesendet wird:** Je nach Dateityp kann dies ein komprimiertes Vorschaubild, eine Design-Vorschau, gesampelte Videoframes, Untertitelkontext, extrahierter Dokumenttext, eine temporäre iWork-PDF-Vorschau, Audiometadaten, Transkriptkontext, begrenzte Audiodaten bei erforderlicher Transkription oder eine kompakte Inhaltszusammenfassung sein, zusammen mit MIME-Typ, Dateierweiterung, Spracheinstellung, Regenerate- und BYOK-Einstellungen, einer anonymen Gerätekennung und benutzerdefinierten Umbenennungs- oder Tagging-Prompts, die du übermittelst. Einige Anfragen können auch grundlegende Dateimetadaten wie den Dateinamen enthalten, um bessere Umbenennungsvorschläge zu erzeugen.

**Was nicht automatisch gesendet wird:** Originale Datei-Inhalte in voller Auflösung und lokale Ordnerpfade werden nicht als separate Felder gesendet. Wenn jedoch personenbezogene Informationen in einer Dateivorschau, Design-Vorschau, extrahiertem Text, Transkript, Audiodaten, temporärer iWork-Vorschau oder einem von dir eingegebenen Prompt enthalten sind, können diese Informationen als Teil der Anfrage verarbeitet werden.

**Datenspeicherung:** Dateivorschauen, extrahierter Text, Zusammenfassungen und benutzerdefinierte Prompt-Texte werden für Echtzeit-Analysen verarbeitet. Zush speichert Datei-Inhalte im normalen Betrieb nach der Verarbeitung nicht und speichert benutzerdefinierte Prompt-Texte nicht absichtlich als App-Funktion. Übermittelte Daten können dennoch von Drittanbieter-KI gemäß deren Bedingungen verarbeitet oder gespeichert werden. Deine Datei-Inhalte und Prompt-Texte werden von Zush nicht zum Trainieren eigener Modelle verwendet.

**Über MCP verbundene KI-Assistenten:** Wenn du einen KI-Assistenten mit Zush verbindest, teilt Zush mit ihm die Informationen, die zur Beantwortung deiner Anfragen nötig sind, etwa Dateinamen, Ordnerpfade, vorgeschlagene Namen und Tags sowie deinen Plan und Nutzungsstand. Der Assistent und sein Anbieter verarbeiten diese Informationen nach ihren eigenen Datenschutzbestimmungen. Das gilt auch, wenn Zush ein lokales KI-Modell verwendet: Die Dateianalyse bleibt auf deinem Gerät, aber die mit dem Assistenten geteilten Ergebnisse können an dessen Anbieter gesendet werden. Du kannst einen Assistenten jederzeit trennen oder Zush MCP ausschalten.

**Sicherheitsprüfungen und behördliche Anfragen:** Wir sehen die Inhalte der von dir verarbeiteten Dateien nicht durch. Cloud-KI-Anbieter können Anfragen automatisch auf Inhalte prüfen, die gegen ihre Nutzungsrichtlinien verstoßen, und behandeln solche Anfragen nach ihren eigenen Bedingungen. Wir können bei uns vorhandene Informationen wie Lizenz-, Geräte- und Nutzungsdaten offenlegen, wenn das Gesetz es verlangt.

### 4. Drittanbieter-Dienste

Wir teilen Daten mit folgenden Dienstleistern:

- **KI-Anbieter:** Google Gemini, [OpenRouter](https://openrouter.ai/privacy) und dessen Modellanbieter, [Alibaba Cloud Model Studio (Qwen)](https://www.alibabacloud.com/help/en/model-studio/privacy-notice) sowie Groq (Audio-Transkription). Mit BYOK: Google Gemini, OpenRouter und dessen Modellanbieter, OpenAI oder Anthropic Claude.
- **Lokale KI-Laufzeit:** Ollama oder LM Studio, wenn du eines davon installierst und in Zush auswählst. Beide laufen auf deinem Gerät und werden von deiner lokalen Installation verwaltet.
- **Cloud-Infrastruktur:** Supabase (Backend-Datenbank, Lizenzierung und API-Relay).
- **Zahlungsdienstleister:** [Paddle.com](https://www.paddle.com) (Käufe auf unserer Website und in den Zush-Apps, einschließlich der Microsoft-Store-Version), [Apple](https://www.apple.com/legal/privacy/) (Mac-App-Store-Käufe).
- **Fehlertracking:** Sentry (anonyme Absturz- und Fehlerberichte).
- **Nutzungsanalyse:** TelemetryDeck (datenschutzorientierte Produktanalyse) und PostHog (datenschutzfreundliche Website-Analyse).

Jeder Drittanbieter verarbeitet Daten gemäß seiner eigenen Datenschutzerklärung. Wir empfehlen dir, diese Richtlinien zu prüfen.

### 4.1 Microsoft Advertising (UET)

Für Besucher in den USA verwendet die Website Microsoft Universal Event Tracking (UET), um Besuche und Klicks auf Windows-Download-Schaltflächen Anzeigen zuzuordnen. Microsoft kann dabei IP-Adressen, Browserinformationen, Seiten-URLs sowie Werbeklick- und Cookie-Kennungen erhalten. UET wird außerhalb der USA, bei unbekanntem Land oder aktiviertem Global Privacy Control (GPC) bzw. Do Not Track nicht geladen. Ein Klick bestätigt keinen abgeschlossenen Download oder eine Installation. Es wird kein Einwilligungs-Popup angezeigt. Siehe die [Microsoft-Datenschutzerklärung](https://privacy.microsoft.com/privacystatement).

Für Microsoft-Ads-Besuche aus den USA speichern unsere Server die Microsoft-Klickkennung für 90 Tage und entfernen abgelaufene Kennungen bei der täglichen Bereinigung. Ein zufälliger Zuordnungscode wird an den Microsoft Store übergeben; er enthält weder die Klickkennung noch deine Identität. Der Browser hält den Code bis zu 30 Minuten im sessionStorage, ohne dafür neue Cookies anzulegen. Windows-Store-Versionen können den Code bei aktivierter Diagnose zusammen mit der Gerätekennung übermitteln, um erste Starts und bestätigte PRO-Zahlungen, Verlängerungen und Erstattungen über Paddle der Werbung zuzuordnen. Die Website-Zuordnung respektiert GPC und Do Not Track.

Wenn du Zush über eine Anzeige im Microsoft Store installierst, übergibt der Store der App die Microsoft-Klickkennung dieser Anzeige. Bei aktivierter Diagnose sendet die Windows-Store-Version sie zusammen mit der Gerätekennung an unsere Server, um den ersten Start sowie bestätigte PRO-Zahlungen, Verlängerungen und Erstattungen über Paddle der Anzeige zuzuordnen. Das gilt in allen Ländern. Wir entfernen die Klickkennung spätestens bei der täglichen Bereinigung nach Ablauf von 90 Tagen ab dem ersten Start. Wenn du die Diagnose ausschaltest, wird sie nicht gesendet.

### 5. Datensicherheit

Wir setzen angemessene Sicherheitsmaßnahmen ein, um deine Informationen vor unbefugtem Zugriff, Offenlegung oder Zerstörung zu schützen. BYOK-API-Schlüssel werden lokal im macOS-Schlüsselbund gespeichert und nicht dauerhaft im Zush-Backend gespeichert. Wenn BYOK verwendet wird, wird der Schlüssel nur übertragen, wenn es zur Validierung und zur Ausführung der ausgewählten Provider-Anfrage erforderlich ist. Keine Internetübertragung oder elektronische Speicherung ist jedoch zu 100% sicher.

### 6. Deine Rechte

Je nach Standort hast du möglicherweise Rechte nach Datenschutzgesetzen wie DSGVO oder CCPA, einschließlich des Rechts auf Zugriff, Berichtigung oder Löschung deiner personenbezogenen Daten. Um diese Rechte auszuüben, kontaktiere uns bitte.

### 7. Änderungen an dieser Richtlinie

Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren. Das Datum "Zuletzt aktualisiert" zeigt die neuesten Änderungen.

### 8. Kontakt

Wenn du Fragen zu dieser Datenschutzerklärung hast, kontaktiere uns bitte unter: [support@zushapp.com](mailto:support@zushapp.com)`,
    '/terms-of-service': `Willkommen bei Zush. Diese Nutzungsbedingungen ("Bedingungen") regeln deine Nutzung der Zush-Anwendungen für macOS und Windows, der Website zushapp.com, der Zush-Backend-Dienste und des Zush-MCP-Servers (zusammen der "Dienst"), bereitgestellt von Kirill Isachenko ("wir", "uns" oder "unser"). Durch Herunterladen, Installieren oder Verwenden von Zush stimmst du diesen Bedingungen zu.

### 1. Beschreibung des Dienstes

Zush ist ein Desktop-Dienstprogramm für macOS und Windows, das Nutzern hilft, Dateien mithilfe künstlicher Intelligenz (KI) zu organisieren, umzubenennen und Metadaten zu verwalten. Zu den Funktionen gehören automatische Umbenennung für Bilder, Design-Dateien, Audio, Videos und unterstützte Dokumente einschließlich PDFs und iWork-Dateien, wiederverwendbare Templates, 145+ Naming Blocks, smarte Metadaten-Tags (Finder-Tags auf macOS, Dateieigenschaften auf Windows und Spotlight-Metadaten), Ordnerüberwachung mit Dateityp-Ausschlüssen, optionale benutzerdefinierte KI-Prompt-Steuerung für Umbenennung und Tagging, Umbenennen über das Finder-Kontextmenü auf macOS, BYOK-Cloud-Verarbeitung und Offline-KI-Modus mit privaten lokalen Modellen via Ollama.

### 2. Softwarelizenz

Wir gewähren dir eine nicht ausschließliche, nicht übertragbare, widerrufliche, eingeschränkte Lizenz zur Nutzung von Zush für persönliche oder interne geschäftliche Zwecke auf macOS- oder Windows-Geräten, die dir gehören oder von dir kontrolliert werden, vorbehaltlich dieser Bedingungen.

### 3. Käufe und Zahlungen

**3.1 🌟 PRO-Version**
FREE umfasst 50 Umbenennungen gemeinsam für Cloud-KI, BYOK und Offline-KI. Das "🌟 PRO"-Upgrade entfernt dieses Limit und bietet die aktuellen erweiterten PRO-Funktionen. Aktuelle Preise werden in der App und auf der Website angezeigt.

**3.2 Preispläne**
Wir bieten kostenlose Nutzung plus zwei bezahlte PRO-Pläne:

- **Zush Free**: 50 Umbenennungen gemeinsam für Cloud-KI, BYOK und Offline-KI.
- **Zush PRO**: Monthly für ${PRO_PRICING.monthly.label}/Monat oder One-Time für ${PRO_PRICING.oneTime.label}. Beide entfernen das Umbenennungslimit für Cloud-KI, BYOK und Offline-KI.

Das FREE-Limit von 50 Umbenennungen gilt gemeinsam für Cloud-KI, BYOK und Offline-KI und wird nicht zurückgesetzt. Bezahlte PRO-Pläne entfernen dieses Limit.

**3.3 Nutzungslimits**
Die kostenlose Version hat Nutzungslimits für KI-gestützte Cloud-Funktionen. Bezahlte PRO-Pläne entfernen das Cloud-Umbenennungslimit, vorbehaltlich fairer technischer Schutzmaßnahmen. Aktuelle Limits werden in der Anwendung angezeigt.

**3.5 Merchant of Record**
Käufe auf unserer Website und in den Zush-Apps, einschließlich der Microsoft-Store-Version, werden von unserem Online-Reseller [Paddle.com](https://www.paddle.com) abgewickelt. Paddle ist Merchant of Record für diese Bestellungen und bearbeitet Anfragen zu Zahlungen und Rückerstattungen.

Käufe über den Mac App Store werden von Apple gemäß dessen Zahlungs-, Rückerstattungs- und Kontobedingungen verarbeitet.

**3.6 Rückerstattungen**
Rückerstattungsanfragen bearbeitet das Unternehmen, das deine Zahlung abgewickelt hat, also Paddle oder Apple, nach seinen eigenen Richtlinien. Wie du eine Anfrage stellst, steht in unserer [Rückerstattungsrichtlinie](/refund-policy).

### 4. KI-gestützte Funktionen und Genauigkeit

Zush verwendet künstliche Intelligenz, um Dateien zu analysieren und Vorschläge für Namen und Metadaten zu erzeugen.

- Verantwortung des Nutzers: Da KI gelegentlich falsche oder unerwartete Ergebnisse erzeugen kann, bist du dafür verantwortlich, Änderungen zu prüfen und zu verifizieren, die der Dienst an deinen Dateien vornimmt.
- Nutzerbereitgestellte Anweisungen: Wenn du benutzerdefinierte Umbenennungs-Prompts, Tagging-Prompts oder andere Prompt-Anpassungstexte eingibst, werden diese Anweisungen mit der Analyseanfrage verarbeitet. In Cloud- oder BYOK-Modi bedeutet dies, dass sie über die Zush-Backend-Infrastruktur an den jeweiligen KI-Anbieter gesendet werden. Im Offline-KI-Modus werden sie von deinem lokalen Modell verarbeitet.
- Lokale KI: Wenn du den Offline-KI-Modus aktivierst, bist du für Installation, Betrieb, Aktualisierung und Auswahl deiner lokalen Ollama-Modelle verantwortlich. Qualität, Geschwindigkeit, Speicherbedarf und Verfügbarkeit lokaler Modelle hängen von deinem Gerät und deiner Ollama-Installation ab.
- Keine Garantie: Wir garantieren nicht die absolute Genauigkeit, Vollständigkeit oder Zuverlässigkeit von Informationen, die durch KI-Funktionen erzeugt werden.
- KI-Assistenten und MCP: Du kannst KI-Assistenten von Drittanbietern über den Zush-MCP-Server mit Zush verbinden. Du wählst und autorisierst diese Assistenten selbst, und für sie gelten deren eigene Bedingungen. Aktionen, die ein Assistent über den Zush-MCP-Server ausführt, gelten als deine Aktionen. Änderungen können ohne weitere Bestätigung in Zush angewendet werden. Prüfe deshalb vorgeschlagene Änderungen und sichere wichtige Dateien.

### 5. Nutzungslimits und faire Nutzung

Die kostenlose Version von Zush enthält Nutzungslimits (z. B. eine begrenzte Anzahl KI-verarbeiteter Dateien). Wir behalten uns das Recht vor, Nutzung zu überwachen und Konten zu sperren, die versuchen, diese Limits zu umgehen oder missbräuchliches Verhalten zeigen.

### 6. Geistiges Eigentum

Alle Rechte, Titel und Interessen an Zush (ausgenommen nutzerbereitgestellte Inhalte) bleiben ausschließliches Eigentum von Kirill Isachenko. "Zush" und zugehörige Logos sind Marken von Kirill Isachenko.

### 7. Deine Dateien und Inhalte

Du bist für die Dateien verantwortlich, die du mit Zush verarbeitest, und musst zu ihrer Verarbeitung berechtigt sein. Verwende Zush nicht für Inhalte, deren Besitz oder Verbreitung rechtswidrig ist.

Zush verarbeitet Dateien automatisch. Wir sehen ihre Inhalte nicht durch und prüfen nicht, ob sie rechtmäßig sind. Cloud-KI-Anbieter wenden eigene Nutzungsrichtlinien an und können Anfragen ablehnen oder blockieren. Wir können den Zugang sperren, wenn wir von einem Verstoß erfahren, und rechtmäßigen Anfragen von Behörden nachkommen.

### 8. Nutzerverhalten

Du verpflichtest dich, Folgendes nicht zu tun:

- die Anwendung rückzuentwickeln, zu dekompilieren oder zu disassemblieren oder dafür KI-Werkzeuge einzusetzen, es sei denn, geltendes Recht erlaubt dies ausdrücklich.
- den Dienst für rechtswidrige Zwecke zu verwenden.
- unbefugten Zugriff auf unsere Backend-Dienste oder Lizenzsysteme zu versuchen.
- auf das Zush-Backend anders als über die offiziellen Zush-Anwendungen oder den Zush-MCP-Server zuzugreifen.
- Prompts, Modellanweisungen oder andere nicht öffentliche Teile des Dienstes zu extrahieren oder dies zu versuchen.
- den Dienst zu nutzen, um Datensätze für das Training oder die Verbesserung eines konkurrierenden KI-Modells oder Dienstes zu erstellen.
- Lizenzschlüssel oder Konten an Dritte zu verkaufen, weiterzugeben oder zu übertragen.
- die Limits des kostenlosen Plans zu umgehen oder zurückzusetzen, etwa durch das Ändern von Gerätekennungen, das Anlegen mehrerer Konten, die Neuinstallation von Zush oder indem Vorschauergebnisse genutzt werden, um Dateien außerhalb von Zush umzubenennen und so diese Limits zu vermeiden.
- Skripte, Bots oder KI-Agenten einzusetzen, um wiederholt kostenlose Nutzung zu erhalten.
- einem KI-Agenten oder anderen Dritten etwas zu gestatten oder aufzutragen, was diese Bedingungen verbieten.

### 9. Beendigung

Wir können deine Lizenz aussetzen oder beenden, wenn du gegen diese Bedingungen verstößt. Die Abschnitte zu geistigem Eigentum, Haftungsbeschränkung und anwendbarem Recht gelten auch nach der Beendigung weiter.

### 10. Haftungsbeschränkung

SOWEIT GESETZLICH ZULÄSSIG, HAFTET KIRILL ISACHENKO NICHT FÜR INDIREKTE, ZUFÄLLIGE, BESONDERE, FOLGE- ODER STRAFSCHÄDEN, GEWINN- ODER UMSATZVERLUSTE ODER DATENVERLUSTE (EINSCHLIESSLICH DATEIVERLUST ODER -BESCHÄDIGUNG), DIE AUS DEINER NUTZUNG DES DIENSTES ENTSTEHEN.

### 11. Gewährleistungsausschluss

DER DIENST WIRD "WIE BESEHEN" UND "WIE VERFÜGBAR" OHNE GEWÄHRLEISTUNGEN JEGLICHER ART, WEDER AUSDRÜCKLICH NOCH STILLSCHWEIGEND, BEREITGESTELLT.

### 12. Anwendbares Recht

Diese Bedingungen unterliegen den Gesetzen von Thailand, Phuket, ohne Berücksichtigung kollisionsrechtlicher Grundsätze.

### 13. Änderungen der Bedingungen

Wir können diese Bedingungen von Zeit zu Zeit aktualisieren. Wir informieren dich über Änderungen, indem wir das Datum "Zuletzt aktualisiert" oben in diesem Dokument ändern oder eine In-App-Mitteilung anzeigen.

### 14. Kontaktinformationen

Wenn du Fragen zu diesen Bedingungen hast, kontaktiere uns bitte unter: [support@zushapp.com](mailto:support@zushapp.com)`,
    '/refund-policy': `Wir möchten, dass du mit Zush zufrieden bist. Rückerstattungen bearbeitet das Unternehmen, das deine Zahlung abgewickelt hat, nach seinen eigenen Richtlinien. Welches das ist, steht auf deinem Beleg.

### Käufe über Paddle

Käufe auf unserer Website und in den Zush-Apps, einschließlich der Microsoft-Store-Version, wickelt Paddle als Merchant of Record ab. Wir bieten eine 14-tägige Geld-zurück-Garantie ab Kaufdatum. Außerdem gilt die [Rückerstattungsrichtlinie von Paddle](https://www.paddle.com/legal/refund-policy):

- Um die Garantie zu nutzen, beantrage die Rückerstattung innerhalb von 14 Tagen ab dem Kaufdatum. Paddle wickelt sie ab.
- Wenn dir das Recht deines Landes ein Widerrufs- oder Kündigungsrecht einräumt, gilt es wie in der Richtlinie von Paddle beschrieben.
- Nutze für den Antrag den Link in deinem Paddle-Beleg oder gehe zu [paddle.net](https://paddle.net).
- Genehmigte Rückerstattungen gehen nach Möglichkeit innerhalb von 14 Tagen nach der Genehmigung an deine ursprüngliche Zahlungsmethode. Bis die Gutschrift sichtbar ist, kann deine Bank etwas länger brauchen.
- Der PRO-Zugang endet, sobald ein Kauf erstattet wurde.

### Käufe über den Mac App Store

Apple wickelt diese Käufe ab und entscheidet nach eigenen Bedingungen über Rückerstattungen. Beantrage die Rückerstattung unter [reportaproblem.apple.com](https://reportaproblem.apple.com). Wir selbst können Käufe aus dem Mac App Store nicht erstatten.

### Monatsabos

Monatspläne verlängern sich automatisch, bis du kündigst. Paddle-Abos kündigst du über den Link in deiner Bestätigungs-E-Mail oder unter [paddle.net](https://paddle.net), Abos aus dem Mac App Store in den Einstellungen deines Apple Accounts. Nach der Kündigung fallen keine weiteren Zahlungen an, und PRO bleibt bis zum Ende des bezahlten Zeitraums aktiv.

### Brauchst du Hilfe?

Wenn etwas in Zush nicht funktioniert oder du nicht sicher bist, wohin deine Anfrage gehört, schreibe an [refund@zushapp.com](mailto:refund@zushapp.com) und nenne deine Bestellnummer und die beim Kauf verwendete E-Mail-Adresse.

### Deine gesetzlichen Rechte

Diese Richtlinie schränkt die Verbraucherrechte nicht ein, die dir nach dem Recht deines Landes zustehen.

### Änderungen an dieser Richtlinie

Wir behalten uns das Recht vor, diese Rückerstattungsrichtlinie jederzeit zu ändern. Änderungen werden auf dieser Seite mit einem aktualisierten Datum "Zuletzt aktualisiert" veröffentlicht.`,
  },
  fr: {
    '/privacy-policy': `Cette Politique de confidentialité explique comment Zush ("Kirill Isachenko", "nous", "notre" ou "nos") collecte, utilise et protège vos informations lorsque vous utilisez nos applications macOS et Windows et les services associés.

### 1. Informations que nous collectons

**1.1 Données de contenu des fichiers**
Pour fournir les fonctions d’organisation et de renommage assistées par IA, Zush traite les fichiers que vous sélectionnez ou surveillez :

- **Fichiers visuels** comme les images, aperçus RAW, SVG et certains PDF peuvent être convertis en image d’aperçu compressée avant analyse.
- **Documents pris en charge** comme les fichiers texte, e-mails, feuilles de calcul, présentations et certains PDF peuvent être analysés à partir de texte extrait ou d’un résumé compact généré sur votre appareil avant l’envoi de la requête.

Vos fichiers originaux en pleine résolution ne quittent pas votre appareil dans le fonctionnement cloud normal, sauf lorsqu’une charge audio limitée est nécessaire à la transcription ou lorsqu’un fichier iWork doit être temporairement converti pour l’analyse. Si vous activez le mode IA hors ligne, l’analyse des fichiers pris en charge s’exécute via des modèles locaux privés avec Ollama ou LM Studio plutôt que via le cloud Zush ou des fournisseurs IA tiers.

**1.2 Données de prompts et d’instructions**
Si vous utilisez l’éditeur de prompt IA ou d’autres fonctions de personnalisation, le texte de prompt de renommage et de tagging personnalisé que vous saisissez est envoyé avec la requête d’analyse afin que le fournisseur IA puisse suivre vos instructions.

**1.3 Identifiant de l’appareil**
Un identifiant anonyme de l’appareil (UUID machine) est envoyé avec chaque requête d’analyse pour le suivi d’usage, la limitation de débit et l’application de la licence. Cet identifiant ne contient pas d’informations personnelles.

Sous Windows, la version gratuite peut aussi envoyer un identifiant du PC sous forme hachée. Il nous permet d’appliquer le quota gratuit une fois par PC, y compris après une réinstallation, et d’éviter les abus. L’identifiant d’origine n’est pas envoyé et le hachage n’est pas utilisé à des fins publicitaires. Nous le conservons tant que le quota gratuit s’applique.

**1.4 Données de licence et d’usage**
Nous collectons les informations nécessaires pour gérer votre licence et appliquer les limites d’usage :

- Adresse e-mail : fournie pendant le processus d’achat.
- Statut de licence : informations sur votre licence ou abonnement PRO.
- Compteurs d’usage : nous suivons le nombre de fichiers traités par IA pour gérer les limites.

**1.5 Informations de paiement**
Nous ne stockons ni ne traitons vos données de carte bancaire. Tous les paiements sont traités de manière sécurisée par nos prestataires de paiement : [Paddle.com](https://www.paddle.com) (achats sur notre site et dans les applications Zush, y compris la version Microsoft Store) et [Apple](https://www.apple.com/legal/privacy/) (achats Mac App Store). Consultez leurs politiques de confidentialité respectives pour plus de détails.

Pour les achats en store, Zush envoie les identifiants de produit et de transaction du store au backend Zush afin de vérifier l’accès PRO, restaurer les achats, prévenir les abus et maintenir l’état du compte.

### 2. Comment nous utilisons vos informations

Nous utilisons les informations collectées pour :

- fournir et maintenir le Service.
- traiter et vérifier votre licence PRO.
- analyser les fichiers avec l’IA afin de générer des noms descriptifs, tags et métadonnées.
- appliquer les instructions personnalisées de renommage ou de tagging que vous choisissez de fournir.
- vous envoyer des avis techniques, mises à jour et messages de support.

### 3. Traitement des données et IA

Zush envoie des charges utiles d’analyse de fichiers à des services IA tiers :

- **Flux par défaut (Zush Cloud AI) :** selon l’offre, l’utilisation, le type de fichier, la disponibilité et le routage de secours, les requêtes d’analyse et de tri de dossiers sont acheminées via les serveurs Zush vers Google Gemini, OpenRouter ou Alibaba Cloud Model Studio (Qwen). OpenRouter transmet la requête au fournisseur qui sert le modèle choisi, par exemple des modèles DeepSeek hébergés par les partenaires d’inférence d’OpenRouter. Les requêtes de transcription audio sont envoyées à Groq.
- **Traitement Qwen global :** lorsque la portée de déploiement Global d’Alibaba Cloud Model Studio est utilisée, les données statiques de la requête restent dans la région US (Virginie) sélectionnée, tandis que les données transitoires d’inférence chiffrées peuvent être traitées sur des nœuds disponibles dans d’autres régions, y compris en Chine ou hors de Chine. Les données transitoires d’inférence ne sont pas conservées par le nœud d’inférence. Les utilisateurs soumis à des exigences géographiques de résidence des données doivent utiliser l’IA hors ligne ou un fournisseur BYOK répondant à ces exigences.
- **Bring Your Own Key (BYOK) :** les utilisateurs de toutes les offres peuvent configurer leurs propres clés API pour Google Gemini, OpenRouter, OpenAI ou Anthropic Claude. Les clés BYOK sont stockées localement dans le stockage sécurisé du système. En mode BYOK, la clé est envoyée au backend Zush et au fournisseur IA sélectionné uniquement pour valider la clé et traiter les requêtes IA. Avec OpenRouter, OpenRouter et le fournisseur du modèle sélectionné peuvent traiter la requête. Le backend Zush ne stocke pas durablement les clés API BYOK.
- **Mode IA hors ligne :** les utilisateurs de toutes les offres peuvent traiter les fichiers pris en charge avec des modèles locaux privés via Ollama ou LM Studio. En mode IA hors ligne, le contenu d’analyse est traité sur l’appareil de l’utilisateur et n’est pas envoyé aux serveurs Zush ni aux fournisseurs IA tiers pour analyse. Zush peut encore contacter des services backend pour la licence, les mises à jour, le support ou des contrôles opérationnels ne portant pas sur le contenu.

**Ce qui est envoyé en modes Cloud et BYOK :** selon le type de fichier, cela peut inclure une image d’aperçu compressée, un aperçu design, des images vidéo échantillonnées, du contexte de sous-titres, du texte extrait, un aperçu PDF temporaire iWork, des métadonnées audio, du contexte de transcription, une charge audio limitée si la transcription est requise, ou un résumé compact du contenu, avec le type MIME, l’extension, la préférence de langue, les paramètres de régénération et BYOK, un identifiant d’appareil anonyme, et tout prompt personnalisé de renommage ou de tagging soumis. Certaines requêtes peuvent aussi inclure des métadonnées de base comme le nom du fichier afin de générer de meilleures suggestions.

**Ce qui n’est pas envoyé automatiquement :** les contenus originaux en pleine résolution et les chemins de dossiers locaux ne sont pas envoyés comme champs séparés. Toutefois, si des informations personnelles apparaissent dans un aperçu, un aperçu design, du texte extrait, une transcription, une charge audio, un aperçu iWork temporaire ou un prompt personnalisé, elles peuvent être traitées dans le cadre de la requête.

**Conservation des données :** les aperçus, aperçus design, textes extraits, aperçus PDF temporaires iWork, transcriptions, charges audio, résumés, modèles, blocs de nommage et prompts personnalisés sont traités pour l’analyse en temps réel. Zush ne stocke pas le contenu des fichiers après traitement dans le fonctionnement normal et ne stocke pas intentionnellement les prompts personnalisés comme fonctionnalité de l’application. Les données envoyées peuvent toutefois être traitées ou conservées par les fournisseurs IA tiers selon leurs propres conditions. Vos contenus de fichiers et prompts ne sont pas utilisés par Zush pour entraîner nos propres modèles.

**Assistants IA connectés via MCP :** si vous connectez un assistant IA à Zush, Zush lui communique les informations nécessaires pour répondre à vos demandes, comme les noms de fichiers, les emplacements de dossiers, les noms et tags suggérés, ainsi que votre offre et votre utilisation. L’assistant et son fournisseur traitent ces informations selon leurs propres règles de confidentialité. Cela vaut aussi lorsque Zush utilise un modèle d’IA local : l’analyse des fichiers reste sur votre appareil, mais les résultats communiqués à l’assistant peuvent être envoyés à son fournisseur. Vous pouvez déconnecter un assistant ou désactiver Zush MCP à tout moment.

**Contrôles de sécurité et demandes légales :** nous n’examinons pas le contenu des fichiers que vous traitez. Les fournisseurs d’IA cloud peuvent analyser automatiquement les requêtes pour détecter des contenus contraires à leurs règles d’utilisation et les traitent selon leurs propres conditions. Nous pouvons divulguer les informations que nous détenons, comme les données de licence, d’appareil et d’utilisation, lorsque la loi l’exige.

### 4. Services tiers

Nous partageons des données avec les prestataires suivants :

- **Fournisseurs IA :** Google Gemini, [OpenRouter](https://openrouter.ai/privacy) et ses fournisseurs de modèles, [Alibaba Cloud Model Studio (Qwen)](https://www.alibabacloud.com/help/en/model-studio/privacy-notice) et Groq (transcription audio). Avec BYOK : Google Gemini, OpenRouter et ses fournisseurs de modèles, OpenAI ou Anthropic Claude.
- **Runtime IA local :** Ollama ou LM Studio, si vous en installez un et le sélectionnez dans Zush. Les deux fonctionnent sur votre appareil et sont gérés par votre installation locale.
- **Infrastructure cloud :** Supabase (base de données backend, licence et relais API).
- **Prestataires de paiement :** [Paddle.com](https://www.paddle.com) (achats sur notre site et dans les applications Zush, y compris la version Microsoft Store), [Apple](https://www.apple.com/legal/privacy/) (achats Mac App Store).
- **Suivi d’erreurs :** Sentry (rapports anonymes de crash et d’erreur).
- **Analyse d’usage :** TelemetryDeck (analytics produit axés sur la confidentialité) et PostHog (analyse web respectueuse de la confidentialité).

Chaque fournisseur tiers traite les données selon sa propre politique de confidentialité. Nous vous encourageons à les consulter.

### 4.1 Microsoft Advertising (UET)

Pour les visiteurs aux États-Unis, le site utilise Microsoft Universal Event Tracking (UET) pour attribuer les visites et clics sur les boutons de téléchargement Windows aux annonces. Microsoft peut recevoir les adresses IP, informations du navigateur, URL des pages et identifiants de clic publicitaire et de cookies. UET ne se charge pas hors des États-Unis, si le pays est inconnu ou si Global Privacy Control (GPC) ou Do Not Track est activé. Un clic ne confirme pas un téléchargement terminé ni une installation. Aucune fenêtre de consentement ne s’affiche. Voir la [Déclaration de confidentialité Microsoft](https://privacy.microsoft.com/privacystatement).

Pour les visites Microsoft Ads depuis les États-Unis, nos serveurs conservent l’identifiant de clic Microsoft pendant 90 jours, puis suppriment les identifiants expirés lors du nettoyage quotidien. Un code d’attribution aléatoire est transmis au Microsoft Store ; il ne contient ni l’identifiant de clic ni votre identité. Le navigateur conserve ce code jusqu’à 30 minutes dans sessionStorage, sans ajouter de cookies pour cette fonction. Lorsque les diagnostics sont activés, la version Windows du Store peut transmettre le code avec l’identifiant de l’appareil pour attribuer les premiers lancements ainsi que les paiements PRO, renouvellements et remboursements confirmés par Paddle. L’attribution sur le site respecte GPC et Do Not Track.

Si vous installez Zush depuis une publicité dans le Microsoft Store, le Store transmet à l’application l’identifiant de clic Microsoft de cette publicité. Lorsque les diagnostics sont activés, la version Windows du Store l’envoie à nos serveurs avec l’identifiant de l’appareil afin d’attribuer à la publicité le premier lancement ainsi que les paiements PRO, renouvellements et remboursements confirmés par Paddle. Cela s’applique dans tous les pays. Nous supprimons l’identifiant de clic au plus tard lors du nettoyage quotidien qui suit les 90 jours après le premier lancement. Si vous désactivez les diagnostics, il n’est pas envoyé.

### 5. Sécurité des données

Nous mettons en œuvre des mesures de sécurité raisonnables pour protéger vos informations contre l’accès, la divulgation ou la destruction non autorisés. Les clés API BYOK sont stockées localement dans le trousseau macOS et ne sont pas stockées durablement dans le backend Zush. Lorsqu’une clé BYOK est utilisée, elle est transmise uniquement lorsque nécessaire pour valider la clé et exécuter la requête du fournisseur sélectionné. Toutefois, aucune méthode de transmission sur Internet ni de stockage électronique n’est sûre à 100%.

### 6. Vos droits

Selon votre lieu de résidence, vous pouvez disposer de droits en vertu des lois sur la protection des données (comme le RGPD ou le CCPA), notamment le droit d’accéder, corriger ou supprimer vos données personnelles. Pour exercer ces droits, veuillez nous contacter.

### 7. Modifications de cette politique

Nous pouvons mettre à jour cette Politique de confidentialité de temps à autre. La date "Dernière mise à jour" reflétera les modifications les plus récentes.

### 8. Nous contacter

Pour toute question concernant cette Politique de confidentialité, contactez-nous à : [support@zushapp.com](mailto:support@zushapp.com)`,
    '/terms-of-service': `Bienvenue sur Zush. Ces Conditions de service ("Conditions") régissent votre utilisation des applications Zush pour macOS et Windows, du site zushapp.com, des services backend de Zush et du serveur MCP de Zush (ensemble, le "Service"), fournis par Kirill Isachenko ("nous", "notre" ou "nos"). En téléchargeant, installant ou utilisant Zush, vous acceptez d’être lié par ces Conditions.

### 1. Description du Service

Zush est un utilitaire desktop pour macOS et Windows conçu pour aider les utilisateurs à organiser, renommer et gérer les métadonnées de fichiers avec l’intelligence artificielle (IA). Les fonctions incluent le renommage automatique d’images, de fichiers design, d’audio, de vidéos et de documents pris en charge, y compris les PDF et fichiers iWork, des modèles réutilisables, 145+ blocs de nommage, le tagging intelligent des métadonnées (tags Finder sur macOS, propriétés de fichiers sur Windows et métadonnées Spotlight), la surveillance de dossiers avec exclusions par type de fichier, des contrôles optionnels de prompts IA personnalisés pour le renommage et le tagging, le renommage depuis le menu contextuel du Finder sur macOS, le traitement cloud BYOK et le mode IA hors ligne avec des modèles locaux privés via Ollama.

### 2. Licence logicielle

Nous vous accordons une licence non exclusive, non transférable, révocable et limitée pour utiliser Zush à des fins personnelles ou professionnelles internes sur des appareils macOS ou Windows que vous possédez ou contrôlez, sous réserve de ces Conditions.

### 3. Achats et paiements

**3.1 Version 🌟 PRO**
FREE inclut 50 renommages partagés entre IA cloud, BYOK et IA hors ligne. La mise à niveau "🌟 PRO" supprime cette limite et inclut les fonctions PRO avancées actuelles. Les prix actuels sont affichés dans l’application et sur le site.

**3.2 Offres tarifaires**
Nous proposons une utilisation gratuite plus deux offres PRO payantes :

- **Zush Free** : 50 renommages partagés entre IA cloud, BYOK et IA hors ligne.
- **Zush PRO** : Monthly à ${PRO_PRICING.monthly.usd} $/mois ou One-Time à ${PRO_PRICING.oneTime.usd} $. Les deux suppriment la limite de renommage pour l’IA cloud, BYOK et l’IA hors ligne.

La limite FREE de 50 renommages est partagée entre IA cloud, BYOK et IA hors ligne et ne se réinitialise pas. Les offres PRO payantes suppriment cette limite.

**3.3 Limites d’usage**
La version gratuite comporte des limites d’usage pour les fonctions cloud assistées par IA. Les offres PRO payantes suppriment la limite de renommage cloud, sous réserve de protections techniques raisonnables. Les limites actuelles sont affichées dans l’application.

**3.5 Marchand officiel**
Les achats effectués sur notre site et dans les applications Zush, y compris la version Microsoft Store, sont traités par notre revendeur en ligne [Paddle.com](https://www.paddle.com). Paddle est le marchand officiel de ces commandes et gère les demandes liées aux paiements et aux remboursements.

Les achats effectués via le Mac App Store sont traités par Apple selon ses propres conditions de paiement, de remboursement et de compte.

**3.6 Remboursements**
Les demandes de remboursement sont traitées par l’entreprise qui a encaissé votre paiement, Paddle ou Apple, selon sa propre politique. Consultez notre [politique de remboursement](/refund-policy) pour savoir comment faire une demande.

### 4. Fonctions IA et précision

Zush utilise l’intelligence artificielle pour analyser les fichiers et générer des suggestions de noms et de métadonnées.

- Responsabilité de l’utilisateur : puisque l’IA peut parfois produire des résultats incorrects ou inattendus, vous êtes responsable de vérifier toute modification apportée par le Service à vos fichiers.
- Instructions fournies par l’utilisateur : si vous saisissez des prompts de renommage, de tagging ou tout autre texte de personnalisation, ces instructions sont traitées avec la requête d’analyse. En modes Cloud ou BYOK, cela signifie qu’elles sont envoyées via l’infrastructure backend de Zush au fournisseur IA concerné. En mode IA hors ligne, elles sont traitées par votre modèle local.
- IA locale : si vous activez le mode IA hors ligne, vous êtes responsable de l’installation, de l’exécution, de la mise à jour et du choix de vos modèles Ollama locaux. La qualité, la vitesse, l’espace de stockage utilisé et la disponibilité des modèles locaux dépendent de votre appareil et de votre installation Ollama.
- Absence de garantie : nous ne garantissons pas l’exactitude, l’exhaustivité ou la fiabilité absolue des informations générées par les fonctions IA.
- Assistants IA et MCP : vous pouvez connecter des assistants IA tiers à Zush via le serveur MCP de Zush. Vous choisissez et autorisez ces assistants, et leurs propres conditions s’appliquent. Les actions effectuées par un assistant via le serveur MCP de Zush sont considérées comme les vôtres. Les modifications peuvent être appliquées sans autre confirmation dans Zush : vérifiez donc les modifications proposées et conservez des sauvegardes de vos fichiers importants.

### 5. Limites d’usage et utilisation équitable

La version gratuite de Zush inclut des limites d’usage (par exemple un nombre limité de fichiers traités par IA). Nous nous réservons le droit de surveiller l’usage et de suspendre les comptes qui tentent de contourner ces limites ou adoptent un comportement abusif.

### 6. Propriété intellectuelle

Tous les droits, titres et intérêts relatifs à Zush (hors contenu fourni par l’utilisateur) restent la propriété exclusive de Kirill Isachenko. "Zush" et ses logos associés sont des marques de Kirill Isachenko.

### 7. Vos fichiers et contenus

Vous êtes responsable des fichiers que vous traitez avec Zush et devez avoir le droit de les traiter. N’utilisez pas Zush pour traiter des contenus dont la détention ou la diffusion est illégale.

Zush traite les fichiers automatiquement. Nous n’examinons pas leur contenu et ne vérifions pas s’il est licite. Les fournisseurs d’IA cloud appliquent leurs propres règles d’utilisation et peuvent refuser ou bloquer des requêtes. Nous pouvons suspendre l’accès si nous apprenons l’existence d’une violation, et répondre aux demandes légales des autorités.

### 8. Conduite de l’utilisateur

Vous acceptez de ne pas :

- faire de l’ingénierie inverse, décompiler ou désassembler l’application, ni utiliser des outils d’IA à cette fin, sauf si la loi applicable l’autorise expressément.
- utiliser le Service à des fins illégales.
- tenter d’obtenir un accès non autorisé à nos services backend ou systèmes de licence.
- accéder au backend de Zush autrement que par les applications Zush officielles ou le serveur MCP de Zush.
- extraire ou tenter d’extraire des prompts, des instructions de modèle ou d’autres éléments non publics du Service.
- utiliser le Service pour constituer des jeux de données destinés à entraîner ou à améliorer un modèle d’IA ou un service concurrent.
- vendre, partager ou transférer des clés de licence ou des comptes à des tiers.
- contourner ou réinitialiser les limites de l’offre gratuite, par exemple en modifiant les identifiants d’appareil, en créant plusieurs comptes, en réinstallant Zush ou en utilisant les résultats d’aperçu pour renommer des fichiers en dehors de Zush afin d’éviter ces limites.
- utiliser des scripts, des bots ou des agents IA pour obtenir une utilisation gratuite répétée.
- permettre ou demander à un agent IA ou à tout autre tiers de faire ce que ces Conditions interdisent.

### 9. Résiliation

Nous pouvons suspendre ou résilier votre licence si vous enfreignez ces Conditions. Les sections relatives à la propriété intellectuelle, à la limitation de responsabilité et au droit applicable restent en vigueur après la résiliation.

### 10. Limitation de responsabilité

DANS LA MESURE MAXIMALE AUTORISÉE PAR LA LOI, KIRILL ISACHENKO NE SERA PAS RESPONSABLE DES DOMMAGES INDIRECTS, ACCESSOIRES, SPÉCIAUX, CONSÉCUTIFS OU PUNITIFS, NI DES PERTES DE PROFITS OU DE REVENUS, NI DES PERTES DE DONNÉES (Y COMPRIS PERTE OU CORRUPTION DE FICHIERS), RÉSULTANT DE VOTRE UTILISATION DU SERVICE.

### 11. Exclusion de garanties

LE SERVICE EST FOURNI "TEL QUEL" ET "SELON DISPONIBILITÉ", SANS GARANTIE D’AUCUNE SORTE, EXPRESSE OU IMPLICITE.

### 12. Droit applicable

Ces Conditions sont régies et interprétées conformément aux lois de Thaïlande, Phuket, sans égard aux principes de conflit de lois.

### 13. Modifications des Conditions

Nous pouvons mettre à jour ces Conditions de temps à autre. Nous vous informerons des changements en mettant à jour la date "Dernière mise à jour" en haut de ce document ou via une notification dans l’application.

### 14. Coordonnées

Pour toute question concernant ces Conditions, contactez-nous à : [support@zushapp.com](mailto:support@zushapp.com)`,
    '/refund-policy': `Nous voulons que vous soyez satisfait de Zush. Les remboursements sont gérés par l’entreprise qui a traité votre paiement, selon sa propre politique. Son nom figure sur votre reçu.

### Achats via Paddle

Les achats effectués sur notre site et dans les applications Zush, y compris la version Microsoft Store, sont traités par Paddle, notre marchand officiel. Nous offrons une garantie de remboursement de 14 jours à compter de la date d’achat. La [politique de remboursement de Paddle](https://www.paddle.com/legal/refund-policy) s’applique également :

- Pour bénéficier de la garantie, demandez votre remboursement dans les 14 jours suivant la date d’achat. Paddle effectue le remboursement.
- Si la loi de votre pays vous accorde un droit de rétractation ou d’annulation, il s’applique comme décrit dans la politique de Paddle.
- Pour demander un remboursement, utilisez le lien figurant sur votre reçu Paddle ou rendez-vous sur [paddle.net](https://paddle.net).
- Les remboursements approuvés sont versés si possible sur votre moyen de paiement initial, dans les 14 jours suivant l’approbation. Votre banque peut avoir besoin d’un délai supplémentaire pour afficher le crédit.
- L’accès PRO prend fin dès qu’un achat est remboursé.

### Achats via le Mac App Store

Apple traite ces achats et décide des remboursements selon ses propres conditions. Faites votre demande sur [reportaproblem.apple.com](https://reportaproblem.apple.com). Nous ne pouvons pas rembourser nous-mêmes les achats effectués sur le Mac App Store.

### Abonnements mensuels

Les abonnements mensuels se renouvellent automatiquement jusqu’à leur résiliation. Résiliez un abonnement Paddle via le lien de votre e-mail de confirmation ou sur [paddle.net](https://paddle.net), et un abonnement Mac App Store dans les réglages de votre compte Apple. La résiliation arrête les paiements futurs, et PRO reste actif jusqu’à la fin de la période payée.

### Besoin d’aide ?

Si quelque chose ne fonctionne pas dans Zush ou si vous ne savez pas où envoyer votre demande, écrivez à [refund@zushapp.com](mailto:refund@zushapp.com) en indiquant votre numéro de commande et l’adresse e-mail utilisée pour l’achat.

### Vos droits légaux

Cette politique ne limite en rien les droits dont vous bénéficiez en tant que consommateur selon la loi de votre pays.

### Modifications de cette politique

Nous nous réservons le droit de modifier cette politique de remboursement à tout moment. Toute modification sera publiée sur cette page avec une date "Dernière mise à jour" actualisée.`,
  },
  'pt-br': {
    '/privacy-policy': `Esta Política de Privacidade explica como o Zush ("Kirill Isachenko", "nós", "nos" ou "nosso") coleta, usa e protege suas informações quando você usa nossos aplicativos para macOS e Windows e serviços relacionados.

### 1. Informações que coletamos

**1.1 Dados de conteúdo de arquivos**
Para oferecer recursos de organização e renomeação com IA, o Zush processa os arquivos que você seleciona ou monitora:

- **Arquivos visuais** como imagens, prévias RAW, SVGs e alguns PDFs podem ser convertidos em uma imagem de prévia compactada antes da análise.
- **Documentos compatíveis** como arquivos de texto, e-mails, planilhas, apresentações e alguns PDFs podem ser analisados usando texto extraído ou um resumo compacto gerado no seu dispositivo antes do envio da solicitação.

Seus arquivos originais em resolução completa não saem do seu dispositivo durante a operação normal na nuvem. Se você ativar o modo IA offline, a análise de arquivos compatíveis é executada por modelos locais privados via Ollama ou LM Studio em vez da nuvem do Zush ou provedores de IA de terceiros.

**1.2 Dados de prompts e instruções**
Se você usar o editor de prompts de IA ou outros recursos de personalização, o texto do prompt personalizado de renomeação e de tags que você inserir será enviado com a solicitação de análise para que o provedor de IA siga suas instruções.

**1.3 Identificador do dispositivo**
Um identificador anônimo do dispositivo (UUID da máquina) é enviado com cada solicitação de análise para controle de uso, limitação de taxa e aplicação da licença. Esse identificador não contém informações pessoais.

No Windows, a versão gratuita também pode enviar um identificador do PC em formato de hash. Ele nos permite aplicar a cota gratuita uma vez por PC, inclusive após uma reinstalação, e evitar uso indevido. O identificador original não é enviado, e o hash não é usado para publicidade. Nós o mantemos enquanto a cota gratuita estiver em vigor.

**1.4 Dados de licença e uso**
Coletamos as informações necessárias para gerenciar sua licença e aplicar limites de uso:

- Endereço de e-mail: fornecido durante o processo de compra.
- Status da licença: informações sobre sua licença ou assinatura PRO.
- Contagens de uso: acompanhamos o número de arquivos processados por IA para gerenciar limites de uso.

**1.5 Informações de pagamento**
Não armazenamos nem processamos os dados do seu cartão de crédito. Todos os pagamentos são processados com segurança pelos nossos processadores: [Paddle.com](https://www.paddle.com) (compras no nosso site e nos aplicativos Zush, incluindo a versão da Microsoft Store) e [Apple](https://www.apple.com/legal/privacy/) (compras na Mac App Store). Consulte as políticas de privacidade deles para mais detalhes.

Para compras em lojas, o Zush envia identificadores de produto e transação da loja ao backend do Zush para verificar o direito ao PRO, restaurar compras, prevenir abuso e manter o status da conta.

### 2. Como usamos suas informações

Usamos as informações coletadas para:

- fornecer e manter o Serviço.
- processar e verificar sua licença PRO.
- analisar arquivos com IA para gerar nomes descritivos, tags e metadados.
- aplicar instruções personalizadas de renomeação ou tags que você escolha fornecer.
- enviar avisos técnicos, atualizações e mensagens de suporte.

### 3. Processamento de dados e IA

O Zush envia cargas de análise de arquivos a serviços de IA de terceiros:

- **Fluxo padrão (Zush Cloud AI):** dependendo do plano, uso, tipo de arquivo, disponibilidade e roteamento de fallback, as solicitações de análise e de organização de pastas são encaminhadas pelos servidores do Zush para Google Gemini, OpenRouter ou Alibaba Cloud Model Studio (Qwen). O OpenRouter encaminha a solicitação ao provedor que serve o modelo selecionado, como modelos DeepSeek hospedados por parceiros de inferência do OpenRouter. Solicitações de transcrição de áudio são enviadas ao Groq.
- **Processamento global do Qwen:** quando o escopo de implantação Global do Alibaba Cloud Model Studio é usado, os dados estáticos da solicitação permanecem na região selecionada dos EUA (Virgínia), enquanto dados transitórios de inferência criptografados podem ser processados em nós disponíveis em outras regiões, inclusive dentro ou fora da China. Os dados transitórios de inferência não são armazenados pelo nó de inferência. Usuários com requisitos geográficos de residência de dados devem usar a IA offline ou uma configuração BYOK que atenda a esses requisitos.
- **Bring Your Own Key (BYOK):** usuários de todos os planos podem configurar suas próprias chaves de API para Google Gemini, OpenRouter, OpenAI ou Anthropic Claude. As chaves BYOK são armazenadas localmente no armazenamento seguro do sistema. No modo BYOK, a chave é enviada ao backend do Zush e ao provedor selecionado apenas para validar a chave e processar solicitações de IA. Com o OpenRouter, tanto o OpenRouter quanto o provedor do modelo selecionado podem processar a solicitação. O backend do Zush não armazena chaves BYOK permanentemente.
- **Modo IA offline:** usuários de todos os planos podem processar arquivos compatíveis com modelos locais privados via Ollama ou LM Studio. No modo IA offline, o conteúdo de análise é processado no dispositivo do usuário e não é enviado aos servidores do Zush nem a provedores de IA de terceiros para análise. O Zush ainda pode contatar serviços de backend para licenciamento, atualizações, suporte ou verificações operacionais sem conteúdo.

**O que é enviado nos modos Cloud e BYOK:** dependendo do tipo de arquivo, isso pode incluir uma imagem de prévia compactada, texto extraído do documento ou um resumo compacto do conteúdo, além de tipo MIME, extensão, preferência de idioma, configurações de regeneração e BYOK, identificador anônimo do dispositivo e qualquer prompt personalizado de renomeação ou tags enviado. Algumas solicitações também podem incluir metadados básicos, como o nome do arquivo, para gerar sugestões melhores.

**O que não é enviado automaticamente:** conteúdos originais em resolução completa e caminhos de pastas locais não são enviados como campos separados. Porém, se informações pessoais aparecerem em uma prévia, texto extraído ou prompt personalizado, essas informações podem ser processadas como parte da solicitação.

**Retenção de dados:** prévias, textos extraídos, resumos e prompts personalizados são processados para análise em tempo real. O Zush não armazena conteúdo de arquivos após o processamento como parte da operação normal e não armazena intencionalmente prompts personalizados como recurso do aplicativo. Dados enviados ainda podem ser processados ou retidos por provedores de IA de terceiros conforme seus próprios termos. O conteúdo dos seus arquivos e prompts não é usado pelo Zush para treinar nossos próprios modelos.

**Assistentes de IA conectados por MCP:** se você conectar um assistente de IA ao Zush, o Zush compartilha com ele as informações necessárias para responder aos seus pedidos, como nomes de arquivos, locais de pastas, nomes e tags sugeridos, além do seu plano e uso. O assistente e o provedor dele processam essas informações de acordo com os próprios termos de privacidade. Isso também vale quando o Zush usa um modelo de IA local: a análise dos arquivos fica no seu dispositivo, mas os resultados compartilhados com o assistente podem ser enviados ao provedor dele. Você pode desconectar um assistente ou desativar o Zush MCP a qualquer momento.

**Verificações de segurança e solicitações legais:** não analisamos o conteúdo dos arquivos que você processa. Os provedores de IA na nuvem podem verificar automaticamente se as solicitações contêm conteúdo que viole as políticas de uso deles e tratam essas solicitações conforme os próprios termos. Podemos divulgar informações que mantemos, como registros de licença, dispositivo e uso, quando a lei exigir.

### 4. Serviços de terceiros

Compartilhamos dados com os seguintes provedores:

- **Provedores de IA:** Google Gemini, [OpenRouter](https://openrouter.ai/privacy) e seus provedores de modelos, [Alibaba Cloud Model Studio (Qwen)](https://www.alibabacloud.com/help/en/model-studio/privacy-notice) e Groq (transcrição de áudio). Com BYOK: Google Gemini, OpenRouter e seus provedores de modelos, OpenAI ou Anthropic Claude.
- **Runtime local de IA:** Ollama ou LM Studio, se você instalar um deles e selecioná-lo no Zush. Ambos rodam no seu dispositivo e são gerenciados pela sua instalação local.
- **Infraestrutura em nuvem:** Supabase (banco de dados backend, licenciamento e relay de API).
- **Processadores de pagamento:** [Paddle.com](https://www.paddle.com) (compras no nosso site e nos aplicativos Zush, incluindo a versão da Microsoft Store), [Apple](https://www.apple.com/legal/privacy/) (compras na Mac App Store).
- **Rastreamento de erros:** Sentry (relatórios anônimos de falhas e erros).
- **Análise de uso:** TelemetryDeck (analytics de produto com foco em privacidade) e PostHog (analytics de site com foco em privacidade).

Cada provedor terceirizado processa dados de acordo com suas próprias políticas de privacidade. Recomendamos que você as revise.

### 4.1 Microsoft Advertising (UET)

Para visitantes nos Estados Unidos, o site usa Microsoft Universal Event Tracking (UET) para atribuir visitas e cliques nos botões de download do Windows aos anúncios. A Microsoft pode receber endereços IP, informações do navegador, URLs das páginas e identificadores de cliques publicitários e cookies. O UET não é carregado fora dos Estados Unidos, quando o país é desconhecido ou quando Global Privacy Control (GPC) ou Do Not Track está ativado. Um clique não confirma o download concluído nem a instalação. Nenhum popup de consentimento é exibido. Consulte a [Declaração de Privacidade da Microsoft](https://privacy.microsoft.com/privacystatement).

Para visitas do Microsoft Ads provenientes dos EUA, os nossos servidores guardam o identificador de clique da Microsoft durante 90 dias e eliminam os identificadores expirados na limpeza diária. É enviado à Microsoft Store um código de atribuição aleatório, que não contém o identificador de clique nem a sua identidade. O navegador mantém o código até 30 minutos no sessionStorage, sem adicionar cookies para esta função. Com os diagnósticos ativados, a versão Windows da Store pode enviar o código juntamente com o identificador do dispositivo para atribuir primeiros arranques e pagamentos PRO, renovações e reembolsos confirmados pela Paddle. A atribuição no site respeita GPC e Do Not Track.

Se instalar o Zush a partir de um anúncio na Microsoft Store, a Store transmite à aplicação o identificador de clique da Microsoft desse anúncio. Com os diagnósticos ativados, a versão Windows da Store envia-o aos nossos servidores juntamente com o identificador do dispositivo, para atribuir ao anúncio o primeiro arranque e os pagamentos PRO, renovações e reembolsos confirmados pela Paddle. Isto aplica-se em todos os países. Eliminamos o identificador de clique, o mais tardar, na limpeza diária após 90 dias a contar do primeiro arranque. Se desativar os diagnósticos, não é enviado.

### 5. Segurança dos dados

Implementamos medidas de segurança razoáveis para proteger suas informações contra acesso, divulgação ou destruição não autorizados. Chaves de API BYOK são armazenadas localmente no macOS Keychain e não são armazenadas permanentemente no backend do Zush. Quando BYOK é usado, a chave é transmitida apenas quando necessário para validar a chave e concluir a solicitação do provedor selecionado. No entanto, nenhum método de transmissão pela Internet ou armazenamento eletrônico é 100% seguro.

### 6. Seus direitos

Dependendo da sua localização, você pode ter direitos sob leis de proteção de dados (como GDPR ou CCPA), incluindo o direito de acessar, corrigir ou excluir seus dados pessoais. Para exercer esses direitos, entre em contato conosco.

### 7. Alterações nesta política

Podemos atualizar esta Política de Privacidade de tempos em tempos. A data "Última atualização" refletirá as mudanças mais recentes.

### 8. Fale conosco

Se você tiver dúvidas sobre esta Política de Privacidade, entre em contato: [support@zushapp.com](mailto:support@zushapp.com)`,
    '/terms-of-service': `Bem-vindo ao Zush. Estes Termos de Serviço ("Termos") regem o uso dos aplicativos Zush para macOS e Windows, do site zushapp.com, dos serviços de backend do Zush e do servidor MCP do Zush (em conjunto, o "Serviço"), fornecidos por Kirill Isachenko ("nós", "nos" ou "nosso"). Ao baixar, instalar ou usar o Zush, você concorda com estes Termos.

### 1. Descrição do Serviço

Zush é um utilitário desktop para macOS e Windows criado para ajudar usuários a organizar, renomear e gerenciar metadados de arquivos usando inteligência artificial (IA). Os recursos incluem renomeação automática para imagens, arquivos de design, áudio, vídeos e documentos compatíveis, incluindo PDFs e arquivos iWork, modelos reutilizáveis, 145+ blocos de nomes, tags inteligentes de metadados (tags do Finder no macOS, propriedades de arquivo no Windows e metadados do Spotlight), monitoramento de pastas com exclusões por tipo de arquivo, controles opcionais de prompts personalizados para renomeação e tags, renomeação pelo menu de contexto do Finder no macOS, processamento cloud BYOK e modo IA offline com modelos locais privados via Ollama.

### 2. Licença de software

Concedemos a você uma licença não exclusiva, intransferível, revogável e limitada para usar o Zush para fins pessoais ou comerciais internos em dispositivos macOS ou Windows que você possua ou controle, sujeita a estes Termos.

### 3. Compras e pagamentos

**3.1 Versão 🌟 PRO**
O FREE inclui 50 renomeações compartilhadas entre Cloud AI, BYOK e IA offline. O upgrade "🌟 PRO" remove esse limite e inclui os recursos PRO avançados atuais. Os preços atuais são exibidos no aplicativo e no site.

**3.2 Planos de preço**
Oferecemos uso gratuito mais dois planos PRO pagos:

- **Zush Free**: 50 renomeações compartilhadas entre Cloud AI, BYOK e IA offline.
- **Zush PRO**: Monthly por ${PRO_PRICING.monthly.label}/mês ou One-Time por ${PRO_PRICING.oneTime.label}. Ambos removem o limite de renomeações em Cloud AI, BYOK e IA offline.

O limite FREE de 50 renomeações é compartilhado entre Cloud AI, BYOK e IA offline e não é redefinido. Os planos PRO pagos removem esse limite.

**3.3 Limites de uso**
A versão gratuita tem limites de uso para recursos cloud com IA. Planos PRO pagos removem o limite de renomeação cloud, sujeitos a salvaguardas técnicas razoáveis. Os limites atuais são exibidos no aplicativo.

**3.5 Comerciante responsável**
As compras no nosso site e nos aplicativos Zush, incluindo a versão da Microsoft Store, são processadas pelo nosso revendedor online [Paddle.com](https://www.paddle.com). A Paddle é a Merchant of Record desses pedidos e responde a questões sobre pagamentos e reembolsos.

Compras feitas pela Mac App Store são processadas pela Apple conforme seus próprios termos de pagamento, reembolso e conta.

**3.6 Reembolsos**
Pedidos de reembolso são tratados pela empresa que processou seu pagamento, Paddle ou Apple, de acordo com a política dela. Veja na nossa [política de reembolso](/refund-policy) como fazer o pedido.

### 4. Recursos com IA e precisão

O Zush usa inteligência artificial para analisar arquivos e gerar sugestões de nomes e metadados.

- Responsabilidade do usuário: como a IA pode ocasionalmente produzir resultados incorretos ou inesperados, você é responsável por revisar e verificar qualquer alteração feita pelo Serviço nos seus arquivos.
- Instruções fornecidas pelo usuário: se você inserir prompts personalizados de renomeação, prompts de tags ou outro texto de personalização, essas instruções serão processadas com a solicitação de análise. Nos modos Cloud ou BYOK, isso significa enviá-las pela infraestrutura backend do Zush ao provedor de IA relevante. No modo IA offline, elas são processadas pelo seu modelo local.
- IA local: se você ativar o modo IA offline, você é responsável por instalar, executar, atualizar e escolher seus modelos locais do Ollama. Qualidade, velocidade, uso de armazenamento e disponibilidade dependem do seu dispositivo e da sua instalação do Ollama.
- Sem garantia: não garantimos a precisão, integridade ou confiabilidade absoluta de qualquer informação gerada pelos recursos de IA.
- Assistentes de IA e MCP: você pode conectar assistentes de IA de terceiros ao Zush pelo servidor MCP do Zush. Você escolhe e autoriza esses assistentes, e os termos deles se aplicam. As ações que um assistente realiza pelo servidor MCP do Zush são consideradas suas. As alterações podem ser aplicadas sem outra confirmação no Zush, portanto revise as alterações propostas e mantenha backups dos arquivos importantes.

### 5. Limites de uso e uso justo

A versão gratuita do Zush inclui limites de uso (por exemplo, um número limitado de arquivos processados por IA). Reservamo-nos o direito de monitorar o uso e suspender contas que tentem contornar esses limites ou pratiquem comportamento abusivo.

### 6. Propriedade intelectual

Todos os direitos, títulos e interesses sobre o Zush (excluindo conteúdo fornecido pelo usuário) permanecerão propriedade exclusiva de Kirill Isachenko. "Zush" e seus logotipos associados são marcas de Kirill Isachenko.

### 7. Seus arquivos e conteúdos

Você é responsável pelos arquivos que processa com o Zush e deve ter o direito de processá-los. Não use o Zush para processar conteúdo cuja posse ou distribuição seja ilegal.

O Zush processa os arquivos automaticamente. Não analisamos o conteúdo deles nem verificamos se é lícito. Os provedores de IA na nuvem aplicam as próprias políticas de uso e podem recusar ou bloquear solicitações. Podemos suspender o acesso se soubermos de uma violação e atender a solicitações legais das autoridades.

### 8. Conduta do usuário

Você concorda em não:

- fazer engenharia reversa, descompilar ou desmontar o aplicativo, nem usar ferramentas de IA para isso, exceto quando a lei aplicável permitir expressamente.
- usar o Serviço para qualquer finalidade ilegal.
- tentar obter acesso não autorizado aos nossos serviços backend ou sistemas de licenciamento.
- acessar o backend do Zush por outros meios que não os aplicativos oficiais do Zush ou o servidor MCP do Zush.
- extrair ou tentar extrair prompts, instruções de modelo ou outras partes não públicas do Serviço.
- usar o Serviço para criar conjuntos de dados destinados a treinar ou melhorar um modelo de IA ou serviço concorrente.
- vender, compartilhar ou transferir chaves de licença ou contas a terceiros.
- contornar ou redefinir os limites do plano gratuito, por exemplo alterando identificadores de dispositivo, criando várias contas, reinstalando o Zush ou usando os resultados da prévia para renomear arquivos fora do Zush a fim de evitar esses limites.
- usar scripts, bots ou agentes de IA para obter uso gratuito repetido.
- permitir ou instruir um agente de IA ou qualquer outro terceiro a fazer algo que estes Termos proíbem.

### 9. Rescisão

Podemos suspender ou encerrar sua licença se você violar estes Termos. As seções sobre propriedade intelectual, limitação de responsabilidade e lei aplicável continuam em vigor após o encerramento.

### 10. Limitação de responsabilidade

NA EXTENSÃO MÁXIMA PERMITIDA POR LEI, KIRILL ISACHENKO NÃO SERÁ RESPONSÁVEL POR DANOS INDIRETOS, INCIDENTAIS, ESPECIAIS, CONSEQUENCIAIS OU PUNITIVOS, OU POR PERDA DE LUCROS OU RECEITAS, OU PERDA DE DADOS (INCLUINDO PERDA OU CORRUPÇÃO DE ARQUIVOS), DECORRENTES DO USO DO SERVIÇO.

### 11. Isenção de garantias

O SERVIÇO É FORNECIDO "NO ESTADO EM QUE SE ENCONTRA" E "CONFORME DISPONÍVEL", SEM GARANTIAS DE QUALQUER TIPO, EXPRESSAS OU IMPLÍCITAS.

### 12. Lei aplicável

Estes Termos serão regidos e interpretados de acordo com as leis da Tailândia, Phuket, sem considerar seus princípios de conflito de leis.

### 13. Alterações nos Termos

Podemos atualizar estes Termos de tempos em tempos. Notificaremos você sobre mudanças atualizando a data "Última atualização" no topo deste documento ou por uma notificação no aplicativo.

### 14. Informações de contato

Se você tiver dúvidas sobre estes Termos, entre em contato: [support@zushapp.com](mailto:support@zushapp.com)`,
    '/refund-policy': `Queremos que você fique satisfeito com o Zush. Os reembolsos são tratados pela empresa que processou seu pagamento, de acordo com a política dela. O recibo mostra qual é.

### Compras pela Paddle

As compras no nosso site e nos aplicativos Zush, incluindo a versão da Microsoft Store, são processadas pela Paddle, nossa Merchant of Record. Oferecemos garantia de reembolso de 14 dias a partir da data da compra. Também vale a [política de reembolso da Paddle](https://www.paddle.com/legal/refund-policy):

- Para usar a garantia, peça o reembolso em até 14 dias a partir da data da compra. A Paddle processa o reembolso.
- Se a lei do seu país der a você o direito de arrependimento ou cancelamento, ele se aplica conforme descrito na política da Paddle.
- Para pedir reembolso, use o link no recibo da Paddle ou acesse [paddle.net](https://paddle.net).
- Os reembolsos aprovados voltam para o método de pagamento original, quando possível, em até 14 dias após a aprovação. Seu banco pode levar mais tempo para mostrar o crédito.
- O acesso PRO termina quando a compra é reembolsada.

### Compras pela Mac App Store

A Apple processa essas compras e decide sobre os reembolsos de acordo com os próprios termos. Faça o pedido em [reportaproblem.apple.com](https://reportaproblem.apple.com). Nós não podemos reembolsar compras feitas na Mac App Store.

### Assinaturas mensais

Os planos mensais são renovados automaticamente até você cancelar. Cancele assinaturas da Paddle pelo link no e-mail de confirmação ou em [paddle.net](https://paddle.net), e assinaturas da Mac App Store nos ajustes da sua conta Apple. O cancelamento interrompe cobranças futuras, e o PRO continua ativo até o fim do período pago.

### Precisa de ajuda?

Se algo no Zush não funcionar ou se você não souber para onde enviar o pedido, escreva para [refund@zushapp.com](mailto:refund@zushapp.com) com o número do pedido e o e-mail usado na compra.

### Seus direitos legais

Nada nesta política limita os direitos do consumidor garantidos pela lei do seu país.

### Alterações nesta política

Reservamo-nos o direito de modificar esta política de reembolso a qualquer momento. Qualquer alteração será publicada nesta página com uma data "Última atualização" atualizada.`,
  },
  es: {
    '/privacy-policy': `Esta Política de privacidad explica cómo Zush ("Kirill Isachenko", "nosotros" o "nuestro") recopila, usa y protege tu información cuando usas nuestras aplicaciones para macOS y Windows y los servicios relacionados.

### 1. Información que recopilamos

**1.1 Datos de contenido de archivos**
Para ofrecer funciones de organización y renombrado con IA, Zush procesa los archivos que seleccionas o monitoreas:

- **Archivos visuales** como imágenes, vistas previas RAW, SVG y algunos PDF pueden convertirse en una imagen de vista previa comprimida antes del análisis.
- **Documentos compatibles** como archivos de texto, correos, hojas de cálculo, presentaciones y algunos PDF pueden analizarse usando texto extraído o un resumen compacto generado en tu dispositivo antes de enviar la solicitud.

Tus archivos originales en resolución completa no salen de tu dispositivo durante la operación normal en la nube. Si activas el modo IA offline, el análisis de archivos compatibles se ejecuta con modelos locales privados mediante Ollama o LM Studio en lugar de la nube de Zush o proveedores de IA externos.

**1.2 Datos de prompts e instrucciones**
Si usas el editor de prompts de IA u otras funciones de personalización, el texto de prompt personalizado para renombrado y etiquetado que ingreses se envía con la solicitud de análisis para que el proveedor de IA pueda seguir tus instrucciones.

**1.3 Identificador del dispositivo**
Se envía un identificador anónimo del dispositivo (UUID de máquina) con cada solicitud de análisis para seguimiento de uso, limitación de tasa y aplicación de licencia. Este identificador no contiene información personal.

En Windows, la versión gratuita también puede enviar un identificador del PC en forma de hash. Nos permite aplicar la cuota gratuita una vez por PC, también después de una reinstalación, y evitar usos indebidos. El identificador original no se envía y el hash no se usa para publicidad. Lo conservamos mientras se aplique la cuota gratuita.

**1.4 Datos de licencia y uso**
Recopilamos información necesaria para gestionar tu licencia y aplicar límites de uso:

- Dirección de correo: proporcionada durante el proceso de compra.
- Estado de licencia: información sobre tu licencia o suscripción PRO.
- Conteos de uso: registramos la cantidad de archivos procesados por IA para gestionar límites de uso.

**1.5 Información de pago**
No almacenamos ni procesamos los datos de tu tarjeta de crédito. Todos los pagos son procesados de forma segura por nuestros procesadores: [Paddle.com](https://www.paddle.com) (compras en nuestro sitio web y en las aplicaciones Zush, incluida la versión de Microsoft Store) y [Apple](https://www.apple.com/legal/privacy/) (compras en Mac App Store). Consulta sus políticas de privacidad para más detalles.

Para compras en tiendas, Zush envía identificadores de producto y transacción de la tienda al backend de Zush para verificar el derecho PRO, restaurar compras, prevenir abuso y mantener el estado de cuenta.

### 2. Cómo usamos tu información

Usamos la información recopilada para:

- proporcionar y mantener el Servicio.
- procesar y verificar tu licencia PRO.
- analizar archivos con IA para generar nombres descriptivos, etiquetas y metadatos.
- aplicar instrucciones personalizadas de renombrado o etiquetado que decidas proporcionar.
- enviarte avisos técnicos, actualizaciones y mensajes de soporte.

### 3. Procesamiento de datos e IA

Zush envía payloads de análisis de archivos a servicios de IA de terceros:

- **Flujo predeterminado (Zush Cloud AI):** según el plan, el uso, el tipo de archivo, la disponibilidad y el enrutamiento de respaldo, las solicitudes de análisis y de organización de carpetas se envían mediante servidores de Zush a Google Gemini, OpenRouter o Alibaba Cloud Model Studio (Qwen). OpenRouter reenvía la solicitud al proveedor que sirve el modelo seleccionado, como modelos DeepSeek alojados por socios de inferencia de OpenRouter. Las solicitudes de transcripción de audio se envían a Groq.
- **Procesamiento global de Qwen:** cuando se utiliza el ámbito de despliegue Global de Alibaba Cloud Model Studio, los datos estáticos de la solicitud permanecen en la región seleccionada de EE. UU. (Virginia), mientras que los datos transitorios de inferencia cifrados pueden procesarse en nodos disponibles de otras regiones, incluso dentro o fuera de China. El nodo de inferencia no conserva los datos transitorios. Los usuarios con requisitos geográficos de residencia de datos deben usar IA sin conexión o un proveedor BYOK que cumpla esos requisitos.
- **Bring Your Own Key (BYOK):** usuarios de todos los planes pueden configurar sus propias claves API para Google Gemini, OpenRouter, OpenAI o Anthropic Claude. Las claves BYOK se almacenan localmente en el almacenamiento seguro del sistema. En modo BYOK, la clave se envía al backend de Zush y al proveedor seleccionado solo para validar la clave y procesar solicitudes de IA. Con OpenRouter, tanto OpenRouter como el proveedor del modelo seleccionado pueden procesar la solicitud. El backend de Zush no almacena permanentemente claves API BYOK.
- **Modo IA offline:** usuarios de todos los planes pueden procesar archivos compatibles con modelos locales privados mediante Ollama o LM Studio. En modo IA offline, el contenido de análisis se procesa en el dispositivo del usuario y no se envía a servidores de Zush ni a proveedores de IA externos para análisis. Zush puede seguir contactando servicios backend para licencias, actualizaciones, soporte o comprobaciones operativas sin contenido.

**Qué se envía en modos Cloud y BYOK:** según el tipo de archivo, puede incluir una imagen de vista previa comprimida, texto extraído del documento o un resumen compacto del contenido, junto con tipo MIME, extensión, preferencia de idioma, ajustes de regeneración y BYOK, identificador anónimo del dispositivo y cualquier prompt personalizado de renombrado o etiquetado que envíes. Algunas solicitudes también pueden incluir metadatos básicos como el nombre de archivo para generar mejores sugerencias.

**Qué no se envía automáticamente:** el contenido original en resolución completa y las rutas locales de carpetas no se envían como campos separados. Sin embargo, si aparece información personal en una vista previa, texto extraído o prompt personalizado, esa información puede procesarse como parte de la solicitud.

**Retención de datos:** las vistas previas, textos extraídos, resúmenes y prompts personalizados se procesan para análisis en tiempo real. Zush no almacena contenido de archivos después del procesamiento como parte de la operación normal y no almacena intencionalmente prompts personalizados como función de la app. Los datos enviados aún pueden ser procesados o retenidos por proveedores de IA externos según sus propios términos. El contenido de tus archivos y prompts no es usado por Zush para entrenar nuestros propios modelos.

**Asistentes de IA conectados mediante MCP:** si conectas un asistente de IA a Zush, Zush comparte con él la información necesaria para responder a tus solicitudes, como nombres de archivos, ubicaciones de carpetas, nombres y etiquetas sugeridos, y tu plan y uso. El asistente y su proveedor procesan esta información según sus propios términos de privacidad. Esto también se aplica cuando Zush usa un modelo de IA local: el análisis de archivos permanece en tu dispositivo, pero los resultados compartidos con el asistente pueden enviarse a su proveedor. Puedes desconectar un asistente o desactivar Zush MCP en cualquier momento.

**Controles de seguridad y solicitudes legales:** no revisamos el contenido de los archivos que procesas. Los proveedores de IA en la nube pueden analizar automáticamente las solicitudes para detectar contenido que infrinja sus políticas de uso y las gestionan según sus propios términos. Podemos divulgar la información que tenemos, como registros de licencia, dispositivo y uso, cuando la ley lo exija.

### 4. Servicios de terceros

Compartimos datos con los siguientes proveedores:

- **Proveedores de IA:** Google Gemini, [OpenRouter](https://openrouter.ai/privacy) y sus proveedores de modelos, [Alibaba Cloud Model Studio (Qwen)](https://www.alibabacloud.com/help/en/model-studio/privacy-notice) y Groq (transcripción de audio). Con BYOK: Google Gemini, OpenRouter y sus proveedores de modelos, OpenAI o Anthropic Claude.
- **Runtime local de IA:** Ollama o LM Studio, si instalas uno de ellos y lo seleccionas en Zush. Ambos se ejecutan en tu dispositivo y los gestiona tu instalación local.
- **Infraestructura cloud:** Supabase (base de datos backend, licencias y relay API).
- **Procesadores de pago:** [Paddle.com](https://www.paddle.com) (compras en nuestro sitio web y en las aplicaciones Zush, incluida la versión de Microsoft Store), [Apple](https://www.apple.com/legal/privacy/) (compras en Mac App Store).
- **Seguimiento de errores:** Sentry (informes anónimos de fallos y errores).
- **Analítica de uso:** TelemetryDeck (analítica de producto centrada en privacidad) y PostHog (analítica web centrada en privacidad).

Cada proveedor tercero procesa datos según sus propias políticas de privacidad. Te recomendamos revisarlas.

### 4.1 Microsoft Advertising (UET)

Para visitantes en Estados Unidos, el sitio usa Microsoft Universal Event Tracking (UET) para atribuir visitas y clics en los botones de descarga de Windows a los anuncios. Microsoft puede recibir direcciones IP, información del navegador, URL de páginas e identificadores de clics publicitarios y cookies. UET no se carga fuera de Estados Unidos, si el país es desconocido o si Global Privacy Control (GPC) o Do Not Track está activado. Un clic no confirma una descarga completada ni una instalación. No se muestra ningún popup de consentimiento. Consulta la [Declaración de privacidad de Microsoft](https://privacy.microsoft.com/privacystatement).

Para las visitas de Microsoft Ads desde Estados Unidos, nuestros servidores guardan el identificador de clic de Microsoft durante 90 días y eliminan los identificadores caducados en la limpieza diaria. Se envía a Microsoft Store un código de atribución aleatorio que no contiene el identificador de clic ni tu identidad. El navegador conserva el código hasta 30 minutos en sessionStorage, sin añadir cookies para esta función. Con los diagnósticos activados, la versión Windows de Store puede enviar el código junto con el identificador del dispositivo para atribuir primeros inicios y pagos PRO, renovaciones y reembolsos confirmados por Paddle. La atribución en la web respeta GPC y Do Not Track.

Si instalas Zush desde un anuncio en Microsoft Store, la tienda transmite a la aplicación el identificador de clic de Microsoft de ese anuncio. Con los diagnósticos activados, la versión Windows de Store lo envía a nuestros servidores junto con el identificador del dispositivo para atribuir al anuncio el primer inicio y los pagos PRO, renovaciones y reembolsos confirmados por Paddle. Esto se aplica en todos los países. Eliminamos el identificador de clic, como muy tarde, en la limpieza diaria posterior a los 90 días desde el primer inicio. Si desactivas los diagnósticos, no se envía.

### 5. Seguridad de datos

Implementamos medidas de seguridad razonables para proteger tu información contra acceso, divulgación o destrucción no autorizados. Las claves API BYOK se almacenan localmente en macOS Keychain y no se almacenan permanentemente en el backend de Zush. Cuando se usa BYOK, la clave se transmite solo cuando es necesario para validar la clave y completar la solicitud del proveedor seleccionado. Sin embargo, ningún método de transmisión por Internet o almacenamiento electrónico es 100% seguro.

### 6. Tus derechos

Según tu ubicación, puedes tener derechos bajo leyes de protección de datos (como GDPR o CCPA), incluido el derecho a acceder, corregir o eliminar tus datos personales. Para ejercer estos derechos, contáctanos.

### 7. Cambios a esta política

Podemos actualizar esta Política de privacidad de vez en cuando. La fecha "Última actualización" reflejará los cambios más recientes.

### 8. Contacto

Si tienes preguntas sobre esta Política de privacidad, contáctanos en: [support@zushapp.com](mailto:support@zushapp.com)`,
    '/terms-of-service': `Bienvenido a Zush. Estos Términos de servicio ("Términos") rigen tu uso de las aplicaciones Zush para macOS y Windows, el sitio web zushapp.com, los servicios backend de Zush y el servidor MCP de Zush (en conjunto, el "Servicio"), proporcionados por Kirill Isachenko ("nosotros" o "nuestro"). Al descargar, instalar o usar Zush, aceptas estos Términos.

### 1. Descripción del Servicio

Zush es una utilidad de escritorio para macOS y Windows diseñada para ayudar a organizar, renombrar y gestionar metadatos de archivos con inteligencia artificial (IA). Las funciones incluyen renombrado automático para imágenes, archivos de diseño, audio, videos y documentos compatibles, incluidos PDF y archivos iWork, plantillas reutilizables, 145+ bloques de nombres, etiquetado inteligente de metadatos (tags de Finder en macOS, propiedades de archivo en Windows y metadatos Spotlight), monitoreo de carpetas con exclusiones por tipo de archivo, controles opcionales de prompts personalizados para renombrado y etiquetado, renombrado desde el menú contextual de Finder en macOS, procesamiento cloud BYOK y modo IA offline con modelos locales privados mediante Ollama.

### 2. Licencia de software

Te otorgamos una licencia no exclusiva, intransferible, revocable y limitada para usar Zush con fines personales o comerciales internos en dispositivos macOS o Windows que poseas o controles, sujeta a estos Términos.

### 3. Compras y pagos

**3.1 Versión 🌟 PRO**
FREE incluye 50 renombrados compartidos entre Cloud AI, BYOK e IA offline. La actualización "🌟 PRO" elimina ese límite e incluye las funciones PRO avanzadas actuales. Los precios actuales se muestran en la app y en el sitio web.

**3.2 Planes de precios**
Ofrecemos uso gratuito más dos planes PRO pagos:

- **Zush Free**: 50 renombrados compartidos entre Cloud AI, BYOK e IA offline.
- **Zush PRO**: Monthly por ${PRO_PRICING.monthly.label}/mes o One-Time por ${PRO_PRICING.oneTime.label}. Ambos eliminan el límite de renombrados en Cloud AI, BYOK e IA offline.

El límite FREE de 50 renombrados se comparte entre Cloud AI, BYOK e IA offline y no se reinicia. Los planes PRO pagos eliminan ese límite.

**3.3 Límites de uso**
La versión gratuita tiene límites de uso para funciones cloud con IA. Los planes PRO pagos eliminan el límite de renombrado cloud, sujetos a protecciones técnicas razonables. Los límites actuales se muestran en la aplicación.

**3.5 Comerciante oficial**
Las compras en nuestro sitio web y en las aplicaciones Zush, incluida la versión de Microsoft Store, las procesa nuestro revendedor online [Paddle.com](https://www.paddle.com). Paddle es el Merchant of Record de estos pedidos y atiende las consultas sobre pagos y reembolsos.

Las compras realizadas mediante Mac App Store las procesa Apple bajo sus propios términos de pago, reembolso y cuenta.

**3.6 Reembolsos**
Las solicitudes de reembolso las gestiona la empresa que procesó tu pago, Paddle o Apple, según su propia política. Consulta en nuestra [política de reembolso](/refund-policy) cómo enviar una solicitud.

### 4. Funciones con IA y precisión

Zush usa inteligencia artificial para analizar archivos y generar sugerencias de nombres y metadatos.

- Responsabilidad del usuario: como la IA puede producir ocasionalmente resultados incorrectos o inesperados, eres responsable de revisar y verificar cualquier cambio realizado por el Servicio en tus archivos.
- Instrucciones proporcionadas por el usuario: si introduces prompts personalizados de renombrado, etiquetado u otro texto de personalización, esas instrucciones se procesan con la solicitud de análisis. En modos Cloud o BYOK, esto significa enviarlas mediante la infraestructura backend de Zush al proveedor de IA correspondiente. En modo IA offline, las procesa tu modelo local.
- IA local: si activas el modo IA offline, eres responsable de instalar, ejecutar, actualizar y elegir tus modelos locales de Ollama. La calidad, velocidad, uso de almacenamiento y disponibilidad dependen de tu dispositivo y de tu instalación de Ollama.
- Sin garantía: no garantizamos la precisión, integridad o fiabilidad absoluta de la información generada por las funciones de IA.
- Asistentes de IA y MCP: puedes conectar asistentes de IA de terceros a Zush mediante el servidor MCP de Zush. Tú eliges y autorizas esos asistentes, y se les aplican sus propios términos. Las acciones que un asistente realiza mediante el servidor MCP de Zush se consideran tuyas. Los cambios pueden aplicarse sin otra confirmación en Zush, así que revisa los cambios propuestos y guarda copias de seguridad de los archivos importantes.

### 5. Límites de uso y uso justo

La versión gratuita de Zush incluye límites de uso (por ejemplo, un número limitado de archivos procesados por IA). Nos reservamos el derecho de monitorear el uso y suspender cuentas que intenten eludir estos límites o tengan comportamiento abusivo.

### 6. Propiedad intelectual

Todos los derechos, títulos e intereses sobre Zush (excluido el contenido proporcionado por usuarios) seguirán siendo propiedad exclusiva de Kirill Isachenko. "Zush" y sus logotipos asociados son marcas comerciales de Kirill Isachenko.

### 7. Tus archivos y contenidos

Eres responsable de los archivos que procesas con Zush y debes tener derecho a procesarlos. No uses Zush para procesar contenido cuya posesión o distribución sea ilegal.

Zush procesa los archivos automáticamente. No revisamos su contenido ni comprobamos si es lícito. Los proveedores de IA en la nube aplican sus propias políticas de uso y pueden rechazar o bloquear solicitudes. Podemos suspender el acceso si tenemos conocimiento de una infracción y atender solicitudes legales de las autoridades.

### 8. Conducta del usuario

Aceptas no:

- aplicar ingeniería inversa, descompilar o desensamblar la aplicación, ni usar herramientas de IA para hacerlo, salvo que la ley aplicable lo permita expresamente.
- usar el Servicio para cualquier propósito ilegal.
- intentar obtener acceso no autorizado a nuestros servicios backend o sistemas de licencias.
- acceder al backend de Zush por medios distintos de las aplicaciones oficiales de Zush o el servidor MCP de Zush.
- extraer o intentar extraer prompts, instrucciones del modelo u otras partes no públicas del Servicio.
- usar el Servicio para crear conjuntos de datos destinados a entrenar o mejorar un modelo de IA o servicio competidor.
- vender, compartir o transferir claves de licencia o cuentas a terceros.
- eludir o restablecer los límites del plan gratuito, por ejemplo cambiando identificadores de dispositivo, creando varias cuentas, reinstalando Zush o usando los resultados de la vista previa para renombrar archivos fuera de Zush con el fin de evitar esos límites.
- usar scripts, bots o agentes de IA para obtener uso gratuito de forma repetida.
- permitir o indicar a un agente de IA o a cualquier otro tercero que haga algo que estos Términos prohíben.

### 9. Terminación

Podemos suspender o cancelar tu licencia si incumples estos Términos. Las secciones sobre propiedad intelectual, limitación de responsabilidad y ley aplicable seguirán vigentes después de la terminación.

### 10. Limitación de responsabilidad

EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY, KIRILL ISACHENKO NO SERÁ RESPONSABLE DE DAÑOS INDIRECTOS, INCIDENTALES, ESPECIALES, CONSECUENTES O PUNITIVOS, NI DE PÉRDIDAS DE BENEFICIOS O INGRESOS, NI DE PÉRDIDA DE DATOS (INCLUIDA PÉRDIDA O CORRUPCIÓN DE ARCHIVOS), DERIVADOS DE TU USO DEL SERVICIO.

### 11. Exclusión de garantías

EL SERVICIO SE PROPORCIONA "TAL CUAL" Y "SEGÚN DISPONIBILIDAD", SIN GARANTÍAS DE NINGÚN TIPO, EXPRESAS O IMPLÍCITAS.

### 12. Ley aplicable

Estos Términos se regirán e interpretarán de acuerdo con las leyes de Tailandia, Phuket, sin tener en cuenta sus principios de conflicto de leyes.

### 13. Cambios en los Términos

Podemos actualizar estos Términos de vez en cuando. Te notificaremos cualquier cambio actualizando la fecha "Última actualización" en la parte superior de este documento o mediante una notificación dentro de la app.

### 14. Información de contacto

Si tienes preguntas sobre estos Términos, contáctanos en: [support@zushapp.com](mailto:support@zushapp.com)`,
    '/refund-policy': `Queremos que estés satisfecho con Zush. Los reembolsos los gestiona la empresa que procesó tu pago, según su propia política. En tu recibo verás cuál es.

### Compras a través de Paddle

Las compras en nuestro sitio web y en las aplicaciones Zush, incluida la versión de Microsoft Store, las procesa Paddle, nuestro Merchant of Record. Ofrecemos una garantía de devolución de dinero de 14 días desde la fecha de compra. También se aplica la [política de reembolso de Paddle](https://www.paddle.com/legal/refund-policy):

- Para usar la garantía, solicita el reembolso dentro de los 14 días posteriores a la fecha de compra. Paddle procesa el reembolso.
- Si la ley de tu país te concede un derecho de desistimiento o cancelación, se aplica tal como se describe en la política de Paddle.
- Para solicitar un reembolso, usa el enlace de tu recibo de Paddle o entra en [paddle.net](https://paddle.net).
- Los reembolsos aprobados se abonan en tu método de pago original, cuando es posible, dentro de los 14 días posteriores a la aprobación. Tu banco puede tardar algo más en mostrar el abono.
- El acceso PRO termina cuando se reembolsa la compra.

### Compras a través de Mac App Store

Apple procesa estas compras y decide sobre los reembolsos según sus propios términos. Solicita el reembolso en [reportaproblem.apple.com](https://reportaproblem.apple.com). Nosotros no podemos reembolsar compras de Mac App Store.

### Suscripciones mensuales

Los planes mensuales se renuevan automáticamente hasta que los canceles. Cancela las suscripciones de Paddle desde el enlace de tu correo de confirmación o en [paddle.net](https://paddle.net), y las de Mac App Store en los ajustes de tu cuenta de Apple. Al cancelar se detienen los pagos futuros, y PRO sigue activo hasta el final del período pagado.

### ¿Necesitas ayuda?

Si algo no funciona en Zush o no sabes adónde enviar tu solicitud, escribe a [refund@zushapp.com](mailto:refund@zushapp.com) con tu número de pedido y el correo usado para la compra.

### Tus derechos legales

Nada en esta política limita los derechos que te corresponden como consumidor según la ley de tu país.

### Cambios a esta política

Nos reservamos el derecho de modificar esta política de reembolso en cualquier momento. Cualquier cambio se publicará en esta página con una fecha "Última actualización" actualizada.`,
  },
  nl: {
    '/privacy-policy': `Dit privacybeleid legt uit hoe Zush ("Kirill Isachenko", "wij", "ons" of "onze") je informatie verzamelt, gebruikt en beschermt wanneer je onze macOS- en Windows-apps en gerelateerde diensten gebruikt.

### 1. Informatie die we verzamelen

**1.1 Bestandsinhoudgegevens**
Om AI-gestuurde organisatie- en hernoemfuncties te bieden, verwerkt Zush de bestanden die je selecteert of bewaakt:

- **Visuele bestanden** zoals afbeeldingen, RAW-previews, SVG's en sommige PDF's kunnen vóór analyse worden omgezet naar een gecomprimeerde preview-afbeelding.
- **Ondersteunde documenten** zoals tekstbestanden, e-mails, spreadsheets, presentaties en sommige PDF's kunnen worden geanalyseerd met geëxtraheerde tekst of een compacte inhoudssamenvatting die op je apparaat wordt gegenereerd voordat het verzoek wordt verzonden.

Je originele bestanden in volledige resolutie verlaten je apparaat niet bij normale cloudwerking, behalve wanneer een begrensde audiopayload nodig is voor transcriptie of wanneer een iWork-bestand tijdelijk moet worden geconverteerd voor analyse. Als je Offline AI inschakelt, wordt ondersteunde bestandsanalyse uitgevoerd via private lokale modellen met Ollama of LM Studio in plaats van Zush cloud of externe AI-providers.

**1.2 Prompt- en instructiegegevens**
Als je de AI-prompteditor of andere promptaanpassingen gebruikt, worden de aangepaste hernoem- en taggingprompts die je invoert meegestuurd met het analyseverzoek zodat de AI-provider je instructies kan volgen.

**1.3 Apparaat-ID**
Een anonieme apparaat-ID (machine UUID) wordt met elk analyseverzoek verzonden voor gebruiksregistratie, rate limiting en licentiehandhaving. Deze ID bevat geen persoonlijke informatie.

Op Windows kan de gratis versie ook een gehashte pc-ID verzenden. Daarmee passen we het gratis tegoed één keer per pc toe, ook na een herinstallatie, en voorkomen we misbruik. De oorspronkelijke ID wordt niet verzonden en de hash wordt niet gebruikt voor advertenties. We bewaren de hash zolang het gratis tegoed geldt.

**1.4 Licentie- en gebruiksgegevens**
We verzamelen informatie die nodig is om je licentie te beheren en gebruikslimieten te handhaven:

- E-mailadres: opgegeven tijdens het aankoopproces.
- Licentiestatus: informatie over je PRO-licentie of abonnement.
- Gebruiksstatistieken: we volgen het aantal AI-verwerkte bestanden om gebruikslimieten te beheren.

**1.5 Betalingsinformatie**
We slaan je creditcardgegevens niet op en verwerken ze niet. Alle betalingen worden veilig afgehandeld door onze betalingsverwerkers: [Paddle.com](https://www.paddle.com) (aankopen op onze website en in de Zush-apps, ook in de Microsoft Store-versie) en [Apple](https://www.apple.com/legal/privacy/) (Mac App Store-aankopen). Raadpleeg hun privacybeleid voor details.

Voor store-aankopen stuurt Zush store-product- en transactie-ID's naar de Zush-backend om PRO-rechten te verifiëren, aankopen te herstellen, misbruik te voorkomen en accountstatus te onderhouden.

### 2. Hoe we je informatie gebruiken

We gebruiken de verzamelde informatie om:

- de Dienst te leveren en te onderhouden.
- je PRO-licentie te verwerken en te verifiëren.
- bestanden met AI te analyseren om beschrijvende bestandsnamen, tags en metadata te genereren.
- aangepaste hernoem- of tagginginstructies toe te passen die je kiest te verstrekken.
- technische meldingen, updates en supportberichten te sturen.

### 3. Gegevensverwerking en AI

Zush stuurt bestandsanalyse-payloads naar externe AI-diensten voor analyse:

- **Standaardflow (Zush Cloud AI):** afhankelijk van abonnement, gebruik, bestandstype, beschikbaarheid en fallbackroutering worden verzoeken voor bestandsanalyse en mapsortering via Zush-servers doorgestuurd naar Google Gemini, OpenRouter of Alibaba Cloud Model Studio (Qwen). OpenRouter stuurt een verzoek door naar de provider die het gekozen model aanbiedt, zoals DeepSeek-modellen bij inferentiepartners van OpenRouter. Verzoeken voor audiotranscriptie gaan naar Groq.
- **Wereldwijde Qwen-verwerking:** wanneer het Global-bereik van Alibaba Cloud Model Studio wordt gebruikt, blijven statische aanvraaggegevens in de geselecteerde Amerikaanse regio (Virginia), terwijl versleutelde tijdelijke inferentiegegevens kunnen worden verwerkt op beschikbare knooppunten in andere regio’s, waaronder binnen of buiten China. Tijdelijke inferentiegegevens worden niet door het inferentieknooppunt bewaard. Gebruikers met geografische vereisten voor gegevensresidentie moeten Offline AI of een BYOK-provider gebruiken die aan die vereisten voldoet.
- **Bring Your Own Key (BYOK):** Gebruikers van elk abonnement kunnen eigen API-sleutels configureren voor Google Gemini, OpenRouter, OpenAI of Anthropic Claude. BYOK-sleutels worden lokaal opgeslagen in de beveiligde systeemopslag. In BYOK-modus wordt de sleutel alleen naar de Zush-backend en de gekozen AI-provider verzonden om de sleutel te valideren en AI-verzoeken te verwerken. Met OpenRouter kunnen zowel OpenRouter als de provider van het gekozen model het verzoek verwerken. De Zush-backend slaat BYOK API-sleutels niet permanent op.
- **Offline AI-modus:** Gebruikers van elk abonnement kunnen ondersteunde bestanden verwerken met private lokale modellen via Ollama of LM Studio. In Offline AI wordt bestandsanalyse-inhoud verwerkt op het apparaat van de gebruiker en niet naar Zush-servers of externe AI-providers gestuurd voor analyse. Zush kan nog steeds backenddiensten contacteren voor licenties, updates, support of operationele controles zonder inhoud.

**Wat wordt verzonden in Cloud- en BYOK-modi:** afhankelijk van het bestandstype kan dit een gecomprimeerde preview-afbeelding, designpreview, bemonsterde videoframes, ondertitelcontext, geëxtraheerde documenttekst, tijdelijke iWork-PDF-preview, audiometadata, transcriptcontext, een begrensde audiopayload wanneer transcriptie nodig is, of compacte inhoudssamenvatting omvatten, samen met MIME-type, bestandsextensie, taalvoorkeur, regenerate- en BYOK-instellingen, een anonieme apparaat-ID en aangepaste hernoem- of taggingprompts die je indient. Sommige verzoeken kunnen ook basale bestandsmetadata bevatten, zoals de bestandsnaam, om betere suggesties te genereren.

**Wat niet automatisch wordt verzonden:** originele inhoud in volledige resolutie en lokale maplocaties worden niet als aparte velden verzonden. Als persoonlijke informatie echter voorkomt in een preview, designpreview, geëxtraheerde tekst, transcript, audiopayload, tijdelijke iWork-preview of aangepaste prompt, kan die informatie als onderdeel van het verzoek worden verwerkt.

**Gegevensbewaring:** previews, designpreviews, geëxtraheerde tekst, tijdelijke iWork-PDF-previews, transcripties, audiopayloads, samenvattingen, templates, Naming Blocks en aangepaste prompts worden verwerkt voor realtime analyse. Zush slaat bestandsinhoud na verwerking niet op als onderdeel van normale werking en slaat aangepaste prompts niet bewust op als appfunctie. Ingezonden gegevens kunnen nog wel door externe AI-providers worden verwerkt of bewaard volgens hun eigen voorwaarden. Je bestandsinhoud en prompttekst worden niet door Zush gebruikt om onze eigen modellen te trainen.

**AI-assistenten die via MCP zijn verbonden:** als je een AI-assistent met Zush verbindt, deelt Zush de informatie die nodig is om je verzoeken te beantwoorden, zoals bestandsnamen, maplocaties, voorgestelde namen en tags, en je abonnement en gebruik. De assistent en de aanbieder ervan verwerken deze informatie volgens hun eigen privacyvoorwaarden. Dit geldt ook wanneer Zush een lokaal AI-model gebruikt: de bestandsanalyse blijft op je apparaat, maar de resultaten die met de assistent worden gedeeld, kunnen naar de aanbieder worden gestuurd. Je kunt een assistent op elk moment loskoppelen of Zush MCP uitschakelen.

**Veiligheidscontroles en juridische verzoeken:** we bekijken de inhoud van de bestanden die je verwerkt niet. Cloud-AI-aanbieders kunnen verzoeken automatisch controleren op inhoud die hun gebruiksbeleid schendt en behandelen zulke verzoeken volgens hun eigen voorwaarden. We kunnen informatie die we bewaren, zoals licentie-, apparaat- en gebruiksgegevens, verstrekken wanneer de wet dat vereist.

### 4. Derde partijen

We delen gegevens met de volgende dienstverleners:

- **AI-providers:** Google Gemini, [OpenRouter](https://openrouter.ai/privacy) en zijn modelproviders, [Alibaba Cloud Model Studio (Qwen)](https://www.alibabacloud.com/help/en/model-studio/privacy-notice) en Groq (audiotranscriptie). Met BYOK: Google Gemini, OpenRouter en zijn modelproviders, OpenAI of Anthropic Claude.
- **Lokale AI-runtime:** Ollama of LM Studio, als je een van beide installeert en in Zush kiest. Beide draaien op je apparaat en worden beheerd door je lokale installatie.
- **Cloudinfrastructuur:** Supabase (backenddatabase, licenties en API-relay).
- **Betalingsverwerkers:** [Paddle.com](https://www.paddle.com) (aankopen op onze website en in de Zush-apps, ook in de Microsoft Store-versie), [Apple](https://www.apple.com/legal/privacy/) (Mac App Store-aankopen).
- **Fouttracking:** Sentry (anonieme crash- en foutrapporten).
- **Gebruiksanalyse:** TelemetryDeck (privacygerichte productanalytics) en PostHog (privacyvriendelijke websiteanalytics).

Elke derde partij verwerkt gegevens volgens haar eigen privacybeleid. We raden je aan die te bekijken.

### 4.1 Microsoft Advertising (UET)

Voor bezoekers in de Verenigde Staten gebruikt de website Microsoft Universal Event Tracking (UET) om bezoeken en klikken op Windows-downloadknoppen aan advertenties toe te schrijven. Microsoft kan IP-adressen, browserinformatie, pagina-URL’s en advertentieklik- en cookie-ID’s ontvangen. UET wordt niet geladen buiten de VS, bij een onbekend land of wanneer Global Privacy Control (GPC) of Do Not Track is ingeschakeld. Een klik bevestigt geen voltooide download of installatie. Er verschijnt geen toestemmingspopup. Zie de [Microsoft-privacyverklaring](https://privacy.microsoft.com/privacystatement).

Voor Microsoft Ads-bezoeken uit de VS bewaren onze servers de Microsoft-klik-ID 90 dagen; verlopen ID’s worden tijdens de dagelijkse opschoning verwijderd. Een willekeurige toewijzingscode gaat naar de Microsoft Store en bevat geen klik-ID of identiteit. De browser bewaart de code maximaal 30 minuten in sessionStorage, zonder hiervoor nieuwe cookies toe te voegen. Als diagnostiek is ingeschakeld, kan de Windows Store-versie de code met de apparaat-ID doorgeven om eerste starts en door Paddle bevestigde PRO-betalingen, verlengingen en terugbetalingen aan advertenties toe te wijzen. Toewijzing op de website respecteert GPC en Do Not Track.

Als je Zush installeert via een advertentie in de Microsoft Store, geeft de Store de Microsoft-klik-ID van die advertentie door aan de app. Als diagnostiek is ingeschakeld, stuurt de Windows Store-versie deze met de apparaat-ID naar onze servers om de eerste start en door Paddle bevestigde PRO-betalingen, verlengingen en terugbetalingen aan de advertentie toe te wijzen. Dit geldt in alle landen. We verwijderen de klik-ID uiterlijk bij de dagelijkse opschoning nadat 90 dagen sinds de eerste start zijn verstreken. Als je diagnostiek uitschakelt, wordt de klik-ID niet verzonden.

### 5. Gegevensbeveiliging

We nemen redelijke beveiligingsmaatregelen om je informatie te beschermen tegen ongeautoriseerde toegang, openbaarmaking of vernietiging. BYOK API-sleutels worden lokaal opgeslagen in macOS Keychain en niet permanent in de Zush-backend. Wanneer BYOK wordt gebruikt, wordt de sleutel alleen verzonden wanneer nodig om de sleutel te valideren en het verzoek bij de gekozen provider te voltooien. Geen enkele methode voor internetoverdracht of elektronische opslag is echter 100% veilig.

### 6. Je rechten

Afhankelijk van je locatie kun je rechten hebben onder gegevensbeschermingswetten (zoals AVG/GDPR of CCPA), waaronder het recht op inzage, correctie of verwijdering van je persoonsgegevens. Neem contact met ons op om deze rechten uit te oefenen.

### 7. Wijzigingen in dit beleid

We kunnen dit privacybeleid van tijd tot tijd bijwerken. De datum "Laatst bijgewerkt" geeft de meest recente wijzigingen weer.

### 8. Contact

Als je vragen hebt over dit privacybeleid, neem contact op via: [support@zushapp.com](mailto:support@zushapp.com)`,
    '/terms-of-service': `Welkom bij Zush. Deze Servicevoorwaarden ("Voorwaarden") regelen je gebruik van de Zush-applicaties voor macOS en Windows, de website zushapp.com, de backenddiensten van Zush en de Zush MCP-server (samen de "Dienst"), geleverd door Kirill Isachenko ("wij", "ons" of "onze"). Door Zush te downloaden, installeren of gebruiken, ga je akkoord met deze Voorwaarden.

### 1. Beschrijving van de Dienst

Zush is een desktoptool voor macOS en Windows die gebruikers helpt bestanden te organiseren, hernoemen en metadata te beheren met kunstmatige intelligentie (AI). Functies omvatten automatische hernoeming voor afbeeldingen, designbestanden, audio, video’s en ondersteunde documenten inclusief PDF's en iWork-bestanden, herbruikbare templates, 145+ Naming Blocks, slimme metadatatags (Finder-tags op macOS, bestandseigenschappen op Windows en Spotlight-metadata), mapbewaking met uitsluitingen per bestandstype, optionele aangepaste AI-promptinstellingen voor hernoeming en tagging, hernoemen via het Finder-contextmenu op macOS, BYOK-cloudverwerking en Offline AI met private lokale modellen via Ollama.

### 2. Softwarelicentie

We verlenen je een niet-exclusieve, niet-overdraagbare, herroepbare, beperkte licentie om Zush voor persoonlijke of interne zakelijke doeleinden te gebruiken op macOS- of Windows-apparaten die je bezit of beheert, onder deze Voorwaarden.

### 3. Aankopen en betalingen

**3.1 🌟 PRO-versie**
FREE bevat 50 hernoemingen die worden gedeeld door Cloud AI, BYOK en Offline AI. De "🌟 PRO"-upgrade verwijdert die limiet en bevat de huidige geavanceerde PRO-functies. Actuele prijzen worden in de app en op de website getoond.

**3.2 Prijsplannen**
We bieden gratis gebruik plus twee betaalde PRO-plannen:

- **Zush Free**: 50 hernoemingen gedeeld door Cloud AI, BYOK en Offline AI.
- **Zush PRO**: Monthly voor ${PRO_PRICING.monthly.label}/maand of One-Time voor ${PRO_PRICING.oneTime.label}. Beide verwijderen de hernoemlimiet voor Cloud AI, BYOK en Offline AI.

De FREE-limiet van 50 hernoemingen wordt gedeeld door Cloud AI, BYOK en Offline AI en wordt niet gereset. Betaalde PRO-plannen verwijderen die limiet.

**3.3 Gebruikslimieten**
De gratis versie heeft gebruikslimieten voor AI-gestuurde cloudfuncties. Betaalde PRO-plannen verwijderen de cloudhernoemlimiet, behoudens redelijke technische waarborgen. Actuele limieten worden in de applicatie getoond.

**3.5 Merchant of Record**
Aankopen op onze website en in de Zush-apps, ook in de Microsoft Store-versie, worden verwerkt door onze online reseller [Paddle.com](https://www.paddle.com). Paddle is de Merchant of Record voor deze bestellingen en behandelt vragen over betalingen en terugbetalingen.

Aankopen via de Mac App Store worden verwerkt door Apple volgens de eigen betalings-, terugbetalings- en accountvoorwaarden.

**3.6 Terugbetalingen**
Terugbetalingsverzoeken worden behandeld door het bedrijf dat je betaling heeft verwerkt, Paddle of Apple, volgens het eigen beleid. In ons [terugbetalingsbeleid](/refund-policy) lees je hoe je een verzoek indient.

### 4. AI-functies en nauwkeurigheid

Zush gebruikt kunstmatige intelligentie om bestanden te analyseren en suggesties voor namen en metadata te genereren.

- Verantwoordelijkheid van de gebruiker: omdat AI soms incorrecte of onverwachte resultaten kan produceren, ben jij verantwoordelijk voor het controleren en verifiëren van wijzigingen die de Dienst aan je bestanden aanbrengt.
- Door gebruiker verstrekte instructies: als je aangepaste hernoemprompts, taggingprompts of andere prompttekst invoert, worden die instructies verwerkt met het analyseverzoek. In Cloud- of BYOK-modi betekent dit dat ze via Zush-backend naar de relevante AI-provider worden gestuurd. In Offline AI worden ze door je lokale model verwerkt.
- Lokale AI: als je Offline AI inschakelt, ben jij verantwoordelijk voor het installeren, uitvoeren, bijwerken en kiezen van lokale Ollama-modellen. Kwaliteit, snelheid, opslaggebruik en beschikbaarheid hangen af van je apparaat en Ollama-installatie.
- Geen garantie: we garanderen niet de absolute nauwkeurigheid, volledigheid of betrouwbaarheid van informatie die door AI-functies wordt gegenereerd.
- AI-assistenten en MCP: je kunt AI-assistenten van derden via de Zush MCP-server met Zush verbinden. Je kiest en autoriseert deze assistenten zelf, en hun eigen voorwaarden zijn erop van toepassing. Acties die een assistent via de Zush MCP-server uitvoert, gelden als jouw acties. Wijzigingen kunnen zonder verdere bevestiging in Zush worden toegepast. Controleer voorgestelde wijzigingen daarom en maak back-ups van belangrijke bestanden.

### 5. Gebruikslimieten en fair use

De gratis versie van Zush bevat gebruikslimieten (bijv. een beperkt aantal AI-verwerkte bestanden). We behouden ons het recht voor gebruik te monitoren en accounts te schorsen die proberen deze limieten te omzeilen of misbruik vertonen.

### 6. Intellectueel eigendom

Alle rechten, titels en belangen in Zush (met uitzondering van door gebruikers verstrekte inhoud) blijven exclusief eigendom van Kirill Isachenko. "Zush" en bijbehorende logo's zijn handelsmerken van Kirill Isachenko.

### 7. Je bestanden en inhoud

Je bent verantwoordelijk voor de bestanden die je met Zush verwerkt en moet het recht hebben om ze te verwerken. Gebruik Zush niet voor inhoud waarvan het bezit of de verspreiding illegaal is.

Zush verwerkt bestanden automatisch. We bekijken de inhoud niet en controleren niet of die rechtmatig is. Cloud-AI-aanbieders hanteren hun eigen gebruiksbeleid en kunnen verzoeken weigeren of blokkeren. We kunnen de toegang opschorten als we van een overtreding horen en gehoor geven aan rechtmatige verzoeken van autoriteiten.

### 8. Gebruikersgedrag

Je stemt ermee in om niet:

- de applicatie te reverse engineeren, decompileren of disassembleren, of daarvoor AI-tools te gebruiken, tenzij de toepasselijke wet dit uitdrukkelijk toestaat.
- de Dienst voor illegale doeleinden te gebruiken.
- ongeautoriseerde toegang te proberen tot onze backenddiensten of licentiesystemen.
- de backend van Zush te benaderen op een andere manier dan via de officiële Zush-applicaties of de Zush MCP-server.
- prompts, modelinstructies of andere niet-openbare onderdelen van de Dienst te extraheren of dat te proberen.
- de Dienst te gebruiken om datasets samen te stellen voor het trainen of verbeteren van een concurrerend AI-model of concurrerende dienst.
- licentiesleutels of accounts aan derden te verkopen, met hen te delen of aan hen over te dragen.
- de limieten van het gratis plan te omzeilen of te resetten, bijvoorbeeld door apparaat-ID’s te wijzigen, meerdere accounts aan te maken, Zush opnieuw te installeren of voorbeeldresultaten te gebruiken om bestanden buiten Zush te hernoemen en zo die limieten te ontwijken.
- scripts, bots of AI-agents te gebruiken om herhaaldelijk gratis gebruik te krijgen.
- een AI-agent of een andere derde iets te laten doen of op te dragen wat deze Voorwaarden verbieden.

### 9. Beëindiging

We kunnen je licentie opschorten of beëindigen als je deze Voorwaarden schendt. De secties over intellectueel eigendom, beperking van aansprakelijkheid en toepasselijk recht blijven na beëindiging van kracht.

### 10. Beperking van aansprakelijkheid

VOOR ZOVER WETTELIJK TOEGESTAAN IS KIRILL ISACHENKO NIET AANSPRAKELIJK VOOR INDIRECTE, INCIDENTELE, SPECIALE, GEVOLG- OF PUNITIEVE SCHADE, WINST- OF OMZETVERLIES, OF GEGEVENSVERLIES (INCLUSIEF BESTANDSVERLIES OF -CORRUPTIE) ALS GEVOLG VAN JE GEBRUIK VAN DE DIENST.

### 11. Afwijzing van garanties

DE DIENST WORDT GELEVERD "AS IS" EN "AS AVAILABLE" ZONDER GARANTIES VAN WELKE AARD DAN OOK, UITDRUKKELIJK OF IMPLICIET.

### 12. Toepasselijk recht

Deze Voorwaarden worden beheerst door en geïnterpreteerd volgens de wetten van Thailand, Phuket, zonder rekening te houden met conflictenrechtelijke beginselen.

### 13. Wijzigingen in de Voorwaarden

We kunnen deze Voorwaarden van tijd tot tijd bijwerken. We informeren je over wijzigingen door de datum "Laatst bijgewerkt" bovenaan dit document te wijzigen of via een melding in de app.

### 14. Contactgegevens

Als je vragen hebt over deze Voorwaarden, neem contact op via: [support@zushapp.com](mailto:support@zushapp.com)`,
    '/refund-policy': `We willen dat je tevreden bent met Zush. Terugbetalingen worden afgehandeld door het bedrijf dat je betaling heeft verwerkt, volgens het eigen beleid. Op je bon staat welk bedrijf dat is.

### Aankopen via Paddle

Aankopen op onze website en in de Zush-apps, ook in de Microsoft Store-versie, worden verwerkt door Paddle, onze Merchant of Record. We bieden een geld-terug-garantie van 14 dagen vanaf je aankoopdatum. Ook het [terugbetalingsbeleid van Paddle](https://www.paddle.com/legal/refund-policy) is van toepassing:

- Vraag je terugbetaling binnen 14 dagen na de aankoopdatum aan om gebruik te maken van de garantie. Paddle verwerkt de terugbetaling.
- Geeft de wet in jouw land je een herroepings- of annuleringsrecht, dan geldt dat zoals beschreven in het beleid van Paddle.
- Gebruik voor je aanvraag de link op je Paddle-bon of ga naar [paddle.net](https://paddle.net).
- Goedgekeurde terugbetalingen gaan waar mogelijk binnen 14 dagen na goedkeuring naar je oorspronkelijke betaalmethode. Het kan bij je bank iets langer duren voordat je het bedrag ziet.
- Je PRO-toegang stopt zodra een aankoop is terugbetaald.

### Aankopen via de Mac App Store

Apple verwerkt deze aankopen en beslist volgens de eigen voorwaarden over terugbetalingen. Vraag je terugbetaling aan via [reportaproblem.apple.com](https://reportaproblem.apple.com). Wij kunnen aankopen uit de Mac App Store niet zelf terugbetalen.

### Maandabonnementen

Maandplannen worden automatisch verlengd totdat je opzegt. Paddle-abonnementen zeg je op via de link in je bevestigingsmail of op [paddle.net](https://paddle.net), abonnementen uit de Mac App Store in de instellingen van je Apple-account. Na opzegging volgen er geen betalingen meer en blijft PRO actief tot het einde van de betaalde periode.

### Hulp nodig?

Werkt er iets niet in Zush of weet je niet waar je verzoek naartoe moet? Mail dan naar [refund@zushapp.com](mailto:refund@zushapp.com) met je ordernummer en het e-mailadres dat je voor de aankoop hebt gebruikt.

### Je wettelijke rechten

Niets in dit beleid beperkt de consumentenrechten die je volgens de wet van je land hebt.

### Wijzigingen in dit beleid

We behouden ons het recht voor dit terugbetalingsbeleid op elk moment te wijzigen. Wijzigingen worden op deze pagina geplaatst met een bijgewerkte datum "Laatst bijgewerkt".`,
  },
  it: {
    '/privacy-policy': `Questa Informativa sulla privacy spiega come Zush ("Kirill Isachenko", "noi" o "nostro") raccoglie, usa e protegge le tue informazioni quando usi le nostre applicazioni per macOS e Windows e i servizi correlati.

### 1. Informazioni che raccogliamo

**1.1 Dati del contenuto dei file**
Per fornire funzioni di organizzazione e rinomina basate su IA, Zush elabora i file che selezioni o monitori:

- **File visivi** come immagini, anteprime RAW, SVG e alcuni PDF possono essere convertiti in un’immagine di anteprima compressa prima dell’analisi.
- **Documenti supportati** come file di testo, email, fogli di calcolo, presentazioni e alcuni PDF possono essere analizzati usando testo estratto o un riepilogo compatto generato sul tuo dispositivo prima dell’invio della richiesta.

I file originali a piena risoluzione non lasciano il tuo dispositivo durante il normale funzionamento cloud. Se abiliti la modalità IA offline, l’analisi dei file supportati avviene tramite modelli locali privati via Ollama o LM Studio invece che tramite cloud Zush o provider IA di terze parti.

**1.2 Dati di prompt e istruzioni**
Se usi l’editor di prompt IA o altre funzioni di personalizzazione, il testo dei prompt personalizzati per rinomina e tagging che inserisci viene inviato con la richiesta di analisi affinché il provider IA possa seguire le tue istruzioni.

**1.3 Identificatore del dispositivo**
Un identificatore anonimo del dispositivo (UUID macchina) viene inviato con ogni richiesta di analisi per tracciamento dell’uso, rate limiting e applicazione della licenza. Questo identificatore non contiene informazioni personali.

Su Windows, la versione gratuita può inviare anche un identificatore del PC in forma di hash. Ci permette di applicare la quota gratuita una volta per PC, anche dopo una reinstallazione, e di prevenire abusi. L’identificatore originale non viene inviato e l’hash non viene usato per la pubblicità. Lo conserviamo finché si applica la quota gratuita.

**1.4 Dati di licenza e uso**
Raccogliamo le informazioni necessarie per gestire la licenza e applicare i limiti d’uso:

- Indirizzo email: fornito durante il processo di acquisto.
- Stato licenza: informazioni sulla licenza o abbonamento PRO.
- Conteggi d’uso: tracciamo il numero di file elaborati con IA per gestire i limiti.

**1.5 Informazioni di pagamento**
Non memorizziamo né elaboriamo i dati della tua carta di credito. Tutti i pagamenti sono gestiti in modo sicuro dai nostri processori: [Paddle.com](https://www.paddle.com) (acquisti sul nostro sito e nelle app Zush, inclusa la versione Microsoft Store) e [Apple](https://www.apple.com/legal/privacy/) (acquisti Mac App Store). Consulta le rispettive informative privacy per dettagli.

Per gli acquisti negli store, Zush invia identificatori di prodotto e transazione dello store al backend Zush per verificare il diritto PRO, ripristinare acquisti, prevenire abusi e mantenere lo stato dell’account.

### 2. Come usiamo le tue informazioni

Usiamo le informazioni raccolte per:

- fornire e mantenere il Servizio.
- elaborare e verificare la tua licenza PRO.
- analizzare file con IA per generare nomi descrittivi, tag e metadati.
- applicare istruzioni personalizzate di rinomina o tagging che scegli di fornire.
- inviarti avvisi tecnici, aggiornamenti e messaggi di supporto.

### 3. Elaborazione dati e IA

Zush invia payload di analisi dei file a servizi IA di terze parti:

- **Flusso predefinito (Zush Cloud AI):** in base al piano, all’utilizzo, al tipo di file, alla disponibilità e al routing di fallback, le richieste di analisi e di ordinamento delle cartelle vengono inoltrate tramite i server Zush a Google Gemini, OpenRouter o Alibaba Cloud Model Studio (Qwen). OpenRouter inoltra la richiesta al provider che serve il modello selezionato, ad esempio modelli DeepSeek ospitati dai partner di inferenza di OpenRouter. Le richieste di trascrizione audio vengono inviate a Groq.
- **Elaborazione globale Qwen:** quando viene utilizzato l’ambito di distribuzione Global di Alibaba Cloud Model Studio, i dati statici della richiesta rimangono nella regione USA (Virginia) selezionata, mentre i dati transitori di inferenza cifrati possono essere elaborati su nodi disponibili in altre regioni, incluse aree dentro o fuori la Cina. I dati transitori di inferenza non vengono conservati dal nodo di inferenza. Gli utenti con requisiti geografici di residenza dei dati devono usare l’IA offline o un provider BYOK conforme a tali requisiti.
- **Bring Your Own Key (BYOK):** gli utenti di tutti i piani possono configurare le proprie chiavi API per Google Gemini, OpenRouter, OpenAI o Anthropic Claude. Le chiavi BYOK sono archiviate localmente nello spazio sicuro del sistema. In modalità BYOK, la chiave viene inviata al backend Zush e al provider IA selezionato solo per validare la chiave ed elaborare le richieste IA. Con OpenRouter, sia OpenRouter sia il provider del modello selezionato possono elaborare la richiesta. Il backend Zush non memorizza permanentemente le chiavi API BYOK.
- **Modalità IA offline:** gli utenti di tutti i piani possono elaborare file supportati con modelli locali privati via Ollama o LM Studio. In modalità IA offline, il contenuto di analisi viene elaborato sul dispositivo dell’utente e non viene inviato ai server Zush o a provider IA di terze parti per l’analisi. Zush può comunque contattare servizi backend per licenze, aggiornamenti, supporto o controlli operativi non legati al contenuto.

**Cosa viene inviato nelle modalità Cloud e BYOK:** a seconda del tipo di file, può includere un’immagine di anteprima compressa, testo estratto dal documento o un riepilogo compatto del contenuto, insieme a tipo MIME, estensione, preferenza lingua, impostazioni regenerate e BYOK, identificatore anonimo del dispositivo e qualsiasi prompt personalizzato di rinomina o tagging inviato. Alcune richieste possono includere anche metadati di base come il nome del file per generare suggerimenti migliori.

**Cosa non viene inviato automaticamente:** contenuti originali a piena risoluzione e percorsi locali delle cartelle non vengono inviati come campi separati. Tuttavia, se informazioni personali appaiono in un’anteprima, nel testo estratto o in un prompt personalizzato, tali informazioni possono essere elaborate come parte della richiesta.

**Conservazione dati:** anteprime, testi estratti, riepiloghi e prompt personalizzati sono elaborati per analisi in tempo reale. Zush non memorizza il contenuto dei file dopo l’elaborazione nel normale funzionamento e non memorizza intenzionalmente i prompt personalizzati come funzione dell’app. I dati inviati possono comunque essere elaborati o conservati da provider IA di terze parti secondo i loro termini. Il contenuto dei file e dei prompt non viene usato da Zush per addestrare i nostri modelli.

**Assistenti IA collegati tramite MCP:** se colleghi un assistente IA a Zush, Zush condivide con esso le informazioni necessarie per rispondere alle tue richieste, come nomi dei file, posizioni delle cartelle, nomi e tag suggeriti, il tuo piano e il tuo utilizzo. L’assistente e il suo fornitore trattano queste informazioni secondo i propri termini sulla privacy. Questo vale anche quando Zush usa un modello IA locale: l’analisi dei file resta sul tuo dispositivo, ma i risultati condivisi con l’assistente possono essere inviati al suo fornitore. Puoi scollegare un assistente o disattivare Zush MCP in qualsiasi momento.

**Controlli di sicurezza e richieste legali:** non esaminiamo il contenuto dei file che elabori. I fornitori di IA cloud possono controllare automaticamente le richieste per individuare contenuti che violano le loro politiche di utilizzo e le gestiscono secondo i propri termini. Possiamo divulgare le informazioni in nostro possesso, come i dati di licenza, dispositivo e utilizzo, quando la legge lo richiede.

### 4. Servizi di terze parti

Condividiamo dati con i seguenti fornitori:

- **Provider IA:** Google Gemini, [OpenRouter](https://openrouter.ai/privacy) e i relativi provider di modelli, [Alibaba Cloud Model Studio (Qwen)](https://www.alibabacloud.com/help/en/model-studio/privacy-notice) e Groq (trascrizione audio). Con BYOK: Google Gemini, OpenRouter e i relativi provider di modelli, OpenAI o Anthropic Claude.
- **Runtime IA locale:** Ollama o LM Studio, se ne installi uno e lo selezioni in Zush. Entrambi girano sul tuo dispositivo e sono gestiti dalla tua installazione locale.
- **Infrastruttura cloud:** Supabase (database backend, licenze e relay API).
- **Processori di pagamento:** [Paddle.com](https://www.paddle.com) (acquisti sul nostro sito e nelle app Zush, inclusa la versione Microsoft Store), [Apple](https://www.apple.com/legal/privacy/) (acquisti Mac App Store).
- **Tracciamento errori:** Sentry (report anonimi di crash ed errori).
- **Analytics d’uso:** TelemetryDeck (analytics prodotto orientate alla privacy) e PostHog (analytics del sito orientate alla privacy).

Ogni fornitore terzo elabora i dati secondo la propria informativa privacy. Ti invitiamo a consultarle.

### 4.1 Microsoft Advertising (UET)

Per i visitatori negli Stati Uniti, il sito usa Microsoft Universal Event Tracking (UET) per attribuire visite e clic sui pulsanti di download per Windows agli annunci. Microsoft può ricevere indirizzi IP, informazioni sul browser, URL delle pagine e identificatori di clic pubblicitari e cookie. UET non viene caricato fuori dagli Stati Uniti, se il paese è sconosciuto o se Global Privacy Control (GPC) o Do Not Track è attivo. Un clic non conferma il completamento del download o l’installazione. Non viene mostrato alcun popup di consenso. Consulta l’[Informativa sulla privacy di Microsoft](https://privacy.microsoft.com/privacystatement).

Per le visite Microsoft Ads dagli Stati Uniti, i nostri server conservano l’identificativo del clic Microsoft per 90 giorni ed eliminano quelli scaduti durante la pulizia giornaliera. A Microsoft Store viene passato un codice di attribuzione casuale, che non contiene l’identificativo del clic né la tua identità. Il browser conserva il codice fino a 30 minuti in sessionStorage, senza aggiungere cookie per questa funzione. Con la diagnostica attiva, la versione Windows dello Store può inviare il codice con l’identificativo del dispositivo per attribuire primi avvii e pagamenti PRO, rinnovi e rimborsi confermati da Paddle. L’attribuzione sul sito rispetta GPC e Do Not Track.

Se installi Zush da un annuncio nel Microsoft Store, lo Store trasmette all’app l’identificativo del clic Microsoft di quell’annuncio. Con la diagnostica attiva, la versione Windows dello Store lo invia ai nostri server insieme all’identificativo del dispositivo per attribuire all’annuncio il primo avvio e i pagamenti PRO, rinnovi e rimborsi confermati da Paddle. Questo vale in tutti i Paesi. Eliminiamo l’identificativo del clic al più tardi durante la pulizia giornaliera successiva ai 90 giorni dal primo avvio. Se disattivi la diagnostica, non viene inviato.

### 5. Sicurezza dei dati

Implementiamo misure di sicurezza ragionevoli per proteggere le tue informazioni da accesso, divulgazione o distruzione non autorizzati. Le chiavi API BYOK sono archiviate localmente nel Portachiavi macOS e non sono memorizzate permanentemente nel backend Zush. Quando si usa BYOK, la chiave viene trasmessa solo quando necessario per validarla e completare la richiesta al provider selezionato. Tuttavia, nessun metodo di trasmissione via Internet o archiviazione elettronica è sicuro al 100%.

### 6. I tuoi diritti

A seconda della tua posizione, potresti avere diritti ai sensi delle leggi sulla protezione dati (come GDPR o CCPA), incluso il diritto di accedere, correggere o eliminare i tuoi dati personali. Per esercitare questi diritti, contattaci.

### 7. Modifiche a questa informativa

Possiamo aggiornare questa Informativa sulla privacy di tanto in tanto. La data "Ultimo aggiornamento" rifletterà le modifiche più recenti.

### 8. Contattaci

Se hai domande su questa Informativa sulla privacy, contattaci a: [support@zushapp.com](mailto:support@zushapp.com)`,
    '/terms-of-service': `Benvenuto in Zush. Questi Termini di servizio ("Termini") regolano l’uso delle applicazioni Zush per macOS e Windows, del sito web zushapp.com, dei servizi backend di Zush e del server MCP di Zush (insieme, il "Servizio"), forniti da Kirill Isachenko ("noi" o "nostro"). Scaricando, installando o usando Zush, accetti questi Termini.

### 1. Descrizione del Servizio

Zush è un’utilità desktop per macOS e Windows progettata per aiutare gli utenti a organizzare, rinominare e gestire metadati dei file usando intelligenza artificiale (IA). Le funzioni includono rinomina automatica per immagini, file design, audio, video e documenti supportati, inclusi PDF e file iWork, modelli riutilizzabili, 145+ blocchi di nomi, tagging intelligente dei metadati (tag Finder su macOS, proprietà file su Windows e metadati Spotlight), monitoraggio cartelle con esclusioni per tipo di file, controlli opzionali di prompt IA personalizzati per rinomina e tagging, rinomina dal menu contestuale del Finder su macOS, elaborazione cloud BYOK e modalità IA offline con modelli locali privati via Ollama.

### 2. Licenza software

Ti concediamo una licenza non esclusiva, non trasferibile, revocabile e limitata per usare Zush per scopi personali o aziendali interni su dispositivi macOS o Windows che possiedi o controlli, soggetta a questi Termini.

### 3. Acquisti e pagamenti

**3.1 Versione 🌟 PRO**
FREE include 50 rinomine condivise tra Cloud AI, BYOK e IA offline. L’upgrade "🌟 PRO" rimuove questo limite e include le attuali funzioni PRO avanzate. I prezzi correnti sono mostrati nell’app e sul sito.

**3.2 Piani tariffari**
Offriamo uso gratuito più due piani PRO a pagamento:

- **Zush Free**: 50 rinomine condivise tra Cloud AI, BYOK e IA offline.
- **Zush PRO**: Monthly a ${PRO_PRICING.monthly.usd} $/mese oppure One-Time a ${PRO_PRICING.oneTime.usd} $. Entrambi rimuovono il limite di rinomina per Cloud AI, BYOK e IA offline.

Il limite FREE di 50 rinomine è condiviso tra Cloud AI, BYOK e IA offline e non si azzera. I piani PRO rimuovono questo limite.

**3.3 Limiti d’uso**
La versione gratuita ha limiti d’uso per le funzioni cloud con IA. I piani PRO a pagamento rimuovono il limite di rinomina cloud, soggetti a ragionevoli salvaguardie tecniche. I limiti correnti sono mostrati nell’applicazione.

**3.5 Merchant of Record**
Gli acquisti sul nostro sito e nelle app Zush, inclusa la versione Microsoft Store, sono elaborati dal nostro rivenditore online [Paddle.com](https://www.paddle.com). Paddle è il Merchant of Record per questi ordini e gestisce le richieste relative a pagamenti e rimborsi.

Gli acquisti effettuati tramite Mac App Store sono elaborati da Apple secondo i propri termini di pagamento, rimborso e account.

**3.6 Rimborsi**
Le richieste di rimborso sono gestite dalla società che ha elaborato il pagamento, Paddle o Apple, secondo la propria politica. Consulta la nostra [politica di rimborso](/refund-policy) per sapere come inviare una richiesta.

### 4. Funzioni IA e accuratezza

Zush usa intelligenza artificiale per analizzare file e generare suggerimenti per nomi e metadati.

- Responsabilità dell’utente: poiché l’IA può occasionalmente produrre risultati errati o inattesi, sei responsabile di revisionare e verificare qualsiasi modifica apportata dal Servizio ai tuoi file.
- Istruzioni fornite dall’utente: se inserisci prompt personalizzati di rinomina, tagging o altro testo di personalizzazione, tali istruzioni sono elaborate con la richiesta di analisi. In modalità Cloud o BYOK, ciò significa inviarle tramite l’infrastruttura backend Zush al provider IA rilevante. In modalità IA offline, sono elaborate dal tuo modello locale.
- IA locale: se abiliti la modalità IA offline, sei responsabile di installare, eseguire, aggiornare e scegliere i tuoi modelli locali Ollama. Qualità, velocità, uso dello spazio e disponibilità dipendono dal tuo dispositivo e dalla tua installazione Ollama.
- Nessuna garanzia: non garantiamo l’accuratezza, completezza o affidabilità assoluta delle informazioni generate dalle funzioni IA.
- Assistenti IA e MCP: puoi collegare a Zush assistenti IA di terze parti tramite il server MCP di Zush. Sei tu a scegliere e autorizzare questi assistenti, ai quali si applicano i rispettivi termini. Le azioni che un assistente esegue tramite il server MCP di Zush sono considerate tue. Le modifiche possono essere applicate senza un’ulteriore conferma in Zush, quindi controlla le modifiche proposte e conserva copie di backup dei file importanti.

### 5. Limiti d’uso e fair use

La versione gratuita di Zush include limiti d’uso (ad esempio un numero limitato di file elaborati con IA). Ci riserviamo il diritto di monitorare l’uso e sospendere account che tentano di aggirare questi limiti o adottano comportamenti abusivi.

### 6. Proprietà intellettuale

Tutti i diritti, titoli e interessi su Zush (esclusi i contenuti forniti dagli utenti) rimarranno proprietà esclusiva di Kirill Isachenko. "Zush" e i loghi associati sono marchi di Kirill Isachenko.

### 7. I tuoi file e contenuti

Sei responsabile dei file che elabori con Zush e devi avere il diritto di elaborarli. Non usare Zush per elaborare contenuti la cui detenzione o distribuzione è illegale.

Zush elabora i file automaticamente. Non ne esaminiamo il contenuto e non verifichiamo se sia lecito. I fornitori di IA cloud applicano le proprie politiche di utilizzo e possono rifiutare o bloccare le richieste. Possiamo sospendere l’accesso se veniamo a conoscenza di una violazione e rispondere a richieste legittime delle autorità.

### 8. Condotta dell’utente

Accetti di non:

- effettuare reverse engineering, decompilare o disassemblare l’applicazione, né usare strumenti di IA per farlo, salvo quando la legge applicabile lo consente espressamente.
- usare il Servizio per scopi illegali.
- tentare di ottenere accesso non autorizzato ai nostri servizi backend o sistemi di licenza.
- accedere al backend di Zush con mezzi diversi dalle applicazioni ufficiali Zush o dal server MCP di Zush.
- estrarre o tentare di estrarre prompt, istruzioni del modello o altre parti non pubbliche del Servizio.
- usare il Servizio per creare dataset destinati ad addestrare o migliorare un modello di IA o un servizio concorrente.
- vendere, condividere o trasferire a terzi chiavi di licenza o account.
- aggirare o azzerare i limiti del piano gratuito, ad esempio modificando gli identificatori del dispositivo, creando più account, reinstallando Zush o usando i risultati dell’anteprima per rinominare i file fuori da Zush al fine di evitare tali limiti.
- usare script, bot o agenti IA per ottenere ripetutamente un utilizzo gratuito.
- consentire o chiedere a un agente IA o a qualsiasi altro terzo di fare ciò che questi Termini vietano.

### 9. Risoluzione

Possiamo sospendere o revocare la tua licenza se violi questi Termini. Le sezioni su proprietà intellettuale, limitazione di responsabilità e legge applicabile restano valide anche dopo la risoluzione.

### 10. Limitazione di responsabilità

NELLA MASSIMA MISURA CONSENTITA DALLA LEGGE, KIRILL ISACHENKO NON SARÀ RESPONSABILE PER DANNI INDIRETTI, INCIDENTALI, SPECIALI, CONSEQUENZIALI O PUNITIVI, O PER PERDITA DI PROFITTI O RICAVI, O PER PERDITA DI DATI (INCLUSA PERDITA O CORRUZIONE DI FILE), DERIVANTI DALL’USO DEL SERVIZIO.

### 11. Esclusione di garanzie

IL SERVIZIO È FORNITO "COSÌ COM’È" E "COME DISPONIBILE" SENZA GARANZIE DI ALCUN TIPO, ESPRESSE O IMPLICITE.

### 12. Legge applicabile

Questi Termini saranno regolati e interpretati secondo le leggi della Thailandia, Phuket, senza riguardo ai principi di conflitto di leggi.

### 13. Modifiche ai Termini

Possiamo aggiornare questi Termini di tanto in tanto. Ti informeremo di eventuali modifiche aggiornando la data "Ultimo aggiornamento" in cima a questo documento o tramite notifica in-app.

### 14. Informazioni di contatto

Se hai domande su questi Termini, contattaci a: [support@zushapp.com](mailto:support@zushapp.com)`,
    '/refund-policy': `Vogliamo che tu sia soddisfatto di Zush. I rimborsi sono gestiti dalla società che ha elaborato il pagamento, secondo la propria politica. La trovi indicata sulla ricevuta.

### Acquisti tramite Paddle

Gli acquisti sul nostro sito e nelle app Zush, inclusa la versione Microsoft Store, sono elaborati da Paddle, il nostro Merchant of Record. Offriamo una garanzia di rimborso di 14 giorni dalla data di acquisto. Si applica anche la [politica di rimborso di Paddle](https://www.paddle.com/legal/refund-policy):

- Per usufruire della garanzia, richiedi il rimborso entro 14 giorni dalla data di acquisto. Paddle elabora il rimborso.
- Se la legge del tuo Paese ti riconosce un diritto di recesso o di annullamento, si applica come descritto nella politica di Paddle.
- Per richiedere un rimborso, usa il link nella ricevuta di Paddle o vai su [paddle.net](https://paddle.net).
- I rimborsi approvati vengono accreditati, se possibile, sul metodo di pagamento originale entro 14 giorni dall’approvazione. La tua banca potrebbe impiegare più tempo per mostrare l’accredito.
- L’accesso PRO termina quando l’acquisto viene rimborsato.

### Acquisti tramite Mac App Store

Apple elabora questi acquisti e decide sui rimborsi secondo i propri termini. Richiedi il rimborso su [reportaproblem.apple.com](https://reportaproblem.apple.com). Noi non possiamo rimborsare gli acquisti effettuati sul Mac App Store.

### Abbonamenti mensili

I piani mensili si rinnovano automaticamente finché non li annulli. Annulla gli abbonamenti Paddle dal link nell’email di conferma o su [paddle.net](https://paddle.net), e quelli del Mac App Store nelle impostazioni del tuo account Apple. L’annullamento interrompe i pagamenti futuri e PRO resta attivo fino alla fine del periodo pagato.

### Serve aiuto?

Se qualcosa in Zush non funziona o non sai a chi inviare la richiesta, scrivi a [refund@zushapp.com](mailto:refund@zushapp.com) indicando il numero d’ordine e l’indirizzo email usato per l’acquisto.

### I tuoi diritti di legge

Nulla in questa politica limita i diritti che ti spettano come consumatore secondo la legge del tuo Paese.

### Modifiche a questa politica

Ci riserviamo il diritto di modificare questa politica di rimborso in qualsiasi momento. Ogni modifica sarà pubblicata su questa pagina con una data "Ultimo aggiornamento" aggiornata.`,
  },
  ja: {
    '/privacy-policy': `このプライバシーポリシーは、Zush（"Kirill Isachenko"、"当社"、"私たち"）が、macOS および Windows アプリケーションと関連サービスの利用時に、どのように情報を収集、使用、保護するかを説明します。

### 1. 収集する情報

**1.1 ファイル内容データ**
AI による整理・リネーム機能を提供するため、Zush はユーザーが選択または監視するファイルを処理します。

- **画像、RAW プレビュー、SVG、一部の PDF などの視覚ファイル**は、分析前に圧縮されたプレビュー画像へ変換される場合があります。
- **テキストファイル、メール、スプレッドシート、プレゼンテーション、一部の PDF などの対応ドキュメント**は、リクエスト送信前にデバイス上で生成される抽出テキストまたはコンパクトな内容要約を使って分析される場合があります。

通常のクラウド動作では、文字起こしに必要な限定的な音声ペイロードや iWork ファイルの一時変換が必要な場合を除き、元のフル解像度ファイルがデバイス外へ送信されることはありません。オフライン AI モードを有効にした場合、対応ファイルの分析は Zush クラウドや第三者 AI プロバイダーではなく、Ollama または LM Studio 経由のプライベートなローカルモデルで実行されます。

**1.2 プロンプトおよび指示データ**
AI プロンプトエディタやその他のプロンプトカスタマイズ機能を使用する場合、入力したカスタムリネームプロンプトおよびタグ付けプロンプトは、AI プロバイダーが指示に従えるよう分析リクエストとともに送信されます。

**1.3 デバイス識別子**
匿名のデバイス識別子（machine UUID）が、利用状況の追跡、レート制限、ライセンス適用のために各分析リクエストとともに送信されます。この識別子には個人情報は含まれません。

Windows の無料版では、ハッシュ化された PC 識別子も送信される場合があります。これは、再インストール後も含めて無料枠を PC ごとに 1 回適用し、不正利用を防ぐために使用します。元の識別子は送信されず、ハッシュが広告に使用されることもありません。無料枠が適用される間、保管します。

**1.4 ライセンスおよび利用データ**
ライセンス管理と利用制限の適用に必要な情報を収集します。

- メールアドレス: 購入時に提供されます。
- ライセンス状態: PRO ライセンスまたはサブスクリプションに関する情報。
- 利用回数: 利用制限を管理するため、AI で処理されたファイル数を追跡します。

**1.5 支払い情報**
当社はクレジットカード情報を保存または処理しません。すべての支払いは、決済処理業者である [Paddle.com](https://www.paddle.com)（当社ウェブサイトおよび Zush アプリでの購入、Microsoft Store 版を含む）と [Apple](https://www.apple.com/legal/privacy/)（Mac App Store 購入）によって安全に処理されます。詳細は各社のプライバシーポリシーをご確認ください。

ストア購入の場合、Zush は PRO 権限の確認、購入復元、不正防止、アカウント状態の維持のため、ストアの製品および取引識別子を Zush バックエンドに送信します。

### 2. 情報の利用方法

収集した情報は次の目的で使用します。

- サービスの提供および維持。
- PRO ライセンスの処理および確認。
- AI でファイルを分析し、説明的なファイル名、タグ、メタデータを生成すること。
- ユーザーが提供するカスタムリネームまたはタグ付け指示の適用。
- 技術通知、更新、サポートメッセージの送信。

### 3. データ処理と AI

Zush はファイル分析ペイロードを第三者 AI サービスへ送信します。

- **デフォルトフロー（Zush Cloud AI）:** ファイル分析とフォルダ整理のリクエストは、プラン、利用状況、ファイル形式、可用性、フォールバックルーティングに応じて、Zush サーバー経由で Google Gemini、OpenRouter、または Alibaba Cloud Model Studio（Qwen）へ送信されます。OpenRouter は、選択されたモデルを提供する事業者（OpenRouter の推論パートナーがホストする DeepSeek モデルなど）にリクエストを転送します。音声の文字起こしリクエストは Groq に送信されます。
- **Qwen のグローバル処理:** Alibaba Cloud Model Studio の Global サービス展開範囲を使用する場合、静的なリクエストデータは選択された米国（バージニア）リージョンに残りますが、暗号化された一時的な推論データは、中国国内または中国国外を含む他のリージョンの利用可能なノードで処理される場合があります。一時的な推論データは推論ノードに永続保存されません。地理的なデータレジデンシー要件があるユーザーは、その要件を満たすオフライン AI または BYOK プロバイダー構成を使用してください。
- **Bring Your Own Key (BYOK):** すべてのプランのユーザーは Google Gemini、OpenRouter、OpenAI、Anthropic Claude 用の独自 API キーを設定できます。BYOK キーはシステムの安全なストレージにローカル保存されます。BYOK モードでは、キーの検証と AI リクエスト処理に必要な場合にのみ、Zush バックエンドおよび選択された AI プロバイダーへ送信されます。OpenRouter では、OpenRouter と選択したモデルの提供元の両方がリクエストを処理する場合があります。Zush バックエンドは BYOK API キーを永続保存しません。
- **オフライン AI モード:** すべてのプランのユーザーは Ollama または LM Studio 経由のプライベートなローカルモデルで対応ファイルを処理できます。オフライン AI モードでは、ファイル分析内容はユーザーのデバイス上で処理され、分析のために Zush サーバーや第三者 AI プロバイダーへ送信されません。Zush はライセンス、更新、サポート、内容を伴わない運用確認のためにバックエンドサービスへ接続する場合があります。

**Cloud および BYOK モードで送信される内容:** ファイル種別に応じて、圧縮プレビュー画像、抽出されたドキュメントテキスト、またはコンパクトな内容要約、MIME タイプ、拡張子、言語設定、再生成および BYOK 設定、匿名デバイス識別子、送信したカスタムリネームまたはタグ付けプロンプトが含まれる場合があります。より良い候補生成のため、ファイル名などの基本メタデータが含まれる場合もあります。

**自動的に送信されない内容:** 元のフル解像度ファイル内容およびローカルフォルダパスは個別フィールドとして送信されません。ただし、個人情報がプレビュー、デザインプレビュー、抽出テキスト、文字起こし、音声ペイロード、一時的な iWork プレビュー、またはカスタムプロンプト内に含まれる場合、その情報はリクエストの一部として処理される可能性があります。

**データ保持:** プレビュー、デザインプレビュー、抽出テキスト、一時的な iWork PDF プレビュー、文字起こし、音声ペイロード、要約、テンプレート、Naming Blocks、カスタムプロンプトはリアルタイム分析のために処理されます。Zush は通常動作の一部として処理後のファイル内容を保存せず、カスタムプロンプトをアプリ機能として意図的に保存しません。送信データは第三者 AI プロバイダーの条件に従って処理または保持される場合があります。ファイル内容およびプロンプトテキストは、Zush が自社モデルの学習に使用することはありません。

**MCP で接続した AI アシスタント:** AI アシスタントを Zush に接続すると、Zush はリクエストへの応答に必要な情報（ファイル名、フォルダの場所、提案された名前とタグ、プランと利用状況など）をアシスタントと共有します。アシスタントとその提供元は、それぞれのプライバシー規約に従ってこの情報を処理します。これは Zush がローカル AI モデルを使用する場合にも当てはまります。ファイルの分析はデバイス上で行われますが、アシスタントと共有された結果はその提供元に送信されることがあります。アシスタントの接続解除や Zush MCP の無効化はいつでも行えます。

**安全性チェックと法的要請:** 当社は、ユーザーが処理するファイルの内容を確認しません。クラウド AI プロバイダーは、利用ポリシーに違反するコンテンツがないかリクエストを自動的に検査し、独自の規約に従って対応する場合があります。法律で求められる場合、当社はライセンス、デバイス、利用状況の記録など、保有する情報を開示することがあります。

### 4. 第三者サービス

当社は以下のサービス提供者とデータを共有します。

- **AI プロバイダー:** Google Gemini、[OpenRouter](https://openrouter.ai/privacy) とそのモデル提供元、[Alibaba Cloud Model Studio（Qwen）](https://www.alibabacloud.com/help/en/model-studio/privacy-notice)、Groq（音声の文字起こし）。BYOK では Google Gemini、OpenRouter とそのモデル提供元、OpenAI、Anthropic Claude を利用できます。
- **ローカル AI ランタイム:** Ollama または LM Studio をインストールし、Zush で選択した場合のそのランタイム。いずれもユーザーのデバイス上で動作し、ローカルのインストールにより管理されます。
- **クラウドインフラ:** Supabase（バックエンドデータベース、ライセンス、API リレー）。
- **決済処理業者:** [Paddle.com](https://www.paddle.com)（当社ウェブサイトおよび Zush アプリでの購入、Microsoft Store 版を含む）、[Apple](https://www.apple.com/legal/privacy/)（Mac App Store 購入）。
- **エラートラッキング:** Sentry（匿名のクラッシュおよびエラーレポート）。
- **利用分析:** TelemetryDeck（プライバシー重視のプロダクト分析）および PostHog（プライバシーに配慮したウェブサイト分析）。

各第三者プロバイダーは、それぞれのプライバシーポリシーに従ってデータを処理します。各ポリシーの確認を推奨します。

### 4.1 Microsoft Advertising (UET)

米国の訪問者に対し、当サイトは Microsoft Universal Event Tracking（UET）を使用して、訪問および Windows ダウンロードボタンのクリックを広告に関連付けます。Microsoft は IP アドレス、ブラウザー情報、ページ URL、広告クリック識別子、Cookie 識別子を受け取る場合があります。米国外、国が不明な場合、または Global Privacy Control（GPC）か Do Not Track が有効な場合、UET は読み込まれません。クリックはダウンロードの完了やインストールを証明しません。同意ポップアップは表示しません。[Microsoft のプライバシーに関する声明](https://privacy.microsoft.com/privacystatement)をご覧ください。

米国からの Microsoft Ads 経由のアクセスでは、当社サーバーが Microsoft のクリック ID を90日間保存し、期限切れの ID を毎日の処理で削除します。Microsoft Store にはランダムな計測コードを渡し、クリック ID や利用者の身元は含めません。ブラウザーはこのコードを sessionStorage に最大30分間保持し、この機能のために新しい Cookie を追加しません。診断が有効な Windows Store 版は、コードとデバイス ID を送信し、初回起動と Paddle で確認された PRO の支払い、更新、返金を広告に関連付けることがあります。Web サイトの広告計測は GPC と Do Not Track を尊重します。

Microsoft Store 内の広告から Zush をインストールした場合、Store はその広告の Microsoft クリック ID をアプリに渡します。診断が有効な Windows Store 版は、この ID をデバイス ID とともに当社サーバーへ送信し、初回起動と Paddle で確認された PRO の支払い、更新、返金をその広告に関連付けます。これはすべての国で適用されます。クリック ID は、遅くとも初回起動から90日が経過した後の毎日の処理で削除します。診断を無効にすると送信されません。

### 5. データセキュリティ

当社は、不正アクセス、開示、破壊から情報を保護するために合理的なセキュリティ対策を実施します。BYOK API キーは macOS Keychain にローカル保存され、Zush バックエンドには永続保存されません。BYOK 使用時、キーは検証および選択されたプロバイダーへのリクエスト完了に必要な場合にのみ送信されます。ただし、インターネット送信または電子保存の方法が 100% 安全であるとは限りません。

### 6. ユーザーの権利

所在地によっては、GDPR や CCPA などのデータ保護法に基づき、個人データへのアクセス、訂正、削除などの権利を有する場合があります。これらの権利を行使するには当社までご連絡ください。

### 7. 本ポリシーの変更

当社はこのプライバシーポリシーを随時更新する場合があります。"最終更新日" は最新の変更を反映します。

### 8. お問い合わせ

このプライバシーポリシーに関する質問は、[support@zushapp.com](mailto:support@zushapp.com) までご連絡ください。`,
    '/terms-of-service': `Zush へようこそ。本利用規約（"規約"）は、Kirill Isachenko（"当社"、"私たち"）が提供する macOS および Windows 向け Zush アプリケーション、zushapp.com ウェブサイト、Zush のバックエンドサービス、Zush MCP サーバー（総称して"サービス"）の利用を規定します。Zush をダウンロード、インストール、または使用することで、本規約に同意したものとみなされます。

### 1. サービスの説明

Zush は、人工知能（AI）を使ってファイルの整理、リネーム、メタデータ管理を支援する macOS および Windows 向けデスクトップユーティリティです。機能には、画像、デザインファイル、音声、動画、PDF と iWork を含む対応ドキュメントの自動リネーム、再利用可能なテンプレート、145+ Naming Blocks、スマートメタデータタグ付け（macOS の Finder タグ、Windows のファイルプロパティ、Spotlight メタデータ）、ファイルタイプ除外付きのフォルダ監視、リネームおよびタグ付け動作のための任意のカスタム AI プロンプト制御、macOS の Finder コンテキストメニューからのリネーム、BYOK クラウド処理、Ollama 経由のプライベートなローカルモデルによるオフライン AI モードが含まれます。

### 2. ソフトウェアライセンス

当社は、本規約に従い、ユーザーが所有または管理する macOS または Windows デバイス上で、個人利用または社内業務の目的で Zush を使用するための、非独占的、譲渡不可、取消可能、限定的なライセンスを付与します。

### 3. 購入と支払い

**3.1 🌟 PRO バージョン**
FREE では Cloud AI、BYOK、Offline AI 共通で 50 回リネームできます。"🌟 PRO" アップグレードはこの上限を解除し、現在の高度な PRO 機能を含みます。現在の価格はアプリおよびウェブサイトに表示されます。

**3.2 料金プラン**
当社は無料利用に加えて 2 つの有料 PRO プランを提供します。

- **Zush Free**: Cloud AI、BYOK、オフライン AI 共通で 50 回リネームできます。
- **Zush PRO**: Monthly（月額 ${PRO_PRICING.monthly.usd} ドル）または One-Time（${PRO_PRICING.oneTime.usd} ドル）。どちらも Cloud AI、BYOK、オフライン AI 共通のリネーム上限を解除します。

FREE の 50 回上限は Cloud AI、BYOK、Offline AI 共通で、リセットされません。有料 PRO プランはこの上限を解除します。

**3.3 利用制限**
無料版には AI クラウド機能の利用制限があります。有料 PRO プランでは、合理的な技術的保護措置の範囲でクラウドリネーム制限が解除されます。現在の制限はアプリ内に表示されます。

**3.5 Merchant of Record**
当社ウェブサイトおよび Zush アプリ（Microsoft Store 版を含む）での購入は、オンラインリセラー [Paddle.com](https://www.paddle.com) が処理します。Paddle はこれらの注文の Merchant of Record であり、支払いと返金に関する問い合わせに対応します。

Mac App Store での購入は、Apple の支払い、返金、アカウント条件に従って Apple が処理します。

**3.6 返金**
返金リクエストは、お支払いを処理した会社（Paddle または Apple）がその会社のポリシーに従って対応します。申請方法は当社の [返金ポリシー](/refund-policy) をご覧ください。

### 4. AI 機能と正確性

Zush は人工知能を使ってファイルを分析し、名前およびメタデータの候補を生成します。

- ユーザーの責任: AI は時に不正確または予期しない結果を生成する可能性があるため、サービスがファイルに加える変更を確認・検証する責任はユーザーにあります。
- ユーザー提供の指示: カスタムリネームプロンプト、タグ付けプロンプト、その他のカスタマイズテキストを入力した場合、それらの指示は分析リクエストとともに処理されます。Cloud または BYOK モードでは、Zush バックエンド経由で該当 AI プロバイダーに送信されます。オフライン AI モードではローカルモデルで処理されます。
- ローカル AI: オフライン AI モードを有効にする場合、ローカル Ollama モデルのインストール、実行、更新、選択はユーザーの責任です。ローカルモデルの品質、速度、ストレージ使用量、可用性はデバイスと Ollama インストールに依存します。
- 無保証: AI 機能によって生成される情報の絶対的な正確性、完全性、信頼性を保証しません。
- AI アシスタントと MCP: Zush MCP サーバーを通じて、第三者の AI アシスタントを Zush に接続できます。アシスタントの選択と許可はユーザー自身が行い、各アシスタントにはそれぞれの規約が適用されます。アシスタントが Zush MCP サーバーを通じて行う操作は、ユーザー自身の操作とみなされます。変更は Zush での追加確認なしに適用される場合があるため、提案された変更を確認し、重要なファイルのバックアップを保管してください。

### 5. 利用制限とフェアユース

Zush の無料版には利用制限（例: AI 処理ファイル数の制限）が含まれます。当社は利用状況を監視し、制限を回避しようとする、または不正利用を行うアカウントを停止する権利を留保します。

### 6. 知的財産

Zush に関するすべての権利、権原、利益（ユーザー提供コンテンツを除く）は Kirill Isachenko の独占的財産として残ります。"Zush" および関連ロゴは Kirill Isachenko の商標です。

### 7. ユーザーのファイルとコンテンツ

ユーザーは Zush で処理するファイルについて責任を負い、それらを処理する権利を有している必要があります。所持または配布が違法なコンテンツの処理に Zush を使用しないでください。

Zush はファイルを自動的に処理します。当社はその内容を確認せず、適法かどうかの判定も行いません。クラウド AI プロバイダーは独自の利用ポリシーを適用し、リクエストを拒否またはブロックする場合があります。違反を知った場合、当社はアクセスを停止することがあり、また当局からの適法な要請に応じることがあります。

### 8. ユーザーの行為

ユーザーは以下を行わないことに同意します。

- アプリケーションのリバースエンジニアリング、逆コンパイル、逆アセンブルを行うこと、またはそのために AI ツールを使用すること（適用法で明示的に認められている場合を除く）。
- 違法な目的でサービスを使用すること。
- バックエンドサービスまたはライセンスシステムへ不正アクセスを試みること。
- 公式の Zush アプリケーションまたは Zush MCP サーバー以外の方法で Zush のバックエンドにアクセスすること。
- プロンプト、モデルへの指示、その他サービスの非公開部分を抽出すること、または抽出を試みること。
- 競合する AI モデルまたはサービスの学習や改善のためのデータセットを作成する目的でサービスを使用すること。
- ライセンスキーまたはアカウントを第三者に販売、共有、譲渡すること。
- 無料プランの制限を回避またはリセットすること。例として、デバイス識別子の変更、複数アカウントの作成、Zush の再インストール、制限を避ける目的でプレビュー結果を使って Zush の外でファイル名を変更することが挙げられます。
- スクリプト、ボット、AI エージェントを使用して無料利用を繰り返し得ること。
- 本規約で禁止されている行為を、AI エージェントその他の第三者に許可または指示すること。

### 9. ライセンスの終了

ユーザーが本規約に違反した場合、当社はライセンスを停止または終了することがあります。知的財産、責任の制限、準拠法に関する条項は、終了後も引き続き適用されます。

### 10. 責任の制限

法律で認められる最大限の範囲において、KIRILL ISACHENKO は、サービス利用に起因する間接的、偶発的、特別、結果的、懲罰的損害、利益または収益の損失、データ損失（ファイルの喪失または破損を含む）について責任を負いません。

### 11. 保証の否認

サービスは、明示または黙示を問わず、いかなる保証もなく、"現状有姿" および "提供可能な範囲" で提供されます。

### 12. 準拠法

本規約は、抵触法の原則にかかわらず、タイ王国プーケットの法律に準拠し、解釈されます。

### 13. 規約の変更

当社は本規約を随時更新する場合があります。変更は、この文書上部の "最終更新日" を更新するか、アプリ内通知によって知らせます。

### 14. 連絡先

本規約に関する質問は、[support@zushapp.com](mailto:support@zushapp.com) までご連絡ください。`,
    '/refund-policy': `Zush に満足していただきたいと考えています。返金は、お支払いを処理した会社がその会社のポリシーに従って対応します。どの会社かは領収書で確認できます。

### Paddle での購入

当社ウェブサイトおよび Zush アプリ（Microsoft Store 版を含む）での購入は、Merchant of Record である Paddle が処理します。購入日から 14 日間の返金保証を提供します。あわせて [Paddle の返金ポリシー](https://www.paddle.com/legal/refund-policy)も適用されます。

- 返金保証を利用するには、購入日から 14 日以内に返金を申請してください。返金処理は Paddle が行います。
- お住まいの国の法律で撤回権または解約権が認められている場合は、Paddle のポリシーに記載されたとおりに適用されます。
- 返金を申請するには、Paddle の領収書にあるリンクを使用するか、[paddle.net](https://paddle.net) にアクセスしてください。
- 承認された返金は、可能な場合、承認から 14 日以内に元の支払い方法へ返金されます。銀行での反映にはさらに時間がかかることがあります。
- 購入が返金されると、PRO の利用は終了します。

### Mac App Store での購入

Apple がこれらの購入を処理し、独自の規約に基づいて返金の可否を判断します。返金は [reportaproblem.apple.com](https://reportaproblem.apple.com) から申請してください。Mac App Store での購入を当社から返金することはできません。

### 月額サブスクリプション

月額プランは、解約するまで自動的に更新されます。Paddle のサブスクリプションは確認メールのリンクまたは [paddle.net](https://paddle.net) から、Mac App Store のサブスクリプションは Apple Account の設定から解約できます。解約すると以後の支払いは停止し、PRO は支払い済みの期間が終わるまで利用できます。

### お困りの場合

Zush が正しく動作しない場合や申請先がわからない場合は、注文番号と購入時に使用したメールアドレスを添えて [refund@zushapp.com](mailto:refund@zushapp.com) までご連絡ください。

### 法律上の権利

本ポリシーは、お住まいの国の法律で認められている消費者の権利を制限するものではありません。

### 本ポリシーの変更

当社はこの返金ポリシーをいつでも変更する権利を留保します。変更は、このページに更新された "最終更新日" とともに掲載されます。`,
  },
  ko: {
    '/privacy-policy': `이 개인정보 처리방침은 Zush("Kirill Isachenko", "당사", "우리")가 macOS 및 Windows 애플리케이션과 관련 서비스를 사용할 때 정보를 수집, 사용, 보호하는 방식을 설명합니다.

### 1. 수집하는 정보

**1.1 파일 콘텐츠 데이터**
AI 기반 정리 및 이름 변경 기능을 제공하기 위해 Zush는 사용자가 선택하거나 모니터링하는 파일을 처리합니다.

- **이미지, RAW 미리보기, SVG, 일부 PDF 같은 시각 파일**은 분석 전에 압축된 미리보기 이미지로 변환될 수 있습니다.
- **텍스트 파일, 이메일, 스프레드시트, 프레젠테이션, 일부 PDF 같은 지원 문서**는 요청 전송 전에 기기에서 생성된 추출 텍스트 또는 간결한 콘텐츠 요약을 사용해 분석될 수 있습니다.

일반적인 클라우드 작업에서 원본 전체 해상도 파일은 기기를 떠나지 않습니다. 오프라인 AI 모드를 활성화하면 지원 파일 분석은 Zush 클라우드나 타사 AI 제공자가 아니라 Ollama 또는 LM Studio를 통한 개인 로컬 모델에서 실행됩니다.

**1.2 프롬프트 및 지시 데이터**
AI 프롬프트 편집기 또는 기타 프롬프트 사용자 지정 기능을 사용하는 경우, 입력한 사용자 지정 이름 변경 프롬프트와 태그 프롬프트가 분석 요청과 함께 전송되어 AI 제공자가 지시를 따를 수 있습니다.

**1.3 기기 식별자**
익명 기기 식별자(machine UUID)가 사용 추적, 속도 제한, 라이선스 적용을 위해 각 분석 요청과 함께 전송됩니다. 이 식별자에는 개인 정보가 포함되지 않습니다.

Windows의 무료 버전은 해시 처리된 PC 식별자도 전송할 수 있습니다. 재설치 후에도 무료 사용량을 PC당 한 번 적용하고 오용을 방지하는 데 사용합니다. 원래 식별자는 전송되지 않으며, 해시는 광고에 사용되지 않습니다. 무료 사용량이 적용되는 동안 보관합니다.

**1.4 라이선스 및 사용 데이터**
라이선스를 관리하고 사용 제한을 적용하는 데 필요한 정보를 수집합니다.

- 이메일 주소: 구매 과정에서 제공됩니다.
- 라이선스 상태: PRO 라이선스 또는 구독에 대한 정보.
- 사용 횟수: 사용 제한 관리를 위해 AI 처리 파일 수를 추적합니다.

**1.5 결제 정보**
당사는 신용카드 정보를 저장하거나 처리하지 않습니다. 모든 결제는 결제 처리자인 [Paddle.com](https://www.paddle.com)(당사 웹사이트 및 Zush 앱에서의 구매, Microsoft Store 버전 포함)과 [Apple](https://www.apple.com/legal/privacy/)(Mac App Store 구매)을 통해 안전하게 처리됩니다. 자세한 내용은 각 개인정보 처리방침을 참고하세요.

스토어 구매의 경우 Zush는 PRO 권한 확인, 구매 복원, 남용 방지, 계정 상태 유지를 위해 스토어 제품 및 거래 식별자를 Zush 백엔드로 전송합니다.

### 2. 정보 사용 방법

수집한 정보는 다음 목적으로 사용됩니다.

- 서비스를 제공하고 유지합니다.
- PRO 라이선스를 처리하고 확인합니다.
- AI로 파일을 분석해 설명적인 파일 이름, 태그, 메타데이터를 생성합니다.
- 사용자가 제공하기로 선택한 사용자 지정 이름 변경 또는 태그 지시를 적용합니다.
- 기술 공지, 업데이트, 지원 메시지를 보냅니다.

### 3. 데이터 처리 및 AI

Zush는 파일 분석 payload를 타사 AI 서비스로 전송합니다.

- **기본 흐름(Zush Cloud AI):** 파일 분석 및 폴더 정리 요청은 플랜, 사용량, 파일 유형, 가용성 및 대체 라우팅에 따라 Zush 서버를 통해 Google Gemini, OpenRouter 또는 Alibaba Cloud Model Studio(Qwen)로 전달됩니다. OpenRouter는 선택된 모델을 제공하는 업체(예: OpenRouter 추론 파트너가 호스팅하는 DeepSeek 모델)로 요청을 전달합니다. 오디오 전사 요청은 Groq로 전송됩니다.
- **Qwen 글로벌 처리:** Alibaba Cloud Model Studio의 Global 서비스 배포 범위를 사용하는 경우 정적 요청 데이터는 선택한 미국(버지니아) 리전에 유지되지만, 암호화된 임시 추론 데이터는 중국 안팎을 포함한 다른 리전의 사용 가능한 노드에서 처리될 수 있습니다. 임시 추론 데이터는 추론 노드에 영구 저장되지 않습니다. 지리적 데이터 레지던시 요구 사항이 있는 사용자는 해당 요구 사항을 충족하는 오프라인 AI 또는 BYOK 제공자 구성을 사용해야 합니다.
- **Bring Your Own Key (BYOK):** 모든 플랜의 사용자는 Google Gemini, OpenRouter, OpenAI, Anthropic Claude용 자체 API 키를 구성할 수 있습니다. BYOK 키는 시스템의 안전한 저장소에 로컬 저장됩니다. BYOK 모드에서 키는 키 검증 및 AI 요청 처리에 필요한 경우에만 Zush 백엔드와 선택한 AI 제공자에게 전송됩니다. OpenRouter를 사용하면 OpenRouter와 선택한 모델의 제공자가 모두 요청을 처리할 수 있습니다. Zush 백엔드는 BYOK API 키를 영구 저장하지 않습니다.
- **오프라인 AI 모드:** 모든 플랜의 사용자는 Ollama 또는 LM Studio를 통한 개인 로컬 모델로 지원 파일을 처리할 수 있습니다. 오프라인 AI 모드에서는 파일 분석 콘텐츠가 사용자의 기기에서 처리되며 분석을 위해 Zush 서버나 타사 AI 제공자에게 전송되지 않습니다. Zush는 라이선스, 업데이트, 지원 또는 콘텐츠가 아닌 운영 점검을 위해 백엔드 서비스에 계속 접속할 수 있습니다.

**Cloud 및 BYOK 모드에서 전송되는 항목:** 파일 유형에 따라 압축 미리보기 이미지, 추출된 문서 텍스트 또는 간결한 콘텐츠 요약, MIME 타입, 파일 확장자, 언어 설정, 재생성 및 BYOK 설정, 익명 기기 식별자, 제출한 사용자 지정 이름 변경 또는 태그 프롬프트가 포함될 수 있습니다. 더 나은 이름 제안을 생성하기 위해 파일 이름 같은 기본 파일 메타데이터가 포함될 수도 있습니다.

**자동으로 전송되지 않는 항목:** 원본 전체 해상도 파일 콘텐츠와 로컬 폴더 경로는 별도 필드로 전송되지 않습니다. 다만 개인 정보가 파일 미리보기, 디자인 미리보기, 추출 텍스트, 전사, 오디오 payload, 임시 iWork 미리보기 또는 사용자 지정 프롬프트에 포함된 경우 해당 정보는 요청의 일부로 처리될 수 있습니다.

**데이터 보관:** 파일 미리보기, 디자인 미리보기, 추출 텍스트, 임시 iWork PDF 미리보기, 전사, 오디오 payload, 요약, 템플릿, Naming Blocks, 사용자 지정 프롬프트는 실시간 분석을 위해 처리됩니다. Zush는 일반 작업의 일부로 처리 후 파일 콘텐츠를 저장하지 않으며, 사용자 지정 프롬프트를 애플리케이션 기능으로 의도적으로 저장하지 않습니다. 제출된 데이터는 타사 AI 제공자의 자체 약관에 따라 처리 또는 보관될 수 있습니다. 파일 콘텐츠와 프롬프트 텍스트는 Zush가 자체 모델 학습에 사용하지 않습니다.

**MCP로 연결된 AI 어시스턴트:** AI 어시스턴트를 Zush에 연결하면 Zush는 요청에 답하는 데 필요한 정보(파일 이름, 폴더 위치, 제안된 이름과 태그, 플랜 및 사용 현황 등)를 어시스턴트와 공유합니다. 어시스턴트와 그 제공업체는 자체 개인정보 약관에 따라 이 정보를 처리합니다. Zush가 로컬 AI 모델을 사용할 때도 마찬가지입니다. 파일 분석은 기기에서 이루어지지만 어시스턴트와 공유된 결과는 해당 제공업체로 전송될 수 있습니다. 언제든지 어시스턴트 연결을 해제하거나 Zush MCP를 끌 수 있습니다.

**안전 검사 및 법적 요청:** 당사는 사용자가 처리하는 파일의 내용을 검토하지 않습니다. 클라우드 AI 제공업체는 자체 사용 정책을 위반하는 콘텐츠가 있는지 요청을 자동으로 검사하고 자체 약관에 따라 처리할 수 있습니다. 법률에서 요구하는 경우 당사는 라이선스, 기기 및 사용 기록 등 보유한 정보를 공개할 수 있습니다.

### 4. 타사 서비스

당사는 다음 서비스 제공자와 데이터를 공유합니다.

- **AI 제공자:** Google Gemini, [OpenRouter](https://openrouter.ai/privacy) 및 해당 모델 제공자, [Alibaba Cloud Model Studio(Qwen)](https://www.alibabacloud.com/help/en/model-studio/privacy-notice), Groq(오디오 전사). BYOK 사용 시 Google Gemini, OpenRouter 및 해당 모델 제공자, OpenAI 또는 Anthropic Claude를 사용할 수 있습니다.
- **로컬 AI 런타임:** Ollama 또는 LM Studio를 설치하고 Zush에서 선택한 경우 해당 런타임. 둘 다 사용자의 기기에서 실행되며 로컬 설치에 의해 관리됩니다.
- **클라우드 인프라:** Supabase(백엔드 데이터베이스, 라이선스, API relay).
- **결제 처리자:** [Paddle.com](https://www.paddle.com)(당사 웹사이트 및 Zush 앱에서의 구매, Microsoft Store 버전 포함), [Apple](https://www.apple.com/legal/privacy/)(Mac App Store 구매).
- **오류 추적:** Sentry(익명 크래시 및 오류 보고서).
- **사용 분석:** TelemetryDeck(개인정보 보호 중심 제품 분석) 및 PostHog(개인정보 보호 중심 웹사이트 분석).

각 타사 제공자는 자체 개인정보 처리방침에 따라 데이터를 처리합니다. 해당 정책을 검토하시기를 권장합니다.

### 4.1 Microsoft Advertising (UET)

미국 방문자에 대해서는 Microsoft Universal Event Tracking(UET)을 사용하여 방문 및 Windows 다운로드 버튼 클릭을 광고와 연결합니다. Microsoft는 IP 주소, 브라우저 정보, 페이지 URL, 광고 클릭 식별자 및 쿠키 식별자를 받을 수 있습니다. 미국 외 지역, 국가를 알 수 없는 경우 또는 Global Privacy Control(GPC)이나 Do Not Track이 활성화된 경우 UET를 로드하지 않습니다. 클릭은 다운로드 완료나 설치를 확인하지 않습니다. 동의 팝업은 표시하지 않습니다. [Microsoft 개인정보처리방침](https://privacy.microsoft.com/privacystatement)을 참조하세요.

미국에서 Microsoft Ads를 통해 방문한 경우 당사 서버는 Microsoft 클릭 ID를 90일 동안 보관하고 만료된 ID를 매일 정리합니다. Microsoft Store에는 클릭 ID나 사용자 신원이 포함되지 않은 무작위 기여도 코드를 전달합니다. 브라우저는 이 코드를 sessionStorage에 최대 30분 동안 보관하며 이 기능을 위해 새 쿠키를 추가하지 않습니다. 진단이 활성화된 Windows Store 버전은 코드와 기기 ID를 전송해 최초 실행 및 Paddle에서 확인된 PRO 결제, 갱신, 환불을 광고와 연결할 수 있습니다. 웹사이트 기여도 측정은 GPC 및 Do Not Track을 준수합니다.

Microsoft Store의 광고를 통해 Zush를 설치한 경우 Store는 해당 광고의 Microsoft 클릭 ID를 앱에 전달합니다. 진단이 활성화된 Windows Store 버전은 이 ID를 기기 ID와 함께 당사 서버로 전송해 최초 실행 및 Paddle에서 확인된 PRO 결제, 갱신, 환불을 해당 광고와 연결합니다. 이는 모든 국가에 적용됩니다. 클릭 ID는 늦어도 최초 실행 후 90일이 지난 뒤의 일일 정리 작업에서 삭제됩니다. 진단을 끄면 전송되지 않습니다.

### 5. 데이터 보안

당사는 무단 접근, 공개 또는 파괴로부터 정보를 보호하기 위해 합리적인 보안 조치를 시행합니다. BYOK API 키는 macOS Keychain에 로컬 저장되며 Zush 백엔드에 영구 저장되지 않습니다. BYOK 사용 시 키는 선택한 제공자 요청을 검증하고 완료하는 데 필요한 경우에만 전송됩니다. 그러나 인터넷 전송 또는 전자 저장 방식은 100% 안전하지 않습니다.

### 6. 귀하의 권리

위치에 따라 GDPR 또는 CCPA 같은 데이터 보호법에 따라 개인 데이터 접근, 수정, 삭제 권리 등을 가질 수 있습니다. 이러한 권리를 행사하려면 당사에 문의하세요.

### 7. 본 정책의 변경

당사는 이 개인정보 처리방침을 수시로 업데이트할 수 있습니다. "최종 업데이트" 날짜는 가장 최근 변경 사항을 반영합니다.

### 8. 문의

이 개인정보 처리방침에 대한 질문은 [support@zushapp.com](mailto:support@zushapp.com) 으로 문의하세요.`,
    '/terms-of-service': `Zush에 오신 것을 환영합니다. 본 서비스 약관("약관")은 Kirill Isachenko("당사", "우리")가 제공하는 macOS 및 Windows용 Zush 애플리케이션, zushapp.com 웹사이트, Zush 백엔드 서비스 및 Zush MCP 서버(통칭하여 "서비스") 사용에 적용됩니다. Zush를 다운로드, 설치 또는 사용하면 본 약관에 동의하는 것입니다.

### 1. 서비스 설명

Zush는 인공지능(AI)을 사용해 사용자가 파일을 정리, 이름 변경, 메타데이터 관리할 수 있도록 설계된 macOS 및 Windows용 데스크톱 유틸리티입니다. 기능에는 이미지, 디자인 파일, 오디오, 비디오, PDF 및 iWork를 포함한 지원 문서 자동 이름 변경, 재사용 가능한 템플릿, 145+ Naming Blocks, 스마트 메타데이터 태그(Finder 태그, Windows 파일 속성, Spotlight 메타데이터), 파일 유형 제외가 포함된 폴더 모니터링, 이름 변경 및 태그 동작을 위한 선택적 사용자 지정 AI 프롬프트 제어, macOS Finder 컨텍스트 메뉴 이름 변경, BYOK 클라우드 처리, Ollama를 통한 개인 로컬 모델 기반 오프라인 AI 모드가 포함됩니다.

### 2. 소프트웨어 라이선스

당사는 본 약관에 따라 사용자가 소유하거나 제어하는 macOS 또는 Windows 기기에서 개인적 용도 또는 내부 업무 용도로 Zush를 사용할 수 있는 비독점적이고 양도 불가능하며 취소 가능한 제한 라이선스를 부여합니다.

### 3. 구매 및 결제

**3.1 🌟 PRO 버전**
FREE는 Cloud AI, BYOK, 오프라인 AI에서 공통으로 50회 이름 변경을 제공합니다. "🌟 PRO" 업그레이드는 이 제한을 제거하고 현재의 고급 PRO 기능을 포함합니다. 현재 가격은 앱과 웹사이트에 표시됩니다.

**3.2 가격 플랜**
무료 사용과 두 가지 유료 PRO 플랜을 제공합니다.

- **Zush Free**: Cloud AI, BYOK, 오프라인 AI에서 공통으로 50회 이름 변경을 제공합니다.
- **Zush PRO**: Monthly 월 ${PRO_PRICING.monthly.label} 또는 One-Time ${PRO_PRICING.oneTime.label}. 둘 다 Cloud AI, BYOK, 오프라인 AI의 이름 변경 제한을 제거합니다.

FREE의 50회 제한은 Cloud AI, BYOK, 오프라인 AI에서 공유되며 초기화되지 않습니다. 유료 PRO 플랜은 이 제한을 제거합니다.

**3.3 사용 제한**
무료 버전에는 AI 기반 클라우드 기능 사용 제한이 있습니다. 유료 PRO 플랜은 합리적인 기술적 보호 장치에 따라 클라우드 이름 변경 제한을 제거합니다. 현재 제한은 애플리케이션에 표시됩니다.

**3.5 Merchant of Record**
당사 웹사이트와 Zush 앱(Microsoft Store 버전 포함)에서의 구매는 온라인 리셀러 [Paddle.com](https://www.paddle.com)이 처리합니다. Paddle은 이러한 주문의 Merchant of Record이며 결제 및 환불 문의를 처리합니다.

Mac App Store에서 이루어진 구매는 Apple의 결제, 환불 및 계정 약관에 따라 Apple이 처리합니다.

**3.6 환불**
환불 요청은 결제를 처리한 회사(Paddle 또는 Apple)가 자체 정책에 따라 처리합니다. 요청 방법은 당사의 [환불 정책](/refund-policy)을 참고하세요.

### 4. AI 기능 및 정확성

Zush는 인공지능을 사용해 파일을 분석하고 이름 및 메타데이터 제안을 생성합니다.

- 사용자 책임: AI는 때때로 부정확하거나 예상치 못한 결과를 생성할 수 있으므로, 서비스가 파일에 적용한 변경 사항을 검토하고 확인할 책임은 사용자에게 있습니다.
- 사용자 제공 지시: 사용자 지정 이름 변경 프롬프트, 태그 프롬프트 또는 기타 프롬프트 사용자 지정 텍스트를 입력하면 해당 지시가 분석 요청과 함께 처리됩니다. Cloud 또는 BYOK 모드에서는 Zush 백엔드 인프라를 통해 관련 AI 제공자에게 전송됩니다. 오프라인 AI 모드에서는 로컬 모델이 처리합니다.
- 로컬 AI: 오프라인 AI 모드를 활성화하면 로컬 Ollama 모델의 설치, 실행, 업데이트 및 선택은 사용자의 책임입니다. 로컬 모델 품질, 속도, 저장 공간 사용량, 가용성은 기기와 Ollama 설치에 따라 달라집니다.
- 보증 없음: AI 기능으로 생성된 정보의 절대적 정확성, 완전성 또는 신뢰성을 보장하지 않습니다.
- AI 어시스턴트 및 MCP: Zush MCP 서버를 통해 타사 AI 어시스턴트를 Zush에 연결할 수 있습니다. 어시스턴트는 사용자가 직접 선택하고 승인하며, 각 어시스턴트에는 해당 약관이 적용됩니다. 어시스턴트가 Zush MCP 서버를 통해 수행하는 작업은 사용자의 작업으로 간주됩니다. 변경 사항은 Zush에서 추가 확인 없이 적용될 수 있으므로 제안된 변경 사항을 검토하고 중요한 파일은 백업해 두세요.

### 5. 사용 제한 및 공정 사용

Zush 무료 버전에는 사용 제한(예: 제한된 AI 처리 파일 수)이 포함됩니다. 당사는 사용량을 모니터링하고 이러한 제한을 우회하려 하거나 남용 행위를 하는 계정을 정지할 권리를 보유합니다.

### 6. 지적 재산권

Zush에 대한 모든 권리, 소유권 및 이익(사용자 제공 콘텐츠 제외)은 Kirill Isachenko의 독점 재산으로 유지됩니다. "Zush" 및 관련 로고는 Kirill Isachenko의 상표입니다.

### 7. 사용자의 파일 및 콘텐츠

사용자는 Zush로 처리하는 파일에 대한 책임이 있으며 해당 파일을 처리할 권리가 있어야 합니다. 소지 또는 배포가 불법인 콘텐츠를 처리하는 데 Zush를 사용하지 마세요.

Zush는 파일을 자동으로 처리합니다. 당사는 파일 내용을 검토하거나 적법한지 확인하지 않습니다. 클라우드 AI 제공업체는 자체 사용 정책을 적용하며 요청을 거부하거나 차단할 수 있습니다. 당사는 위반 사실을 알게 되면 접근을 정지할 수 있으며, 당국의 적법한 요청에 응할 수 있습니다.

### 8. 사용자 행동

사용자는 다음을 하지 않기로 동의합니다.

- 관련 법률이 명시적으로 허용하는 경우를 제외하고, 애플리케이션을 리버스 엔지니어링, 디컴파일 또는 디스어셈블하거나 이를 위해 AI 도구를 사용하지 않습니다.
- 불법적인 목적으로 서비스를 사용하지 않습니다.
- 당사의 백엔드 서비스 또는 라이선스 시스템에 무단 접근을 시도하지 않습니다.
- 공식 Zush 애플리케이션 또는 Zush MCP 서버 이외의 방법으로 Zush 백엔드에 접근하지 않습니다.
- 프롬프트, 모델 지침 또는 서비스의 기타 비공개 부분을 추출하거나 추출하려고 시도하지 않습니다.
- 경쟁 AI 모델 또는 서비스를 학습시키거나 개선하기 위한 데이터 세트를 만드는 데 서비스를 사용하지 않습니다.
- 라이선스 키 또는 계정을 제3자에게 판매, 공유 또는 양도하지 않습니다.
- 무료 플랜의 제한을 우회하거나 초기화하지 않습니다. 예를 들어 기기 식별자 변경, 여러 계정 생성, Zush 재설치, 제한을 피하기 위해 미리보기 결과로 Zush 외부에서 파일 이름을 변경하는 행위가 이에 해당합니다.
- 스크립트, 봇 또는 AI 에이전트를 사용하여 무료 이용을 반복해서 얻지 않습니다.
- 본 약관이 금지하는 행위를 AI 에이전트나 다른 제3자에게 허용하거나 지시하지 않습니다.

### 9. 라이선스 종료

사용자가 본 약관을 위반하는 경우 당사는 라이선스를 정지하거나 종료할 수 있습니다. 지적 재산권, 책임 제한 및 준거법에 관한 조항은 종료 후에도 계속 적용됩니다.

### 10. 책임 제한

법률이 허용하는 최대 범위 내에서, KIRILL ISACHENKO는 서비스 사용으로 인해 발생하는 간접적, 우발적, 특별, 결과적 또는 징벌적 손해, 이익 또는 수익 손실, 데이터 손실(파일 손실 또는 손상 포함)에 대해 책임지지 않습니다.

### 11. 보증 부인

서비스는 명시적 또는 묵시적 보증 없이 "있는 그대로" 및 "사용 가능한 상태"로 제공됩니다.

### 12. 준거법

본 약관은 법률 충돌 원칙과 관계없이 태국 푸켓의 법률에 따라 규율되고 해석됩니다.

### 13. 약관 변경

당사는 본 약관을 수시로 업데이트할 수 있습니다. 변경 사항은 문서 상단의 "최종 업데이트" 날짜를 갱신하거나 앱 내 알림을 통해 고지합니다.

### 14. 연락처

본 약관에 대한 질문은 [support@zushapp.com](mailto:support@zushapp.com) 으로 문의하세요.`,
    '/refund-policy': `Zush에 만족하시기를 바랍니다. 환불은 결제를 처리한 회사가 자체 정책에 따라 진행합니다. 어느 회사인지는 영수증에서 확인할 수 있습니다.

### Paddle을 통한 구매

당사 웹사이트와 Zush 앱(Microsoft Store 버전 포함)에서의 구매는 Merchant of Record인 Paddle이 처리합니다. 구매일로부터 14일 환불 보장을 제공합니다. [Paddle 환불 정책](https://www.paddle.com/legal/refund-policy)도 함께 적용됩니다.

- 환불 보장을 이용하려면 구매일로부터 14일 이내에 환불을 요청하세요. 환불 처리는 Paddle이 진행합니다.
- 거주 국가의 법률이 철회권 또는 취소권을 보장하는 경우 Paddle 정책에 설명된 대로 적용됩니다.
- 환불을 요청하려면 Paddle 영수증의 링크를 사용하거나 [paddle.net](https://paddle.net) 에서 신청하세요.
- 승인된 환불금은 가능한 경우 승인 후 14일 이내에 원래 결제 수단으로 환불됩니다. 은행에 표시되기까지 시간이 더 걸릴 수 있습니다.
- 구매가 환불되면 PRO 이용이 종료됩니다.

### Mac App Store를 통한 구매

이 구매는 Apple이 처리하며 환불 여부도 Apple이 자체 약관에 따라 결정합니다. [reportaproblem.apple.com](https://reportaproblem.apple.com) 에서 환불을 요청하세요. Mac App Store 구매는 당사가 직접 환불할 수 없습니다.

### 월간 구독

월간 플랜은 취소할 때까지 자동으로 갱신됩니다. Paddle 구독은 확인 이메일의 링크나 [paddle.net](https://paddle.net) 에서, Mac App Store 구독은 Apple 계정 설정에서 취소할 수 있습니다. 취소하면 이후 결제가 중단되며 PRO는 결제한 기간이 끝날 때까지 유지됩니다.

### 도움이 필요하신가요?

Zush가 제대로 작동하지 않거나 어디로 요청해야 할지 모르겠다면 주문 번호와 구매에 사용한 이메일 주소를 포함해 [refund@zushapp.com](mailto:refund@zushapp.com) 으로 연락해 주세요.

### 법적 권리

본 정책은 거주 국가의 법률에 따른 소비자 권리를 제한하지 않습니다.

### 본 정책의 변경

당사는 언제든지 이 환불 정책을 수정할 권리를 보유합니다. 변경 사항은 업데이트된 "최종 업데이트" 날짜와 함께 이 페이지에 게시됩니다.`,
  },
  'zh-cn': {
    '/privacy-policy': `本隐私政策说明 Zush（"Kirill Isachenko"、"我们"或"我们的"）在你使用我们的 macOS 和 Windows 应用及相关服务时，如何收集、使用和保护你的信息。

### 1. 我们收集的信息

**1.1 文件内容数据**
为了提供 AI 驱动的整理和重命名功能，Zush 会处理你选择或监控的文件：

- **视觉文件**，例如图片、RAW 预览、SVG、设计文件和部分 PDF，可能会在分析前转换为压缩预览图或设计预览。
- **支持的文档**，例如文本文件、邮件、表格、演示文稿、iWork 文件和部分 PDF，可能会使用提取文本、临时 iWork PDF 预览或在你的设备上生成的紧凑内容摘要进行分析，然后再发送请求。
- **支持的音频文件** 可能会使用嵌入元数据、识别上下文、转录上下文、sidecar 转录数据，或在需要转录时使用受限音频 payload。

在正常云端操作中，除转录需要的受限音频 payload 或 iWork 分析所需的临时转换外，你的原始全分辨率文件不会离开你的设备。如果你启用离线 AI 模式，支持文件的分析会通过 Ollama 或 LM Studio 的私有本地模型运行，而不是通过 Zush 云端或第三方 AI 提供商。

**1.2 提示词和指令数据**
如果你使用 AI 提示词编辑器或其他提示词自定义功能，你输入的自定义重命名提示词和自定义标签提示词会随分析请求一起发送，以便 AI 提供商遵循你的指令。

**1.3 设备标识符**
每次分析请求都会发送匿名设备标识符（machine UUID），用于使用量跟踪、速率限制和许可证执行。该标识符不包含个人信息。

在 Windows 上，免费版还可能发送经过哈希处理的电脑标识符。我们用它来按每台电脑一次的方式提供免费额度（包括重新安装之后），并防止滥用。原始标识符不会被发送，该哈希值也不会用于广告。我们会在免费额度适用期间保留它。

**1.4 许可证和使用数据**
我们会收集管理许可证和执行使用限制所需的信息：

- 电子邮件地址：在购买过程中提供。
- 许可证状态：关于你的 PRO 许可证或订阅的信息。
- 使用计数：我们跟踪 AI 处理文件数量以管理使用限制。

**1.5 支付信息**
我们不存储或处理你的信用卡详细信息。所有付款均由我们的支付处理方安全处理：[Paddle.com](https://www.paddle.com)（在我们网站和 Zush 应用中的购买，包括 Microsoft Store 版本）和 [Apple](https://www.apple.com/legal/privacy/)（Mac App Store 购买）。详情请参阅它们各自的隐私政策。

对于应用商店购买，Zush 会将商店产品和交易标识符发送到 Zush 后端，用于验证 PRO 权益、恢复购买、防止滥用并维护账户状态。

### 2. 我们如何使用你的信息

我们使用收集的信息来：

- 提供和维护服务。
- 处理并验证你的 PRO 许可证。
- 使用 AI 分析文件，以生成描述性文件名、标签和元数据。
- 应用你选择提供的任何自定义重命名或标签指令。
- 向你发送技术通知、更新和支持消息。

### 3. 数据处理和 AI

Zush 会将文件分析 payload 发送给第三方 AI 服务进行分析：

- **默认流程（Zush Cloud AI）：** 根据方案、使用情况、文件类型、可用性和备用路由，文件分析和文件夹整理请求会通过 Zush 服务器发送给 Google Gemini、OpenRouter 或 Alibaba Cloud Model Studio（Qwen）。OpenRouter 会把请求转发给提供所选模型的服务商，例如由 OpenRouter 推理合作伙伴托管的 DeepSeek 模型。音频转录请求会发送给 Groq。
- **Qwen Global 处理：** 使用 Alibaba Cloud Model Studio 的 Global 服务部署范围时，静态请求数据会保留在所选的美国（弗吉尼亚）区域，而加密的临时推理数据可能会在其他区域的可用节点上处理，包括中国境内或境外。推理节点不会持久保留临时推理数据。有地理数据驻留要求的用户应使用离线 AI，或使用符合这些要求的 BYOK 提供商配置。
- **Bring Your Own Key (BYOK)：** 所有方案的用户都可以为 Google Gemini、OpenRouter、OpenAI 或 Anthropic Claude 配置自己的 API 密钥。BYOK 密钥会存储在系统的安全存储中。BYOK 模式下，密钥只会在验证密钥和处理 AI 请求时发送给 Zush 后端和所选 AI 提供商。使用 OpenRouter 时，OpenRouter 和所选模型的提供商都可能处理请求。Zush 后端不会永久存储 BYOK API 密钥。
- **离线 AI 模式：** 所有方案的用户都可以通过 Ollama 或 LM Studio 的私有本地模型处理支持的文件。在离线 AI 模式下，文件分析内容会在用户设备上处理，不会发送给 Zush 服务器或第三方 AI 提供商进行分析。Zush 仍可能为许可证、更新、支持或非内容类运营检查而联系后端服务。

**Cloud 和 BYOK 模式下会发送的内容：** 根据文件类型，这可能包括压缩预览图、设计预览、采样视频帧、字幕上下文、提取的文档文本、临时 iWork PDF 预览、音频元数据、转录上下文、转录所需的受限音频 payload 或紧凑内容摘要，以及 MIME 类型、文件扩展名、语言偏好、重新生成和 BYOK 设置、匿名设备标识符，以及你提交的任何自定义重命名或标签提示词。某些请求还可能包含基本文件元数据，例如用于生成更好重命名建议的文件名。

**不会自动发送的内容：** 原始全分辨率文件内容和本地文件夹路径不会作为单独字段发送。但是，如果个人信息出现在文件预览、设计预览、提取文本、转录、音频 payload、临时 iWork 预览或你输入的自定义提示词中，该信息可能会作为请求的一部分被处理。

**数据保留：** 文件预览、设计预览、提取文本、临时 iWork PDF 预览、转录、音频 payload、摘要、模板、Naming Blocks 和自定义提示词文本会用于实时分析。Zush 在正常操作中不会在处理后存储文件内容，也不会故意将自定义提示词文本作为应用功能进行存储。提交的数据仍可能根据第三方 AI 提供商自己的条款被处理或保留。Zush 不会使用你的文件内容和提示词文本训练我们自己的模型。

**通过 MCP 连接的 AI 助手：** 如果你将 AI 助手连接到 Zush，Zush 会与其共享响应你的请求所需的信息，例如文件名、文件夹位置、建议的名称和标签，以及你的方案和使用情况。助手及其提供商会按照各自的隐私条款处理这些信息。当 Zush 使用本地 AI 模型时也是如此：文件分析保留在你的设备上，但与助手共享的结果可能会发送给其提供商。你可以随时断开助手连接或关闭 Zush MCP。

**安全检查与法律要求：** 我们不会审阅你处理的文件内容。云端 AI 提供商可能会自动检查请求中是否含有违反其使用政策的内容，并按照其自身条款处理此类请求。在法律要求时，我们可能会披露我们持有的信息，例如许可证、设备和使用记录。

### 4. 第三方服务

我们会与以下服务提供商共享数据：

- **AI 提供商：** Google Gemini、[OpenRouter](https://openrouter.ai/privacy) 及其模型提供商、[Alibaba Cloud Model Studio（Qwen）](https://www.alibabacloud.com/help/en/model-studio/privacy-notice)，以及 Groq（音频转录）。使用 BYOK 时，可使用 Google Gemini、OpenRouter 及其模型提供商、OpenAI 或 Anthropic Claude。
- **本地 AI 运行时：** 如果你安装 Ollama 或 LM Studio 并在 Zush 中选择它，则为该运行时。两者都在你的设备上运行，并由你的本地安装管理。
- **云基础设施：** Supabase（后端数据库、许可证和 API relay）。
- **支付处理方：** [Paddle.com](https://www.paddle.com)（在我们网站和 Zush 应用中的购买，包括 Microsoft Store 版本）、[Apple](https://www.apple.com/legal/privacy/)（Mac App Store 购买）。
- **错误跟踪：** Sentry（匿名崩溃和错误报告）。
- **使用分析：** TelemetryDeck（注重隐私的产品分析）和 PostHog（注重隐私的网站分析）。

每个第三方提供商都会根据其自己的隐私政策处理数据。我们建议你查看这些政策。

### 4.1 Microsoft Advertising (UET)

对于位于美国的访客，网站使用 Microsoft Universal Event Tracking（UET）将访问和 Windows 下载按钮点击归因于广告。Microsoft 可能接收 IP 地址、浏览器信息、页面 URL、广告点击标识符和 Cookie 标识符。在美国以外、无法确定国家/地区或启用 Global Privacy Control（GPC）或 Do Not Track 时，不会加载 UET。点击不代表下载完成或安装成功。网站不显示同意弹窗。请参阅 [Microsoft 隐私声明](https://privacy.microsoft.com/privacystatement)。

对于来自美国的 Microsoft Ads 访问，我们的服务器会保存 Microsoft 点击 ID 90 天，并在每日清理时删除过期 ID。传递给 Microsoft Store 的是随机归因代码，不包含点击 ID 或您的身份。浏览器会在 sessionStorage 中保存该代码最多 30 分钟，不会为此功能新增 Cookie。启用诊断的 Windows Store 版本可将代码与设备 ID 一起发送，以便将首次启动以及 Paddle 确认的 PRO 付款、续费和退款归因于广告。网站归因遵循 GPC 和 Do Not Track。

如果您通过 Microsoft Store 中的广告安装 Zush，Store 会将该广告的 Microsoft 点击 ID 传递给应用。启用诊断的 Windows Store 版本会将其与设备 ID 一起发送到我们的服务器，以便将首次启动以及 Paddle 确认的 PRO 付款、续费和退款归因于该广告。这适用于所有国家和地区。我们最迟会在首次启动满 90 天后的每日清理中删除点击 ID。如果您关闭诊断，则不会发送该 ID。

### 5. 数据安全

我们实施合理的安全措施，以保护你的信息免受未经授权的访问、披露或破坏。BYOK API 密钥会存储在 macOS Keychain 本地，不会永久存储在 Zush 后端。使用 BYOK 时，密钥只会在验证密钥和完成所选提供商请求所需时传输。然而，任何互联网传输或电子存储方式都不是 100% 安全的。

### 6. 你的权利

根据你的所在地，你可能根据数据保护法律（如 GDPR 或 CCPA）享有相关权利，包括访问、更正或删除个人数据的权利。若要行使这些权利，请联系我们。

### 7. 本政策的变更

我们可能会不时更新本隐私政策。"最后更新"日期将反映最近的变更。

### 8. 联系我们

如果你对本隐私政策有任何问题，请通过以下方式联系我们：[support@zushapp.com](mailto:support@zushapp.com)`,
    '/terms-of-service': `欢迎使用 Zush。本服务条款（"条款"）约束你对 Kirill Isachenko（"我们"或"我们的"）提供的 macOS 和 Windows 版 Zush 应用、zushapp.com 网站、Zush 后端服务和 Zush MCP 服务器（统称"服务"）的使用。下载、安装或使用 Zush 即表示你同意受本条款约束。

### 1. 服务说明

Zush 是一款适用于 macOS 和 Windows 的桌面工具，旨在帮助用户使用人工智能（AI）整理、重命名和管理文件元数据。功能包括对图片、设计文件、音频、视频和支持的文档（包括 PDF 与 iWork）进行自动重命名、可复用模板、145+ Naming Blocks、智能元数据标签（macOS 上的 Finder 标签、Windows 上的文件属性以及 Spotlight 元数据）、带文件类型排除的文件夹监控、用于重命名和标签行为的可选自定义 AI 提示词控制、macOS Finder 右键菜单重命名、BYOK 云端处理，以及通过 Ollama 的私有本地模型实现的离线 AI 模式。

### 2. 软件许可

在遵守本条款的前提下，我们授予你非独占、不可转让、可撤销、有限的许可，允许你出于个人或内部业务目的，在你拥有或控制的 macOS 或 Windows 设备上使用 Zush。

### 3. 购买和付款

**3.1 🌟 PRO 版本**
FREE 在 Cloud AI、BYOK 和离线 AI 之间共享 50 次重命名。"🌟 PRO" 升级会移除此限制，并包含当前的高级 PRO 功能。当前价格会显示在应用和网站上。

**3.2 价格计划**
我们提供免费使用以及两个付费 PRO 方案：

- **Zush Free**：在 Cloud AI、BYOK 和离线 AI 之间共享 50 次重命名。
- **Zush PRO**：Monthly 每月 ${PRO_PRICING.monthly.label}，或 One-Time ${PRO_PRICING.oneTime.label}。两者都会移除 Cloud AI、BYOK 和离线 AI 的重命名限制。

FREE 的 50 次限制由 Cloud AI、BYOK 和离线 AI 共享，且不会重置。付费 PRO 方案会移除此限制。

**3.3 使用限制**
免费版对 AI 云端功能有使用限制。付费 PRO 方案会在合理技术保护措施范围内移除云端重命名限制。当前限制会显示在应用中。

**3.5 Merchant of Record**
在我们网站和 Zush 应用（包括 Microsoft Store 版本）中的购买由我们的在线经销商 [Paddle.com](https://www.paddle.com) 处理。Paddle 是这些订单的 Merchant of Record，并负责处理付款和退款咨询。

通过 Mac App Store 完成的购买由 Apple 按照其付款、退款和账户条款处理。

**3.6 退款**
退款请求由处理你付款的公司（Paddle 或 Apple）按照其自身政策办理。申请方式请参阅我们的 [退款政策](/refund-policy)。

### 4. AI 功能和准确性

Zush 使用人工智能分析文件并生成名称和元数据建议。

- 用户责任：由于 AI 偶尔可能产生错误或意外结果，你有责任审核并验证服务对文件所做的任何更改。
- 用户提供的指令：如果你输入自定义重命名提示词、标签提示词或其他提示词自定义文本，这些指令会随分析请求一起处理。在 Cloud 或 BYOK 模式下，这意味着它们会通过 Zush 后端基础设施发送给相关 AI 提供商。在离线 AI 模式下，它们由你的本地模型处理。
- 本地 AI：如果你启用离线 AI 模式，你需要负责安装、运行、更新和选择本地 Ollama 模型。本地模型的质量、速度、存储占用和可用性取决于你的设备和 Ollama 安装。
- 无保证：我们不保证 AI 功能生成的信息具有绝对准确性、完整性或可靠性。
- AI 助手与 MCP：你可以通过 Zush MCP 服务器将第三方 AI 助手连接到 Zush。这些助手由你选择和授权，并适用其各自的条款。助手通过 Zush MCP 服务器执行的操作视为你本人的操作。更改可能无需在 Zush 中再次确认即会应用，因此请检查建议的更改，并备份重要文件。

### 5. 使用限制和公平使用

Zush 免费版包含使用限制（例如有限数量的 AI 处理文件）。我们保留监控使用情况并暂停试图绕过这些限制或进行滥用行为的账户的权利。

### 6. 知识产权

Zush 的所有权利、所有权和权益（不包括用户提供的内容）均仍为 Kirill Isachenko 的专有财产。"Zush" 及其相关徽标是 Kirill Isachenko 的商标。

### 7. 你的文件和内容

你应对使用 Zush 处理的文件负责，并且必须有权处理这些文件。请勿使用 Zush 处理持有或传播即属违法的内容。

Zush 会自动处理文件。我们不会审阅文件内容，也不会检查其是否合法。云端 AI 提供商适用其自身的使用政策，可能会拒绝或阻止请求。如果我们得知存在违规行为，可以暂停访问权限，也可以回应主管机关的合法要求。

### 8. 用户行为

你同意不：

- 对应用进行逆向工程、反编译或反汇编，或使用 AI 工具进行此类操作，但适用法律明确允许的情况除外。
- 将服务用于任何非法目的。
- 试图未经授权访问我们的后端服务或许可证系统。
- 通过官方 Zush 应用或 Zush MCP 服务器以外的方式访问 Zush 后端。
- 提取或试图提取提示词、模型指令或服务的其他非公开部分。
- 使用服务构建数据集，用于训练或改进与之竞争的 AI 模型或服务。
- 向第三方出售、共享或转让许可证密钥或账户。
- 绕过或重置免费方案的限制，例如更改设备标识符、创建多个账户、重新安装 Zush，或为规避这些限制而使用预览结果在 Zush 之外重命名文件。
- 使用脚本、机器人或 AI 代理反复获取免费使用额度。
- 允许或指示 AI 代理或任何其他第三方从事本条款禁止的行为。

### 9. 许可终止

如果你违反本条款，我们可以暂停或终止你的许可。有关知识产权、责任限制和适用法律的条款在终止后继续适用。

### 10. 责任限制

在法律允许的最大范围内，KIRILL ISACHENKO 不对因你使用服务而产生的任何间接、偶然、特殊、后果性或惩罚性损害，或任何利润或收入损失，或任何数据损失（包括文件丢失或损坏）承担责任。

### 11. 保证免责声明

服务按"现状"和"可用状态"提供，不提供任何明示或默示的保证。

### 12. 适用法律

本条款应受泰国普吉府法律管辖并据其解释，不考虑其法律冲突原则。

### 13. 条款变更

我们可能会不时更新本条款。我们会通过更新本文档顶部的"最后更新"日期或通过应用内通知告知你任何变更。

### 14. 联系信息

如果你对本条款有任何问题，请通过以下方式联系我们：[support@zushapp.com](mailto:support@zushapp.com)`,
    '/refund-policy': `我们希望你喜欢 Zush。退款由处理你付款的公司按照其自身政策办理。你可以在收据上查看是哪家公司。

### 通过 Paddle 购买

在我们网站和 Zush 应用（包括 Microsoft Store 版本）中的购买由我们的 Merchant of Record Paddle 处理。我们自购买日起提供 14 天退款保证，同时适用 [Paddle 退款政策](https://www.paddle.com/legal/refund-policy)：

- 如需使用退款保证，请在购买日起 14 天内申请退款。退款由 Paddle 处理。
- 如果你所在国家/地区的法律赋予你撤回或取消的权利，则按照 Paddle 政策中的说明适用。
- 要申请退款，请使用 Paddle 收据中的链接，或访问 [paddle.net](https://paddle.net)。
- 获批的退款会在批准后 14 天内尽可能退回到你的原始付款方式。银行可能需要更长时间才能显示到账。
- 购买退款后，PRO 权限即终止。

### 通过 Mac App Store 购买

此类购买由 Apple 处理，并由 Apple 根据其自身条款决定是否退款。请在 [reportaproblem.apple.com](https://reportaproblem.apple.com) 申请退款。我们无法自行为 Mac App Store 购买办理退款。

### 月度订阅

月付方案会自动续订，直到你取消为止。Paddle 订阅可通过确认邮件中的链接或在 [paddle.net](https://paddle.net) 取消，Mac App Store 订阅可在 Apple 账户设置中取消。取消后不会再产生扣款，PRO 在已付费周期结束前仍然有效。

### 需要帮助？

如果 Zush 无法正常工作，或者你不确定该向哪里提交申请，请发送邮件至 [refund@zushapp.com](mailto:refund@zushapp.com)，并提供订单号和购买时使用的电子邮件地址。

### 你的法定权利

本政策不限制你根据所在国家/地区法律享有的消费者权利。

### 本政策的变更

我们保留随时修改本退款政策的权利。任何变更都会发布在本页面，并附带更新后的"最后更新"日期。`,
  },
};

export function getLegalMarkdown(locale: InternalLocale, route: LegalRoute): string {
  return LEGAL_MARKDOWN[locale]?.[route] ?? LEGAL_MARKDOWN.de![route];
}
