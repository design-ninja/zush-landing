import type { Locale } from './config';

export const WINDOWS_MODES = {
  "en": {
    "title": "Compare AI modes on Windows",
    "free": "Start with 50 free renames shared across all AI modes.",
    "pro": "Unlimited AI renaming and folder sorting in every mode",
    "cloud": "Zush Cloud AI is included with monthly and lifetime PRO. No API key, model download or separate token bill.",
    "key": "Use your own key. Your provider may charge for usage.",
    "local": "Run a compatible model offline on your PC or set a custom server URL.",
    "chat": "Preview names, sort files, find duplicates, apply changes and undo them from chat.",
    "mcp": "Rename and sort files from chat"
  },
  "fr": {
    "title": "Comparer les modes d’IA sous Windows",
    "free": "Les 50 premiers renommages sont gratuits, tous modes confondus.",
    "pro": "Renommage et classement illimités dans tous les modes d’IA",
    "cloud": "Zush Cloud AI est inclus dans PRO au mois ou à vie, sans clé API, modèle à télécharger ni frais de jetons supplémentaires.",
    "key": "Utilisez votre clé API. Votre fournisseur peut facturer l’utilisation.",
    "local": "Exécutez un modèle compatible hors ligne sur votre PC ou indiquez l’URL de votre serveur.",
    "chat": "Prévisualisez les noms, classez les fichiers, repérez les doublons, appliquez ou annulez les modifications dans le chat.",
    "mcp": "Renommez et classez vos fichiers dans le chat"
  },
  "de": {
    "title": "KI-Modi für Windows im Vergleich",
    "free": "Für alle KI-Modi zusammen sind die ersten 50 Umbenennungen kostenlos.",
    "pro": "Unbegrenzt Dateien umbenennen und in Ordner sortieren, in jedem KI-Modus",
    "cloud": "Zush Cloud AI ist im PRO-Monatsabo und in der Dauerlizenz enthalten. Kein API-Schlüssel, kein Modelldownload und keine zusätzlichen Tokenkosten.",
    "key": "Nutze deinen eigenen API-Schlüssel. Dein Anbieter kann die Nutzung berechnen.",
    "local": "Nutze ein kompatibles Modell offline auf deinem PC oder gib deine Server-URL ein.",
    "chat": "Prüfe Namen, sortiere Dateien, finde Duplikate und übernimm Änderungen direkt im Chat. Dort kannst du sie auch rückgängig machen.",
    "mcp": "Dateien im Chat umbenennen und sortieren"
  },
  "es": {
    "title": "Compara los modos de IA en Windows",
    "free": "Los primeros 50 cambios de nombre son gratis entre todos los modos de IA.",
    "pro": "Cambia nombres y organiza archivos en carpetas sin límites en todos los modos de IA",
    "cloud": "Zush Cloud AI viene incluido en PRO mensual y de por vida. No necesitas clave API ni descargar modelos y no pagas aparte por los tokens.",
    "key": "Usa tu propia clave API. Tu proveedor puede cobrar por el uso.",
    "local": "Usa un modelo compatible sin conexión en tu PC o indica la URL de tu servidor.",
    "chat": "Revisa nombres, organiza archivos, busca duplicados, aplica cambios y deshazlos desde el chat.",
    "mcp": "Renombra y organiza archivos desde el chat"
  },
  "pt-br": {
    "title": "Compare os modos de IA no Windows",
    "free": "As primeiras 50 renomeações são grátis, somando todos os modos de IA.",
    "pro": "Renomeie e organize arquivos em pastas sem limites em todos os modos de IA",
    "cloud": "O Zush Cloud AI está incluído no PRO mensal e vitalício. Não é preciso ter chave de API, baixar modelos ou pagar à parte por tokens.",
    "key": "Use sua chave de API. O provedor pode cobrar pelo uso.",
    "local": "Execute um modelo compatível offline no PC ou informe a URL do seu servidor.",
    "chat": "Confira nomes, organize arquivos, encontre duplicatas, aplique e desfaça alterações pelo chat.",
    "mcp": "Renomeie e organize arquivos pelo chat"
  },
  "it": {
    "title": "Confronta le modalità IA su Windows",
    "free": "Le prime 50 rinomine sono gratuite e condivise tra tutte le modalità IA.",
    "pro": "Rinomina e ordina i file in cartelle senza limiti in tutte le modalità IA",
    "cloud": "Zush Cloud AI è incluso in PRO mensile e a vita. Non servono chiavi API né modelli da scaricare e non paghi i token a parte.",
    "key": "Usa la tua chiave API. Il fornitore può addebitarti i costi di utilizzo.",
    "local": "Usa un modello compatibile offline sul PC o indica l’URL del tuo server.",
    "chat": "Verifica i nomi, ordina i file, trova i duplicati, applica e annulla le modifiche dalla chat.",
    "mcp": "Rinomina e ordina i file dalla chat"
  },
  "nl": {
    "title": "Vergelijk AI-modi voor Windows",
    "free": "Je kunt de eerste 50 bestanden gratis hernoemen, alle AI-modi samen.",
    "pro": "Onbeperkt bestanden hernoemen en in mappen sorteren in elke AI-modus",
    "cloud": "Zush Cloud AI is inbegrepen bij zowel het maandabonnement als de levenslange PRO-licentie. Geen API-sleutel, modeldownload of aparte tokenkosten.",
    "key": "Gebruik je eigen API-sleutel. Je provider kan kosten in rekening brengen.",
    "local": "Gebruik een geschikt model offline op je pc of voer je eigen server-URL in.",
    "chat": "Bekijk namen vooraf, sorteer bestanden, vind duplicaten en pas wijzigingen toe of draai ze terug vanuit de chat.",
    "mcp": "Hernoem en sorteer bestanden via de chat"
  },
  "tr": {
    "title": "Windows için yapay zekâ modlarını karşılaştırın",
    "free": "Tüm yapay zekâ modlarında toplam 50 dosyayı ücretsiz yeniden adlandırın.",
    "pro": "Her modda sınırsız dosya yeniden adlandırma ve klasörlere ayırma",
    "cloud": "Zush Cloud AI, aylık ve ömür boyu PRO lisanslarına dahildir. API anahtarına veya model indirmeye gerek yoktur. Token için ayrıca ödeme yapmazsınız.",
    "key": "Kendi API anahtarınızı kullanın. Sağlayıcınız kullanıma göre ücret alabilir.",
    "local": "Uyumlu bir modeli bilgisayarınızda çevrimdışı çalıştırın veya sunucu URL’nizi girin.",
    "chat": "Sohbette adları önizleyin, dosyaları düzenleyin, kopyaları bulun, değişiklikleri uygulayın ve geri alın.",
    "mcp": "Sohbetten dosyaları yeniden adlandırın ve düzenleyin"
  },
  "ja": {
    "title": "Windows の AI モードを比較",
    "free": "全 AI モード合計で最初の 50 件まで無料で名前を変更できます。",
    "pro": "すべての AI モードでファイル名の変更とフォルダーへの振り分けが無制限",
    "cloud": "PRO の月額版と買い切り版には Zush Cloud AI が含まれます。API キーやモデルのダウンロードは不要で、トークン料金も別途かかりません。",
    "key": "ご自身の API キーを使います。提供元から利用料が請求される場合があります。",
    "local": "対応モデルを PC 上でオフライン実行するか、独自のサーバー URL を指定します。",
    "chat": "チャットで名前のプレビュー、ファイルの整理、重複の検出、変更の適用や取り消しができます。",
    "mcp": "チャットでファイル名を変更して整理"
  },
  "ko": {
    "title": "Windows AI 모드 비교",
    "free": "모든 AI 모드를 합해 처음 50건의 이름 변경은 무료입니다.",
    "pro": "모든 AI 모드에서 파일 이름 변경 및 폴더 분류 무제한",
    "cloud": "월간 및 평생 PRO에 Zush Cloud AI가 포함됩니다. API 키나 모델 다운로드가 필요 없고 별도의 토큰 요금도 없습니다.",
    "key": "본인의 API 키를 사용합니다. 제공업체가 사용료를 청구할 수 있습니다.",
    "local": "PC에서 호환 모델을 오프라인으로 실행하거나 직접 서버 URL을 지정하세요.",
    "chat": "채팅에서 이름을 미리 보고 파일을 정리하고 중복 파일을 찾고 변경 사항을 적용하거나 취소하세요.",
    "mcp": "채팅에서 파일 이름 변경 및 정리"
  },
  "zh-cn": {
    "title": "比较 Windows 版 AI 模式",
    "free": "所有 AI 模式共享首次 50 次免费重命名额度。",
    "pro": "所有 AI 模式均可无限次重命名文件和按文件夹分类",
    "cloud": "PRO 月付版和终身版均包含 Zush Cloud AI，无需 API 密钥或下载模型，也无需另付 Token 费用。",
    "key": "使用自己的 API 密钥，服务商可能会按用量收费。",
    "local": "在电脑上离线运行兼容模型，或自定义服务器 URL。",
    "chat": "在聊天中预览文件名、整理文件、查找重复项、应用或撤销更改。",
    "mcp": "在聊天中重命名和整理文件"
  }
} satisfies Record<Locale, {
  title: string;
  free: string;
  pro: string;
  cloud: string;
  key: string;
  local: string;
  chat: string;
  mcp: string;
}>;
