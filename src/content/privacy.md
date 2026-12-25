This Privacy Policy explains how Zush ("Kirill Isachenko," "we," "us," or "our") collects, uses, and protects your information when you use our macOS and Windows applications and related services.

### 1. Information We Collect

**1.1 File Content Data**
To provide AI-powered organizing and renaming features, Zush processes the files you select or monitor:

- **Visual files** such as images, RAW previews, SVGs, design files, and some PDFs may be converted into a compressed preview image before analysis.
- **Supported documents** such as text files, emails, spreadsheets, presentations, iWork files, and some PDFs may be analyzed using extracted text, a temporary iWork PDF preview, or a compact content summary generated on your device before the request is sent.
- **Supported audio files** may be analyzed using embedded metadata, recognition context, transcript context, sidecar transcript data, or a bounded audio payload when transcription is required.

Your original full-resolution files do not leave your device as part of normal cloud operation, except where a bounded audio payload is required for transcription or where an iWork file needs temporary conversion/export for analysis. If you choose a local AI mode (Ollama or LM Studio), supported file analysis runs through private local models on your device instead of Zush cloud or third-party AI providers.

**1.2 Prompt and Instruction Data**
If you use the AI prompt editor, reusable templates, Naming Blocks, or other prompt customization features, the custom rename prompt text, custom tagging prompt text, and selected naming structure you enter are sent with the analysis request so the AI provider can follow your instructions.

**1.3 Device Identifier**
An anonymous device identifier (machine UUID) is sent with each analysis request for usage tracking, rate limiting, and license enforcement. This identifier does not contain personal information.

On Windows, the free version may also send a hashed PC identifier. It lets us apply the free allowance once per PC, including after a reinstall, and prevent misuse. The original identifier is not sent, and the hash is not used for advertising. We keep it for as long as the free allowance applies.

**1.4 Licensing and Usage Data**
We collect information necessary to manage your license and enforce usage limits:

- Email Address: Provided during the purchase process.
- License Status: Information about your PRO license or subscription.
- Usage Counts: We track the number of AI-processed files to manage usage limits.

