import type { Locale } from './config';

interface McpCopy {
  title: string;
  summary: string;
  docsLink: string;
  description: string;
  alt: string;
  faq: { question: string; answer: string };
}

export const MCP_FEATURES: Record<Locale, McpCopy> = {
  en: {
    title: 'AI Assistants (MCP)',
    summary: 'Connect Claude Desktop, Codex or another supported assistant to Zush. Try asking “Group my invoices by month and name each one by date and supplier. Show me the changes first.” Review the proposed names and folders in chat, then ask Zush to apply them.',
    docsLink: 'Connect your assistant',
    description: 'Ask your AI assistant to preview new filenames and folders in chat',
    alt: 'AI assistants and connection controls in the Zush MCP tab',
    faq: {
      question: 'Can I rename files from Claude or Codex?',
      answer: 'Yes. On Mac or Windows, open MCP in Zush, click Connect next to your assistant and restart it. Keep Zush open. If you want to review changes first, ask for a preview and tell the assistant to wait for your approval. Zush applies changes when the assistant requests them, without a second confirmation.',
    },
  },
  de: {
    title: 'KI-Assistenten (MCP)',
    summary: 'Verbinde Claude Desktop, Codex oder einen anderen unterstützten Assistenten mit Zush. Frag zum Beispiel „Sortiere meine Rechnungen nach Monat und benenne sie nach Datum und Lieferant. Zeig mir zuerst die Änderungen.“ Prüfe die Vorschläge im Chat und lass sie dann anwenden.',
    docsLink: 'Assistenten verbinden',
    description: 'Lass dir neue Dateinamen und Ordner im Chat vorschlagen',
    alt: 'KI-Assistenten und Verbindungsoptionen im MCP-Tab von Zush',
    faq: {
      question: 'Kann ich Dateien über Claude oder Codex umbenennen?',
      answer: 'Ja. Öffne auf dem Mac oder unter Windows in Zush den Tab MCP, klicke neben deinem Assistenten auf „Connect“ und starte ihn neu. Lass Zush geöffnet. Bitte den Assistenten um eine Vorschau und darum, auf deine Freigabe zu warten. Sobald er die Änderungen anfordert, führt Zush sie ohne weitere Rückfrage aus.',
    },
  },
  fr: {
    title: 'Assistants IA (MCP)',
    summary: 'Connectez Claude Desktop, Codex ou un autre assistant compatible à Zush. Essayez « Classe mes factures par mois et nomme chaque fichier d’après la date et le fournisseur. Montre-moi d’abord le résultat. » Vérifiez les propositions dans le chat avant de demander leur application.',
    docsLink: 'Connecter votre assistant',
    description: 'Demandez un aperçu des nouveaux noms de fichiers et dossiers dans le chat',
    alt: 'Assistants IA et options de connexion dans l’onglet MCP de Zush',
    faq: {
      question: 'Puis-je renommer des fichiers depuis Claude ou Codex ?',
      answer: 'Oui. Sur Mac ou Windows, ouvrez MCP dans Zush, cliquez sur « Connect » à côté de votre assistant et redémarrez ce dernier. Gardez Zush ouvert. Demandez à l’assistant un aperçu et précisez qu’il doit attendre votre accord. Zush applique les changements à sa demande sans autre confirmation.',
    },
  },
  es: {
    title: 'Asistentes de IA (MCP)',
    summary: 'Conecta Claude Desktop, Codex u otro asistente compatible a Zush. Prueba con «Agrupa mis facturas por mes y nombra cada archivo con la fecha y el proveedor. Enséñame primero los cambios». Revisa las propuestas en el chat y pide que se apliquen.',
    docsLink: 'Conecta tu asistente',
    description: 'Pide una vista previa de los nuevos nombres y carpetas en el chat',
    alt: 'Asistentes de IA y opciones de conexión en la pestaña MCP de Zush',
    faq: {
      question: '¿Puedo renombrar archivos desde Claude o Codex?',
      answer: 'Sí. En Mac o Windows, abre MCP en Zush, pulsa «Connect» junto a tu asistente y reinícialo. Mantén Zush abierto. Si quieres revisar los cambios, pide una vista previa y dile al asistente que espere tu aprobación. Zush aplica los cambios cuando el asistente lo solicita, sin volver a pedir confirmación.',
    },
  },
  'pt-br': {
    title: 'Assistentes de IA (MCP)',
    summary: 'Conecte o Claude Desktop, o Codex ou outro assistente compatível ao Zush. Experimente “Agrupe minhas faturas por mês e use a data e o fornecedor no nome de cada arquivo. Mostre as alterações primeiro.” Confira as sugestões no chat e peça para aplicá-las.',
    docsLink: 'Conecte seu assistente',
    description: 'Peça uma prévia dos novos nomes de arquivos e pastas no chat',
    alt: 'Assistentes de IA e opções de conexão na aba MCP do Zush',
    faq: {
      question: 'Posso renomear arquivos pelo Claude ou Codex?',
      answer: 'Sim. No Mac ou Windows, abra a aba MCP no Zush, clique em “Connect” ao lado do assistente e reinicie o assistente. Mantenha o Zush aberto. Peça uma prévia e diga ao assistente que aguarde sua aprovação. O Zush aplica as mudanças assim que o assistente solicita, sem pedir outra confirmação.',
    },
  },
  it: {
    title: 'Assistenti IA (MCP)',
    summary: 'Collega Claude Desktop, Codex o un altro assistente compatibile a Zush. Prova a chiedere «Raggruppa le fatture per mese e usa data e fornitore come nome di ogni file. Mostrami prima le modifiche». Controlla le proposte in chat e chiedi di applicarle.',
    docsLink: 'Collega il tuo assistente',
    description: 'Chiedi un’anteprima dei nuovi nomi e delle cartelle in chat',
    alt: 'Assistenti IA e opzioni di connessione nella scheda MCP di Zush',
    faq: {
      question: 'Posso rinominare i file da Claude o Codex?',
      answer: 'Sì. Su Mac o Windows, apri MCP in Zush, fai clic su “Connect” accanto all’assistente e riavvia l’assistente. Lascia Zush aperto. Chiedi un’anteprima e specifica di attendere la tua approvazione. Zush applica le modifiche su richiesta dell’assistente senza chiedere altre conferme.',
    },
  },
  nl: {
    title: 'AI-assistenten (MCP)',
    summary: 'Koppel Claude Desktop, Codex of een andere ondersteunde assistent aan Zush. Vraag bijvoorbeeld “Groepeer mijn facturen per maand en gebruik de datum en leverancier als bestandsnaam. Laat eerst de wijzigingen zien.” Bekijk de voorstellen in de chat en vraag de assistent ze toe te passen.',
    docsLink: 'Je assistent koppelen',
    description: 'Vraag in de chat om een voorbeeld van de nieuwe bestandsnamen en mappen',
    alt: 'AI-assistenten en verbindingsopties op het tabblad MCP in Zush',
    faq: {
      question: 'Kan ik bestanden hernoemen vanuit Claude of Codex?',
      answer: 'Ja. Open MCP in Zush op Mac of Windows, klik op “Connect” naast je assistent en start de assistent opnieuw. Laat Zush open. Vraag om een voorbeeld en zeg dat de assistent op je akkoord moet wachten. Zodra de assistent de opdracht geeft, voert Zush de wijzigingen zonder extra bevestiging uit.',
    },
  },
  tr: {
    title: 'Yapay zekâ asistanları (MCP)',
    summary: 'Claude Desktop, Codex veya desteklenen başka bir asistanı Zush’a bağlayın. “Faturalarımı aya göre grupla, her dosyaya tarih ve tedarikçi adını ver. Önce değişiklikleri göster.” diye yazın. Önerileri sohbette inceleyip uygulanmasını isteyin.',
    docsLink: 'Asistanınızı bağlayın',
    description: 'Yeni dosya adlarını ve klasörleri sohbette önizleyin',
    alt: 'Zush’un MCP sekmesinde yapay zekâ asistanları ve bağlantı seçenekleri',
    faq: {
      question: 'Claude veya Codex üzerinden dosyaları yeniden adlandırabilir miyim?',
      answer: 'Evet. Mac veya Windows’ta Zush’un MCP sekmesini açın, asistanınızın yanındaki “Connect” düğmesine tıklayın ve asistanı yeniden başlatın. Zush açık kalsın. Önizleme isteyin ve asistana onayınızı beklemesini söyleyin. Zush, asistan komut verdiğinde tekrar onay istemeden değişiklikleri uygular.',
    },
  },
  ja: {
    title: 'AIアシスタント（MCP）',
    summary: 'Claude DesktopやCodexなどの対応アシスタントをZushに接続します。「請求書を月別に分け、日付と取引先名をファイル名にして。まず変更案を見せて」と頼んでみましょう。チャットで内容を確認してから適用を依頼できます。',
    docsLink: 'アシスタントの接続方法',
    description: '新しいファイル名とフォルダの振り分けをチャットでプレビュー',
    alt: 'ZushのMCPタブにあるAIアシスタント一覧と接続設定',
    faq: {
      question: 'ClaudeやCodexからファイル名を変更できますか？',
      answer: 'はい。MacまたはWindowsでZushのMCPタブを開き、アシスタントの横にある「Connect」をクリックしてアシスタントを再起動します。Zushは開いたままにしてください。事前に確認する場合は、プレビューを表示して承認を待つように伝えます。アシスタントが適用を指示すると、Zushは再確認せずに変更を実行します。',
    },
  },
  ko: {
    title: 'AI 어시스턴트(MCP)',
    summary: 'Claude Desktop, Codex 등 지원되는 어시스턴트를 Zush에 연결하세요. “청구서를 월별로 정리하고 날짜와 공급업체 이름으로 파일명을 만들어 줘. 변경할 내용을 먼저 보여 줘.”라고 요청해 보세요. 채팅에서 제안을 확인한 뒤 적용을 요청할 수 있습니다.',
    docsLink: '어시스턴트 연결 방법',
    description: '채팅에서 새 파일 이름과 폴더 구성을 미리 확인하세요',
    alt: 'Zush의 MCP 탭에 표시된 AI 어시스턴트 목록과 연결 설정',
    faq: {
      question: 'Claude나 Codex에서 파일 이름을 바꿀 수 있나요?',
      answer: '네. Mac이나 Windows에서 Zush의 MCP 탭을 열고 어시스턴트 옆의 “Connect”를 클릭한 뒤 어시스턴트를 다시 시작하세요. Zush는 열어 두세요. 먼저 확인하려면 미리보기를 보여 주고 승인을 기다리라고 요청하세요. 어시스턴트가 적용을 요청하면 Zush는 추가 확인 없이 변경합니다.',
    },
  },
  'zh-cn': {
    title: 'AI 助手（MCP）',
    summary: '将 Claude Desktop、Codex 或其他受支持的助手连接到 Zush。试着说：“按月整理发票，用日期和供应商名称给每个文件命名。先让我看看修改方案。”在聊天中核对后，再让助手应用更改。',
    docsLink: '连接你的助手',
    description: '让 AI 助手在聊天中预览新文件名和文件夹结构',
    alt: 'Zush 的 MCP 标签页中的 AI 助手列表和连接选项',
    faq: {
      question: '可以通过 Claude 或 Codex 重命名文件吗？',
      answer: '可以。在 Mac 或 Windows 上打开 Zush 的 MCP 标签页，点击助手旁的“Connect”，然后重启助手。请保持 Zush 运行。如果想先检查更改，请让助手显示预览并等待你的批准。助手发出应用指令后，Zush 会直接执行，无需再次确认。',
    },
  },
};
