import type { Locale, LocalizedRoute } from '@/i18n/config';

export type StaticLocalizedRoute =
  | '/privacy-policy'
  | '/terms-of-service'
  | '/refund-policy';

export interface StaticPageSection {
  eyebrow: string;
  title: string;
  body: string;
  bullets?: string[];
}

export interface StaticPageCopy {
  title: string;
  /** Overrides the default `<title> — Zush`, which is too short in CJK languages. */
  seoTitle?: string;
  description: string;
  updated?: string;
  sections: StaticPageSection[];
}

const STATIC_LOCALIZED_ROUTES = [
  '/privacy-policy',
  '/terms-of-service',
  '/refund-policy',
] as const satisfies readonly StaticLocalizedRoute[];

export function isStaticLocalizedRoute(route: LocalizedRoute): route is StaticLocalizedRoute {
  return (STATIC_LOCALIZED_ROUTES as readonly string[]).includes(route);
}

const staticPages: Partial<Record<Exclude<Locale, 'en'>, Record<StaticLocalizedRoute, StaticPageCopy>>> = {
  de: {
    '/privacy-policy': {
      title: 'Datenschutz',
      description: 'Wie Zush mit Dateien und personenbezogenen Daten umgeht: was dein Gerät verlässt, was nie, welche KI-Anbieter genutzt werden und wie der Offline-Modus läuft.',
      updated: 'Zuletzt aktualisiert: 25. Dezember 2026',
      sections: [
        { eyebrow: 'Daten', title: 'Welche Informationen verarbeitet werden', body: 'Zush verarbeitet ausgewählte oder überwachte Dateien, um KI-gestützte Namen, Tags und Metadaten zu erzeugen. Je nach Dateityp werden Vorschauen, extrahierter Text, kompakte Zusammenfassungen, Audio-Metadaten oder Transkripte verwendet.' },
        { eyebrow: 'KI', title: 'Cloud, BYOK und Offline-Modus', body: 'Im Standardmodus laufen Analysen über Zush-Server zu KI-Anbietern. Mit BYOK verwendest du deinen eigenen Anbieter. Im Offline-KI-Modus werden unterstützte Inhalte lokal über Ollama verarbeitet.' },
        { eyebrow: 'Rechte', title: 'Sicherheit und Kontakt', body: 'Originaldateien verlassen dein Gerät im normalen Cloud-Betrieb nicht als vollständige Dateien. Für Datenschutzanfragen kontaktiere support@zushapp.com.' },
      ],
    },
    '/terms-of-service': {
      title: 'Nutzungsbedingungen',
      description: 'Bedingungen für die Nutzung von Zush auf Mac und Windows: Lizenz und Abo, zulässige Nutzung, Zahlungen, Haftung und Änderungen der Bedingungen.',
      updated: 'Zuletzt aktualisiert: 25. Dezember 2026',
      sections: [
        { eyebrow: 'Service', title: 'Beschreibung', body: 'Zush ist ein Desktop-Werkzeug zum Organisieren, Umbenennen und Verwalten von Dateimetadaten mit KI. Dazu gehören Audio-Unterstützung, Templates, Naming Blocks, Stapel-Umbenennung, Ordnerüberwachung, eigene Prompts, BYOK und Offline-KI.' },
        { eyebrow: 'Lizenz', title: 'Nutzung und Zahlungen', body: 'Du erhältst eine persönliche, nicht übertragbare Lizenz. BYOK und Offline-KI sind in FREE mit einem gemeinsamen Limit von 50 Umbenennungen verfügbar. Zush PRO entfernt dieses Limit als Monatsplan oder Einmalkauf. Zahlungen werden über Paddle oder Store-Plattformen abgewickelt.' },
        { eyebrow: 'Haftung', title: 'KI-Ergebnisse und Verantwortung', body: 'KI kann falsche oder unerwartete Namen erzeugen. Du bist dafür verantwortlich, Änderungen vor dem Anwenden zu prüfen. Der Dienst wird ohne Gewährleistung bereitgestellt.' },
      ],
    },
    '/refund-policy': {
      title: 'Rückerstattungsrichtlinie',
      description: 'So funktionieren Rückerstattungen für Zush PRO bei Käufen über Paddle und den Mac App Store und wie du eine Rückerstattung anfragst.',
      updated: 'Zuletzt aktualisiert: 25. Dezember 2026',
      sections: [
        { eyebrow: 'Einmalkauf', title: '14 Tage Geld zurück', body: 'Zush PRO ist als bezahlter Plan erstattungsfähig. Wenn du nicht zufrieden bist, kannst du innerhalb von 14 Tagen ab Kaufdatum eine Rückerstattung anfragen.' },
        { eyebrow: 'Anfrage', title: 'So beantragst du eine Rückerstattung', body: 'Schreibe an refund@zushapp.com mit Bestellnummer und der E-Mail-Adresse, die du beim Kauf verwendet hast.' },
        { eyebrow: 'Bearbeitung', title: 'Auszahlung', body: 'Nach Genehmigung wird die Rückerstattung auf die ursprüngliche Zahlungsmethode gebucht. Die Dauer hängt vom Kartenanbieter ab.' },
      ],
    },
  },
  fr: {
    '/privacy-policy': {
      title: 'Politique de confidentialité',
      description: 'Comment Zush traite vos fichiers et données personnelles : ce qui quitte votre appareil, ce qui y reste, les fournisseurs IA utilisés et le mode hors ligne.',
      updated: 'Dernière mise à jour: 25 décembre 2026',
      sections: [
        { eyebrow: 'Données', title: 'Informations traitées', body: 'Zush traite les fichiers que vous sélectionnez ou surveillez pour générer des noms, tags et métadonnées avec l’IA. Selon le type, cela peut utiliser des aperçus, du texte extrait, des résumés compacts, des métadonnées audio ou des transcriptions.' },
        { eyebrow: 'IA', title: 'Cloud, BYOK et hors ligne', body: 'Par défaut, l’analyse passe par les serveurs Zush vers des fournisseurs IA. Avec BYOK, vous utilisez votre propre fournisseur. En mode hors ligne, les contenus pris en charge sont traités localement via Ollama.' },
        { eyebrow: 'Droits', title: 'Sécurité et contact', body: 'Les fichiers originaux complets ne quittent pas votre appareil dans le fonctionnement cloud normal. Pour toute demande de confidentialité, contactez support@zushapp.com.' },
      ],
    },
    '/terms-of-service': {
      title: 'Conditions d’utilisation',
      description: 'Conditions d’utilisation de Zush sur Mac et Windows : licence et abonnement, usage autorisé, paiements, responsabilité et modification des conditions.',
      updated: 'Dernière mise à jour: 25 décembre 2026',
      sections: [
        { eyebrow: 'Service', title: 'Description', body: 'Zush est un utilitaire desktop pour organiser, renommer et gérer les métadonnées de fichiers avec l’IA: audio, modèles, blocs de nommage, lots, surveillance, prompts personnalisés, BYOK et IA hors ligne.' },
        { eyebrow: 'Licence', title: 'Utilisation et paiements', body: 'Vous recevez une licence personnelle non transférable. BYOK et l’IA hors ligne sont disponibles avec FREE dans la limite partagée de 50 renommages. Zush PRO supprime cette limite en abonnement mensuel ou achat unique. Les paiements sont traités par Paddle ou les stores.' },
        { eyebrow: 'Responsabilité', title: 'Résultats IA', body: 'L’IA peut produire des noms incorrects ou inattendus. Vous devez vérifier les changements avant de les appliquer. Le service est fourni sans garantie.' },
      ],
    },
    '/refund-policy': {
      title: 'Politique de remboursement',
      description: 'Comment fonctionnent les remboursements de Zush PRO pour les achats via Paddle et le Mac App Store, et comment en faire la demande.',
      updated: 'Dernière mise à jour: 25 décembre 2026',
      sections: [
        { eyebrow: 'Achat unique', title: '14 jours pour changer d’avis', body: 'Zush PRO est remboursable sur les offres payantes. Si cela ne vous convient pas, vous pouvez demander un remboursement sous 14 jours après l’achat.' },
        { eyebrow: 'Demande', title: 'Comment demander un remboursement', body: 'Écrivez à refund@zushapp.com avec votre numéro de commande et l’adresse email utilisée pour l’achat.' },
        { eyebrow: 'Traitement', title: 'Versement', body: 'Après approbation, le remboursement est appliqué au moyen de paiement initial. Le délai dépend de l’émetteur de votre carte.' },
      ],
    },
  },
  'pt-br': {
    '/privacy-policy': {
      title: 'Política de privacidade',
      description: 'Como o Zush trata seus arquivos e dados pessoais: o que sai do dispositivo, o que não sai, quais provedores de IA são usados e como funciona o modo offline.',
      updated: 'Última atualização: 25 de dezembro de 2026',
      sections: [
        { eyebrow: 'Dados', title: 'Informações processadas', body: 'O Zush processa arquivos selecionados ou monitorados para gerar nomes, tags e metadados com IA. Dependendo do tipo, usa prévias, texto extraído, resumos compactos, metadados de áudio ou transcrições.' },
        { eyebrow: 'IA', title: 'Cloud, BYOK e offline', body: 'Por padrão, análises passam pelos servidores do Zush para provedores de IA. Com BYOK, você usa seu próprio provedor. No offline, conteúdos compatíveis são processados localmente via Ollama.' },
        { eyebrow: 'Direitos', title: 'Segurança e contato', body: 'Arquivos originais completos não saem do dispositivo na operação cloud normal. Para privacidade, fale com support@zushapp.com.' },
      ],
    },
    '/terms-of-service': {
      title: 'Termos de serviço',
      description: 'Termos de uso do Zush no Mac e no Windows: licença e assinatura, uso permitido, pagamentos, responsabilidade e alterações destes termos.',
      updated: 'Última atualização: 25 de dezembro de 2026',
      sections: [
        { eyebrow: 'Serviço', title: 'Descrição', body: 'Zush é um utilitário desktop para organizar, renomear e gerenciar metadados de arquivos com IA: áudio, modelos, blocos de nomes, lotes, monitoramento, prompts personalizados, BYOK e IA offline.' },
        { eyebrow: 'Licença', title: 'Uso e pagamentos', body: 'Você recebe uma licença pessoal e intransferível. BYOK e IA offline estão disponíveis no FREE com um limite compartilhado de 50 renomeações. O Zush PRO remove esse limite no plano mensal ou na compra única. Pagamentos são processados por Paddle ou lojas.' },
        { eyebrow: 'Responsabilidade', title: 'Resultados da IA', body: 'A IA pode gerar nomes incorretos ou inesperados. Você deve revisar alterações antes de aplicar. O serviço é fornecido sem garantias.' },
      ],
    },
    '/refund-policy': {
      title: 'Política de reembolso',
      description: 'Como funcionam os reembolsos do Zush PRO em compras pela Paddle e pela Mac App Store, e como solicitar um reembolso.',
      updated: 'Última atualização: 25 de dezembro de 2026',
      sections: [
        { eyebrow: 'Compra única', title: '14 dias de garantia', body: 'Zush PRO é reembolsável nos planos pagos. Se não ficar satisfeito, você pode pedir reembolso em até 14 dias após a compra.' },
        { eyebrow: 'Solicitação', title: 'Como pedir reembolso', body: 'Envie email para refund@zushapp.com com o número do pedido e o email usado na compra.' },
        { eyebrow: 'Processamento', title: 'Pagamento', body: 'Após aprovação, o reembolso é aplicado ao método de pagamento original. O prazo depende do emissor do cartão.' },
      ],
    },
  },
  es: {
    '/privacy-policy': {
      title: 'Política de privacidad',
      description: 'Cómo trata Zush tus archivos y datos personales: qué sale de tu dispositivo, qué no, qué proveedores de IA se usan y cómo funciona el modo sin conexión.',
      updated: 'Última actualización: 25 de diciembre de 2026',
      sections: [
        { eyebrow: 'Datos', title: 'Información procesada', body: 'Zush procesa archivos seleccionados o vigilados para generar nombres, etiquetas y metadatos con IA. Según el tipo, usa vistas previas, texto extraído, resúmenes compactos, metadatos de audio o transcripciones.' },
        { eyebrow: 'IA', title: 'Cloud, BYOK y offline', body: 'Por defecto, los análisis pasan por servidores de Zush hacia proveedores de IA. Con BYOK usas tu propio proveedor. En offline, el contenido compatible se procesa localmente con Ollama.' },
        { eyebrow: 'Derechos', title: 'Seguridad y contacto', body: 'Los archivos originales completos no salen de tu dispositivo en la operación cloud normal. Para privacidad, escribe a support@zushapp.com.' },
      ],
    },
    '/terms-of-service': {
      title: 'Términos de servicio',
      description: 'Términos para usar Zush en Mac y Windows: licencia y suscripción, uso permitido, pagos, responsabilidad y cambios en estos términos.',
      updated: 'Última actualización: 25 de diciembre de 2026',
      sections: [
        { eyebrow: 'Servicio', title: 'Descripción', body: 'Zush es una utilidad de escritorio para organizar, renombrar y gestionar metadatos con IA: audio, plantillas, bloques de nombres, lotes, monitoreo, prompts personalizados, BYOK e IA offline.' },
        { eyebrow: 'Licencia', title: 'Uso y pagos', body: 'Recibes una licencia personal e intransferible. BYOK e IA offline están disponibles en FREE con un límite compartido de 50 renombrados. Zush PRO elimina ese límite con el plan mensual o la compra única. Los pagos se procesan mediante Paddle o tiendas.' },
        { eyebrow: 'Responsabilidad', title: 'Resultados de IA', body: 'La IA puede producir nombres incorrectos o inesperados. Debes revisar los cambios antes de aplicarlos. El servicio se ofrece sin garantías.' },
      ],
    },
    '/refund-policy': {
      title: 'Política de reembolso',
      description: 'Cómo funcionan los reembolsos de Zush PRO en compras a través de Paddle y Mac App Store, y cómo solicitar un reembolso.',
      updated: 'Última actualización: 25 de diciembre de 2026',
      sections: [
        { eyebrow: 'Compra única', title: '14 días de garantía', body: 'Zush PRO es reembolsable en los planes pagos. Si no estás satisfecho, puedes pedir reembolso dentro de los 14 días posteriores a la compra.' },
        { eyebrow: 'Solicitud', title: 'Cómo pedir reembolso', body: 'Escribe a refund@zushapp.com con el número de pedido y el email usado en la compra.' },
        { eyebrow: 'Procesamiento', title: 'Pago', body: 'Tras aprobación, el reembolso se aplica al método de pago original. El plazo depende del emisor de la tarjeta.' },
      ],
    },
  },
  nl: {
    '/privacy-policy': {
      title: 'Privacybeleid',
      description: 'Hoe Zush omgaat met je bestanden en persoonsgegevens: wat je apparaat verlaat, wat niet, welke AI-providers worden gebruikt en hoe de offlinemodus werkt.',
      updated: 'Laatst bijgewerkt: 25 december 2026',
      sections: [
        { eyebrow: 'Data', title: 'Welke informatie wordt verwerkt', body: 'Zush verwerkt geselecteerde of bewaakte bestanden om AI-namen, tags en metadata te maken. Afhankelijk van het type gebruikt Zush previews, geëxtraheerde tekst, compacte samenvattingen, audiometadata of transcripties.' },
        { eyebrow: 'AI', title: 'Cloud, BYOK en offline', body: 'Standaard lopen analyses via Zush-servers naar AI-providers. Met BYOK gebruik je je eigen provider. Offline wordt ondersteunde inhoud lokaal via Ollama verwerkt.' },
        { eyebrow: 'Rechten', title: 'Veiligheid en contact', body: 'Volledige originele bestanden verlaten je apparaat normaal niet in cloudmodus. Voor privacyvragen: support@zushapp.com.' },
      ],
    },
    '/terms-of-service': {
      title: 'Servicevoorwaarden',
      description: 'Voorwaarden voor het gebruik van Zush op Mac en Windows: licentie en abonnement, toegestaan gebruik, betalingen, aansprakelijkheid en wijzigingen.',
      updated: 'Laatst bijgewerkt: 25 december 2026',
      sections: [
        { eyebrow: 'Service', title: 'Beschrijving', body: 'Zush is een desktoptool om bestanden met AI te organiseren, hernoemen en van metadata te voorzien: audio, templates, Naming Blocks, batches, mapbewaking, eigen prompts, BYOK en offline AI.' },
        { eyebrow: 'Licentie', title: 'Gebruik en betalingen', body: 'Je krijgt een persoonlijke, niet-overdraagbare licentie. BYOK en Offline AI zijn beschikbaar in FREE met een gedeelde limiet van 50 hernoemingen. Zush PRO verwijdert die limiet via een maandplan of eenmalige aankoop. Betalingen lopen via Paddle of stores.' },
        { eyebrow: 'Verantwoordelijkheid', title: 'AI-resultaten', body: 'AI kan onjuiste of onverwachte namen maken. Controleer wijzigingen voor toepassing. De service wordt zonder garantie geleverd.' },
      ],
    },
    '/refund-policy': {
      title: 'Terugbetalingsbeleid',
      description: 'Zo werken terugbetalingen voor Zush PRO bij aankopen via Paddle en de Mac App Store, en zo vraag je een terugbetaling aan.',
      updated: 'Laatst bijgewerkt: 25 december 2026',
      sections: [
        { eyebrow: 'Eenmalige aankoop', title: '14 dagen garantie', body: 'Zush PRO is terugbetaalbaar voor betaalde plannen. Ben je niet tevreden, dan kun je binnen 14 dagen na aankoop terugbetaling aanvragen.' },
        { eyebrow: 'Aanvraag', title: 'Terugbetaling aanvragen', body: 'Mail refund@zushapp.com met je bestelnummer en het e-mailadres van de aankoop.' },
        { eyebrow: 'Verwerking', title: 'Uitbetaling', body: 'Na goedkeuring wordt het bedrag teruggestort naar de oorspronkelijke betaalmethode. De duur hangt af van je kaartuitgever.' },
      ],
    },
  },
  it: {
    '/privacy-policy': {
      title: 'Informativa sulla privacy',
      description: 'Come Zush tratta i tuoi file e dati personali: cosa lascia il dispositivo, cosa no, quali provider IA vengono usati e come funziona la modalità offline.',
      updated: 'Ultimo aggiornamento: 25 dicembre 2026',
      sections: [
        { eyebrow: 'Dati', title: 'Informazioni elaborate', body: 'Zush elabora file selezionati o monitorati per generare nomi, tag e metadati con IA. In base al tipo usa anteprime, testo estratto, riassunti compatti, metadati audio o trascrizioni.' },
        { eyebrow: 'IA', title: 'Cloud, BYOK e offline', body: 'Di default le analisi passano dai server Zush a provider IA. Con BYOK usi il tuo provider. Offline elabora contenuti supportati localmente via Ollama.' },
        { eyebrow: 'Diritti', title: 'Sicurezza e contatto', body: 'I file originali completi non lasciano il dispositivo nel normale uso cloud. Per richieste privacy: support@zushapp.com.' },
      ],
    },
    '/terms-of-service': {
      title: 'Termini di servizio',
      description: 'Condizioni per usare Zush su Mac e Windows: licenza e abbonamento, uso consentito, pagamenti, responsabilità e modifiche alle condizioni.',
      updated: 'Ultimo aggiornamento: 25 dicembre 2026',
      sections: [
        { eyebrow: 'Servizio', title: 'Descrizione', body: 'Zush è un utility desktop per organizzare, rinominare e gestire metadati con IA: audio, modelli, blocchi di nomi, batch, monitoraggio cartelle, prompt personalizzati, BYOK e IA offline.' },
        { eyebrow: 'Licenza', title: 'Uso e pagamenti', body: 'Ricevi una licenza personale non trasferibile. BYOK e IA offline sono disponibili in FREE con un limite condiviso di 50 rinomine. Zush PRO rimuove il limite con un piano mensile o un acquisto unico. I pagamenti sono gestiti da Paddle o dagli store.' },
        { eyebrow: 'Responsabilità', title: 'Risultati IA', body: 'L’IA può produrre nomi errati o inattesi. Devi controllare le modifiche prima di applicarle. Il servizio è fornito senza garanzie.' },
      ],
    },
    '/refund-policy': {
      title: 'Politica di rimborso',
      description: 'Come funzionano i rimborsi di Zush PRO per gli acquisti tramite Paddle e Mac App Store, e come richiedere un rimborso.',
      updated: 'Ultimo aggiornamento: 25 dicembre 2026',
      sections: [
        { eyebrow: 'Acquisto unico', title: 'Garanzia di 14 giorni', body: 'Zush PRO è un acquisto unico. Se non sei soddisfatto, puoi chiedere il rimborso entro 14 giorni dall’acquisto.' },
        { eyebrow: 'Richiesta', title: 'Come chiedere rimborso', body: 'Scrivi a refund@zushapp.com con numero ordine e indirizzo email usato per l’acquisto.' },
        { eyebrow: 'Elaborazione', title: 'Pagamento', body: 'Dopo l’approvazione, il rimborso viene applicato al metodo di pagamento originale. I tempi dipendono dall’emittente della carta.' },
      ],
    },
  },
  ja: {
    '/privacy-policy': {
      title: 'プライバシーポリシー',
      seoTitle: 'プライバシーポリシー — Zush AIファイル整理アプリ',
      description: 'Zush がファイルと個人データをどう扱うかを説明します。デバイスの外に送られる情報と送られない情報、利用する AI プロバイダー、ライセンスと支払い、分析、外部サービス、オフライン AI モードについて記載しています。',
      updated: '最終更新: 2026年12月25日',
      sections: [
        { eyebrow: 'データ', title: '処理される情報', body: 'Zush は選択または監視されたファイルを処理し、AI による名前、タグ、メタデータを生成します。種類によりプレビュー、抽出テキスト、要約、音声メタデータ、文字起こしを利用できます。' },
        { eyebrow: 'AI', title: 'クラウド、BYOK、オフライン', body: '標準では Zush サーバー経由で AI プロバイダーに分析を送ります。BYOK では自分のプロバイダーを使い、オフラインでは Ollama でローカル処理します。' },
        { eyebrow: '権利', title: '安全性と連絡先', body: '通常のクラウド処理で元の完全なファイルがそのまま送信されることはありません。問い合わせは support@zushapp.com へ。' },
      ],
    },
    '/terms-of-service': {
      title: '利用規約',
      seoTitle: '利用規約 — Zush AIファイル整理アプリ',
      description: 'Mac と Windows で Zush を利用するための条件です。ライセンスとサブスクリプション、許可される使い方、支払い、AI が生成した名前の確認、責任の範囲、規約の変更について記載しています。',
      updated: '最終更新: 2026年12月25日',
      sections: [
        { eyebrow: 'サービス', title: '説明', body: 'Zush は AI でファイル名とメタデータを整理するデスクトップツールです。音声、テンプレート、命名ブロック、一括リネーム、フォルダ監視、カスタムプロンプト、BYOK、Offline AI を含みます。' },
        { eyebrow: 'ライセンス', title: '利用と支払い', body: '個人用で譲渡不可のライセンスが付与されます。FREE では BYOK と Offline AI を共通 50 回まで利用できます。月額または買い切りの Zush PRO はこの上限を解除します。支払いは Paddle またはストア経由です。' },
        { eyebrow: '責任', title: 'AI の結果', body: 'AI は誤った名前や予期しない名前を生成する場合があります。適用前に確認してください。サービスは保証なしで提供されます。' },
      ],
    },
    '/refund-policy': {
      title: '返金ポリシー',
      seoTitle: '返金ポリシー — Zush AIファイル整理アプリ',
      description: 'Paddle および Mac App Store で購入した Zush PRO の返金について説明します。返金の対象となる条件、申請の方法、問い合わせ先、処理にかかる時間、返金先の支払い方法を確認できます。',
      updated: '最終更新: 2026年12月25日',
      sections: [
        { eyebrow: '買い切り', title: '14日間保証', body: 'Zush PRO の有料プランは返金対象です。満足できない場合、購入日から14日以内に返金を申請できます。' },
        { eyebrow: '申請', title: '返金の依頼方法', body: '注文番号と購入時のメールアドレスを添えて refund@zushapp.com へ連絡してください。' },
        { eyebrow: '処理', title: '返金処理', body: '承認後、元の支払い方法に返金されます。所要時間はカード発行会社により異なります。' },
      ],
    },
  },
  ko: {
    '/privacy-policy': {
      title: '개인정보 처리방침',
      seoTitle: '개인정보 처리방침 — Zush AI 파일 정리 앱',
      description: 'Zush가 파일과 개인정보를 처리하는 방식을 설명합니다. 기기 밖으로 전송되는 정보와 전송되지 않는 정보, 사용하는 AI 제공업체, 결제, 분석, 타사 서비스, 오프라인 AI 모드를 다룹니다.',
      updated: '마지막 업데이트: 2026년 12월 25일',
      sections: [
        { eyebrow: '데이터', title: '처리되는 정보', body: 'Zush는 선택하거나 모니터링하는 파일을 처리해 AI 이름, 태그, 메타데이터를 생성합니다. 파일 유형에 따라 미리보기, 추출 텍스트, 요약, 오디오 메타데이터, 전사를 사용할 수 있습니다.' },
        { eyebrow: 'AI', title: '클라우드, BYOK, 오프라인', body: '기본적으로 분석은 Zush 서버를 거쳐 AI 제공자로 전달됩니다. BYOK는 자신의 제공자를 사용하고, 오프라인은 Ollama로 로컬 처리합니다.' },
        { eyebrow: '권리', title: '보안 및 문의', body: '일반 클라우드 운영에서 원본 전체 파일은 그대로 전송되지 않습니다. 개인정보 문의는 support@zushapp.com 으로 보내세요.' },
      ],
    },
    '/terms-of-service': {
      title: '이용 약관',
      seoTitle: '이용 약관 — Zush AI 파일 정리 앱',
      description: 'Mac과 Windows에서 Zush를 사용하기 위한 조건입니다. 라이선스와 구독, 허용되는 사용, 결제, AI가 만든 이름의 확인, 책임의 범위, 약관 변경에 관한 내용을 담고 있습니다.',
      updated: '마지막 업데이트: 2026년 12월 25일',
      sections: [
        { eyebrow: '서비스', title: '설명', body: 'Zush는 AI로 파일 이름과 메타데이터를 정리하는 데스크톱 도구입니다. 오디오, 템플릿, Naming Blocks, 일괄 이름 변경, 폴더 모니터링, 사용자 프롬프트, BYOK, 오프라인 AI를 포함합니다.' },
        { eyebrow: '라이선스', title: '사용 및 결제', body: '개인적이고 양도할 수 없는 라이선스가 제공됩니다. FREE는 BYOK와 오프라인 AI를 공통 50회까지 제공합니다. 월간 또는 일회성 Zush PRO는 이 제한을 제거합니다. 결제는 Paddle 또는 스토어에서 처리됩니다.' },
        { eyebrow: '책임', title: 'AI 결과', body: 'AI는 잘못되거나 예상치 못한 이름을 만들 수 있습니다. 적용 전 변경을 검토해야 합니다. 서비스는 보증 없이 제공됩니다.' },
      ],
    },
    '/refund-policy': {
      title: '환불 정책',
      seoTitle: '환불 정책 — Zush AI 파일 정리 앱',
      description: 'Paddle 및 Mac App Store에서 구매한 Zush PRO의 환불 방법을 설명합니다. 환불 조건, 신청 방법, 문의처, 처리 기간, 환불되는 결제 수단을 확인할 수 있습니다.',
      updated: '마지막 업데이트: 2026년 12월 25일',
      sections: [
        { eyebrow: '일회성 구매', title: '14일 보장', body: 'Zush PRO 유료 플랜은 환불 대상입니다. 만족하지 않으면 구매일로부터 14일 이내 환불을 요청할 수 있습니다.' },
        { eyebrow: '요청', title: '환불 요청 방법', body: '주문 번호와 구매에 사용한 이메일 주소를 refund@zushapp.com 으로 보내세요.' },
        { eyebrow: '처리', title: '환불 처리', body: '승인 후 원래 결제 수단으로 환불됩니다. 처리 시간은 카드 발급사에 따라 다릅니다.' },
      ],
    },
  },
  'zh-cn': {
    '/privacy-policy': {
      title: '隐私政策',
      seoTitle: '隐私政策 — Zush AI 文件整理工具',
      description: '说明 Zush 如何处理您的文件和个人数据：哪些信息会离开设备，哪些不会，使用哪些 AI 提供商，许可证、支付、分析和第三方服务如何处理，以及怎样改用在本机运行的离线 AI 模式。如有隐私方面的问题，可通过文中的邮箱联系我们。',
      updated: '最后更新：2026 年 12 月 25 日',
      sections: [
        { eyebrow: '数据', title: '处理哪些信息', body: 'Zush 会处理你选择或监控的文件，用 AI 生成名称、标签和元数据。根据文件类型，音频还可使用元数据或转录上下文。' },
        { eyebrow: 'AI', title: '云端、BYOK 与离线', body: '默认情况下，分析会通过 Zush 服务器发送给 AI provider。BYOK 使用你自己的 provider。离线模式会通过 Ollama 在本地处理支持的内容。' },
        { eyebrow: '权利', title: '安全与联系', body: '正常云端运行中，完整原始文件不会作为完整文件离开你的设备。如有隐私问题，请联系 support@zushapp.com。' },
      ],
    },
    '/terms-of-service': {
      title: '服务条款',
      seoTitle: '服务条款 — Zush AI 文件整理工具',
      description: '在 Mac 和 Windows 上使用 Zush 的条款，内容包括许可证与订阅规则、允许的使用方式、付款、AI 生成名称的核对责任、免责与责任范围，以及条款如何变更。使用 Zush 之前，请先阅读这些条款。',
      updated: '最后更新：2026 年 12 月 25 日',
      sections: [
        { eyebrow: '服务', title: '说明', body: 'Zush 是用 AI 整理、重命名并管理文件元数据的桌面工具，支持音频、模板、命名块、批量重命名、文件夹监控、自定义提示词、BYOK 和离线 AI。' },
        { eyebrow: '许可', title: '使用与付款', body: '你获得个人、不可转让的使用许可。FREE 可在 BYOK 和离线 AI 之间共享 50 次重命名；月付或一次性购买的 Zush PRO 会移除此限制。付款由 Paddle 或应用商店处理。' },
        { eyebrow: '责任', title: 'AI 结果', body: 'AI 可能生成错误或意外的名称。应用前你需要检查变更。服务按现状提供，不作担保。' },
      ],
    },
    '/refund-policy': {
      title: '退款政策',
      seoTitle: '退款政策 — Zush AI 文件整理工具',
      description: '通过 Paddle 和 Mac App Store 购买的 Zush PRO 的退款说明，内容包括哪些情况可以退款、申请退款的方法和联系邮箱、处理所需的时间，以及款项如何退回到您购买时使用的付款方式。',
      updated: '最后更新：2026 年 12 月 25 日',
      sections: [
        { eyebrow: '一次性购买', title: '14 天保证', body: 'Zush PRO 付费方案可退款。如果不满意，你可以在购买日起 14 天内申请退款。' },
        { eyebrow: '申请', title: '如何申请退款', body: '请将订单号和购买时使用的邮箱发送到 refund@zushapp.com。' },
        { eyebrow: '处理', title: '退款到账', body: '批准后，退款会退回原支付方式。到账时间取决于发卡机构。' },
      ],
    },
  },
};

export function getStaticPageCopy(locale: Exclude<Locale, 'en'>, route: StaticLocalizedRoute): StaticPageCopy {
  return staticPages[locale]?.[route] ?? staticPages.de![route];
}