**1.5 Payment Information**
We do not store or process your credit card details. All payments are handled securely by our payment processors: [Paddle.com](https://www.paddle.com) (for purchases on our website and in the Zush apps, including the Microsoft Store version) and [Apple](https://www.apple.com/legal/privacy/) (for Mac App Store purchases). Please refer to their respective privacy policies for details.

For store purchases, Zush sends store product and transaction identifiers to Zush backend to verify PRO entitlement, restore purchases, prevent abuse, and maintain account status.

**1.6 Service Availability Checks**
Zush is not offered in some countries. To enforce this, Zush backend compares the country of the request's IP address, your device's region setting, and the billing country selected in checkout with the list of unavailable countries. The IP country is estimated on our servers with the [DB-IP](https://db-ip.com/) country database; your IP address is not sent to DB-IP.

Email addresses you enter in website forms, in checkout, or in the app for activation are checked against a list of addresses used in an attempt from an unavailable country, and are added to that list when such an attempt occurs. Records of denied requests contain the operation, time, and country signals, not the email address, and are deleted after 90 days. Addresses on the list are kept to enforce this policy; you can contact us to review or delete them.

**1.7 App Settings and Usage Analytics**
To diagnose problems and improve features, the apps tell Zush backend which AI mode is enabled (Zush Cloud AI, BYOK, Ollama, or LM Studio). They also send anonymous product analytics events to TelemetryDeck, for example which features are used and whether an analysis, rename, or setup step completed or failed. These records are linked to the anonymous device identifier. They do not include file contents, file names, folder paths, custom prompt text, or the names and tags Zush suggests. In local AI modes, this means we can see that a local mode is in use, but not what you process with it.

### 2. How We Use Your Information

We use the collected information to:

- Provide and maintain the Service.
- Process and verify your PRO license.
- Analyze files using AI to generate descriptive file names, tags, and metadata.
- Apply any custom rename or tagging instructions you choose to provide.
- Send you technical notices, updates, and support messages.

### 3. Data Processing and AI

Zush sends file analysis payloads to third-party AI services for analysis:

- **Default flow (Zush Cloud AI):** File analysis and folder sorting requests are routed via Zush servers to Google Gemini, OpenRouter, or Alibaba Cloud Model Studio (Qwen), depending on plan, usage, file type, availability, and fallback routing. OpenRouter forwards a request to the upstream provider that serves the selected model, such as DeepSeek models hosted by OpenRouter's inference partners. Audio transcription requests are sent to Groq.
- **Global Qwen processing:** When Alibaba Cloud Model Studio's Global service deployment scope is used, static request data remains in the selected US (Virginia) region, while encrypted transient inference data may be processed on available nodes in other regions, including within or outside China. Transient inference data is not persisted by the inference node. Users with geographic data-residency requirements should use Offline AI or a BYOK provider arrangement that meets those requirements.
- **Bring Your Own Key (BYOK):** Users on every plan may configure their own API keys for Google Gemini, OpenRouter, OpenAI, or Anthropic Claude. BYOK keys are stored locally in secure platform storage. In BYOK mode, the key is sent to Zush backend and the selected AI provider only to validate the key and process AI requests. OpenRouter may route a request to the upstream provider serving the selected model. Zush backend does not permanently store BYOK API keys.
- **Local AI modes (Ollama and LM Studio):** Users on every plan may process supported files with private local models via Ollama or LM Studio. In these modes, file analysis content is processed on the user's device and is not sent to Zush servers or third-party AI providers for analysis. Zush may still contact backend services for licensing, updates, support, or non-content operational checks.

**What is sent in Cloud and BYOK modes:** Depending on file type, this may include a compressed preview image, design preview, sampled video frames, subtitle context, extracted document text, temporary iWork PDF preview, audio metadata, transcript context, a bounded audio payload when transcription is required, or a compact content summary, along with MIME type, file extension, language preference, regenerate and BYOK settings, an anonymous device identifier, and any custom rename or tagging prompt text you submit. Some requests may also include basic file metadata such as the file name needed to generate better rename suggestions.

**What is NOT sent automatically:** Original full-resolution file contents and local folder paths are not sent as separate fields, except for bounded audio content when transcription is required and iWork files when conversion/export is required to create a temporary analysis preview. However, if personal information appears inside a file preview, design preview, extracted text, transcript, audio payload, temporary iWork preview, or you type personal or identifying information into a custom prompt, that information may be processed as part of the request.

**Data retention:** File previews, design previews, extracted text, temporary iWork PDF previews, transcripts, audio payloads, summaries, templates, Naming Blocks, and custom prompt text are processed for real-time analysis. Zush does not store file content after processing as part of normal operation, and does not intentionally store custom prompt text as an application feature. Submitted data may still be processed or retained by third-party AI providers according to their own terms. Your file content and prompt text are not used by Zush to train our own models.

**AI assistants connected through MCP:** If you connect an AI assistant to Zush, Zush shares with it the information needed to answer your requests, such as file names, folder locations, suggested names and tags, and your plan and usage status. The assistant and its provider process this information under their own privacy terms. This also applies when Zush uses a local AI model: the file analysis stays on your device, but the results shared with the assistant may be sent to its provider. You can disconnect an assistant or turn off Zush MCP at any time.

**Safety checks and legal requests:** We do not review the contents of the files you process. Cloud AI providers may automatically screen requests for content that breaks their usage policies and handle such requests under their own terms. We may disclose information we hold, such as license, device, and usage records, when the law requires it.

### 4. Third-Party Services

We share data with the following service providers:

- **AI Providers:** Google Gemini, [OpenRouter](https://openrouter.ai/privacy) and its upstream model providers, [Alibaba Cloud Model Studio (Qwen)](https://www.alibabacloud.com/help/en/model-studio/privacy-notice), and Groq (audio transcription). With BYOK: Google Gemini, OpenRouter and its upstream model providers, OpenAI, or Anthropic Claude.
- **Local AI Runtime:** Ollama or LM Studio, if you install one and select it in Zush. Both run on your device and are managed by your local installation.
- **Cloud Infrastructure:** Supabase (backend database, licensing, and API relay).
- **Payment Processors:** [Paddle.com](https://www.paddle.com) (purchases on our website and in the Zush apps, including the Microsoft Store version), [Apple](https://www.apple.com/legal/privacy/) (Mac App Store purchases).
- **Error Tracking:** Sentry (anonymous crash and error reports).
- **Usage Analytics:** TelemetryDeck (privacy-focused product analytics) and PostHog (privacy-friendly website analytics).

Each third-party provider processes data according to their own privacy policies. We encourage you to review their policies.

### 4.1 Website Analytics

The website loads PostHog analytics automatically to measure visits, navigation, downloads, and verified purchases. It does not display a tracking consent popup. PostHog uses browser storage and identifiers to associate website activity and traffic sources. Microsoft Advertising tracking is described below.

PostHog retention is controlled in the account settings. See the [PostHog Privacy Policy](https://posthog.com/privacy) for provider details.

### 4.2 Microsoft Advertising

For visitors located in the United States, the website uses Microsoft Universal Event Tracking (UET) to measure visits and clicks on Windows download buttons and attribute them to ads. Microsoft may collect or receive personal data, including IP addresses, browser information, page URLs, advertising click identifiers and cookie identifiers, to provide Microsoft Advertising. See the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement).

UET is not loaded outside the United States or when the visitor's country cannot be determined. We respect Global Privacy Control (GPC) and Do Not Track signals by not loading UET or sending download events when either signal is enabled. This tracking does not confirm a completed download or installation. No consent popup is displayed.

For Microsoft Ads visits from the US, our servers retain the Microsoft click ID for 90 days and remove expired IDs during daily cleanup. We pass a random attribution code to Microsoft Store; it contains neither the click ID nor your identity. The browser keeps the code in sessionStorage for up to 30 minutes, without adding cookies for this feature. Windows Store builds with diagnostics enabled can send the code with the device ID to associate first launches and confirmed Paddle PRO payments, renewals, and refunds with the advertising source. Website attribution respects GPC and Do Not Track.

If you install Zush from an ad inside Microsoft Store, the Store passes the Microsoft click ID of that ad to the app. With diagnostics enabled, the Windows Store build sends it to our servers with the device ID to associate the first launch and confirmed Paddle PRO payments, renewals, and refunds with the ad. This applies in all countries. We remove the click ID no later than the daily cleanup that follows 90 days after the first launch. If you turn diagnostics off, it is not sent.

### 5. Data Security

We implement reasonable security measures to protect your information from unauthorized access, disclosure, or destruction. BYOK API keys are stored locally in secure platform storage (macOS Keychain on Mac) and are not permanently stored in the Zush backend. When BYOK is used, the key is transmitted only as needed to validate the key and complete the selected provider request. However, no method of transmission over the Internet or electronic storage is 100% secure.

### 6. Your Rights

Depending on your location, you may have rights under data protection laws (like GDPR or CCPA), including the right to access, correct, or delete your personal data. To exercise these rights, please contact us.

### 7. Changes to This Policy

We may update this Privacy Policy from time to time. The "Last updated" date will reflect the most recent changes.

### 8. Contact Us

If you have any questions about this Privacy Policy, please contact us at: [support@zushapp.com](mailto:support@zushapp.com)
