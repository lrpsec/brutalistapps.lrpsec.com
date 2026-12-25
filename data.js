/* Brutalist Suite site data: 11 released apps (Books, Calculator, Calendar, Camera, Clock,
   Files, Gallery, Music, Notes, Paint, Recorder) plus Cinema and Maps coming soon. */
(function () {
  var L = ["de", "en", "es", "fr", "it", "pt-BR", "pt-PT"];
  var APPS = [
    { id: "books", win: true, and: true },
    { id: "calculator", win: true, and: true },
    { id: "calendar", win: true, and: true },
    { id: "camera", win: true, and: true },
    { id: "clock", win: true, and: true },
    { id: "files", win: true, and: true },
    { id: "gallery", win: true, and: true },
    { id: "music", win: true, and: true },
    { id: "notes", win: true, and: true },
    { id: "paint", win: true, and: true },
    { id: "recorder", win: true, and: true }
  ];
  var SOON = [{ id: "cinema" }, { id: "maps" }];

  var ICONS = {
    books: '<rect x="9.5" y="12" width="29" height="24"/><line x1="24" y1="12" x2="24" y2="36"/><line x1="13.5" y1="18.5" x2="20" y2="18.5"/><line x1="13.5" y1="24" x2="20" y2="24"/><line x1="13.5" y1="29.5" x2="20" y2="29.5"/><line x1="28" y1="18.5" x2="34.5" y2="18.5"/><line x1="28" y1="24" x2="34.5" y2="24"/><line x1="28" y1="29.5" x2="34.5" y2="29.5"/>',
    calculator: '<rect x="11" y="9" width="26" height="30"/><rect x="14.5" y="12.25" width="19" height="5"/><rect x="15.25" y="20.5" width="3.8" height="3.8" fill="currentColor" stroke="none"/><rect x="22.1" y="20.5" width="3.8" height="3.8" fill="currentColor" stroke="none"/><rect x="28.95" y="20.5" width="3.8" height="3.8" fill="currentColor" stroke="none"/><rect x="15.25" y="26.1" width="3.8" height="3.8" fill="currentColor" stroke="none"/><rect x="22.1" y="26.1" width="3.8" height="3.8" fill="currentColor" stroke="none"/><rect x="28.95" y="26.1" width="3.8" height="3.8" fill="currentColor" stroke="none"/><rect x="15.25" y="31.7" width="3.8" height="3.8" fill="currentColor" stroke="none"/><rect x="22.1" y="31.7" width="3.8" height="3.8" fill="currentColor" stroke="none"/><rect x="28.95" y="31.7" width="3.8" height="3.8" fill="currentColor" stroke="none"/>',
    calendar: '<rect x="11" y="13.5" width="26" height="25"/><line x1="17.5" y1="9.5" x2="17.5" y2="14"/><line x1="30.5" y1="9.5" x2="30.5" y2="14"/><line x1="15" y1="18.5" x2="33" y2="18.5"/><rect x="16.5" y="23.5" width="5.5" height="5.5" fill="currentColor" stroke="none"/>',
    camera: '<rect x="22.25" y="12.25" width="10" height="4"/><rect x="9.5" y="16.25" width="29" height="19.5"/><circle cx="24" cy="26" r="4.75"/><circle cx="24" cy="26" r="1.8" fill="currentColor" stroke="none"/>',
    cinema: '<rect x="9.5" y="9.5" width="29" height="29"/><path d="M20 16.5 32 24 20 31.5Z"/>',
    clock: '<circle cx="24" cy="24" r="14"/><line x1="22.61" y1="23.2" x2="19.64" y2="21.48"/><line x1="25.39" y1="23.2" x2="30.71" y2="20.13"/><rect x="22.4" y="22.4" width="3.2" height="3.2" fill="currentColor" stroke="none"/>',
    files: '<path d="M10 11.5h14l3.5 5.5H38V37.5H10Z"/><line x1="10" y1="17" x2="27.5" y2="17" stroke-linecap="butt"/>',
    gallery: '<rect x="10" y="11.5" width="28" height="25.5"/><circle cx="33.2" cy="17.2" r="2.3" fill="currentColor" stroke="none"/><path d="M11.25 35.75 18.08 27.75 23.59 32.25 29.30 24.75 36.75 35.75"/>',
    maps: '<path d="M24 9.5C29.873 9.5 34.278 13.905 34.278 19.411 34.278 27.304 24 38.5 24 38.5S13.722 27.304 13.722 19.411C13.722 13.905 18.127 9.5 24 9.5Z"/><circle cx="24" cy="19.411" r="3.304"/>',
    music: '<circle cx="15.5" cy="31.75" r="5.5"/><circle cx="32.5" cy="31.75" r="5.5"/><line x1="21" y1="31.75" x2="21" y2="10.75"/><line x1="38" y1="31.75" x2="38" y2="10.75"/><line x1="21" y1="10.75" x2="38" y2="10.75"/>',
    notes: '<path d="M10.5 10h19.5l7 7v21.5H10.5Z"/><path d="M30 10v7h5.75" stroke-linecap="butt"/><line x1="15.5" y1="22.5" x2="32.5" y2="22.5"/><line x1="15.5" y1="27.5" x2="32.5" y2="27.5"/><line x1="15.5" y1="32.5" x2="26.5" y2="32.5"/>',
    paint: '<path d="M10.29 37.71 L17.74 35.97 L31.07 22.65 L34.01 19.70 L37.64 16.07 L31.93 10.36 L28.30 13.99 L25.35 16.93 L12.03 30.26 Z"/><line x1="27.21" y1="17.32" x2="30.68" y2="20.79"/><line x1="28.69" y1="15.85" x2="32.15" y2="19.31"/><line x1="17.43" y1="30.57" x2="27.17" y2="20.83"/><line x1="13.15" y1="31.38" x2="16.62" y2="34.85"/><path d="M10.42 37.58 L13.15 36.84 L11.16 34.85 Z" fill="currentColor" stroke="none"/>',
    recorder: '<rect x="19" y="9.75" width="10" height="16"/><path d="M14 18.75v11h20V18.75"/><line x1="24" y1="29.75" x2="24" y2="38.25"/><line x1="15" y1="38.25" x2="33" y2="38.25"/>'
  };
  var LOGO = '<path fill="currentColor" fill-rule="evenodd" d="M26 26h92v92H26zm112 0h92v92h-92zM155 43h58v58h-58zM26 138h92v92H26zm17 17h58v58h-58zM138 138h92v92h-92z"/>';

  /* UI strings. Order inside every row: de, en, es, fr, it, pt-BR, pt-PT. */
  var UI = {
    skip: ["Zum Inhalt springen", "Skip to content", "Saltar al contenido", "Aller au contenu", "Vai al contenuto", "Pular para o conteúdo", "Saltar para o conteúdo"],
    theme: ["Thema", "Theme", "Tema", "Thème", "Tema", "Tema", "Tema"],
    themeLight: ["Helles Design", "Light theme", "Tema claro", "Thème clair", "Tema chiaro", "Tema claro", "Tema claro"],
    themeDark: ["Dunkles Design", "Dark theme", "Tema oscuro", "Thème sombre", "Tema scuro", "Tema escuro", "Tema escuro"],
    light: ["Hell", "Light", "Claro", "Clair", "Chiaro", "Claro", "Claro"],
    dark: ["Dunkel", "Dark", "Oscuro", "Sombre", "Scuro", "Escuro", "Escuro"],
    language: ["Sprache", "Language", "Idioma", "Langue", "Lingua", "Idioma", "Idioma"],
    apps: ["Apps", "Apps", "Aplicaciones", "Applications", "App", "Aplicativos", "Aplicações"],
    faq: ["FAQ", "FAQ", "Preguntas", "FAQ", "Domande", "Perguntas", "FAQ"],
    github: ["GitHub", "GitHub", "GitHub", "GitHub", "GitHub", "GitHub", "GitHub"],
    downloads: ["Downloads", "Downloads", "Descargas", "Téléchargements", "Download", "Downloads", "Transferências"],
    by: ["von", "by", "por", "par", "di", "por", "por"],
    privacy: ["Datenschutzerklärung", "Privacy Policy", "Política de privacidad", "Politique de confidentialité", "Informativa sulla privacy", "Política de privacidade", "Política de privacidade"],
    backToSuite: ["Zurück zu Brutalist Suite", "Back to Brutalist Suite", "Volver a Brutalist Suite", "Retour à Brutalist Suite", "Torna a Brutalist Suite", "Voltar ao Brutalist Suite", "Voltar ao Brutalist Suite"],
    comingSoon: ["Demnächst", "Coming soon", "Próximamente", "Bientôt", "Prossimamente", "Em breve", "Brevemente"],
    previous: ["Zurück", "Previous", "Anterior", "Précédent", "Precedente", "Anterior", "Anterior"],
    next: ["Weiter", "Next", "Siguiente", "Suivant", "Successiva", "Próxima", "Seguinte"],
    windows: ["Windows", "Windows", "Windows", "Windows", "Windows", "Windows", "Windows"],
    android: ["Android", "Android", "Android", "Android", "Android", "Android", "Android"],
    windowsDownload: ["Windows-Download", "Windows download", "Descarga para Windows", "Télécharger pour Windows", "Download per Windows", "Download para Windows", "Transferir para Windows"],
    androidApk: ["Android-APK", "Android APK", "APK de Android", "APK Android", "APK Android", "APK para Android", "APK para Android"],
    source: ["Quellcode", "Source", "Código fuente", "Code source", "Codice sorgente", "Código-fonte", "Código-fonte"],
    allReleases: ["Alle Releases auf GitHub", "All releases on GitHub", "Todas las versiones en GitHub", "Toutes les versions sur GitHub", "Tutte le release su GitHub", "Todas as versões no GitHub", "Todas as versões no GitHub"],
    releasedApps: ["Veröffentlichte Apps", "Released apps", "Aplicaciones publicadas", "Applications publiées", "App pubblicate", "Aplicativos lançados", "Aplicações lançadas"],
    winPlusAndroid: ["Windows · Linux · Android", "Windows · Linux · Android", "Windows · Linux · Android", "Windows · Linux · Android", "Windows · Linux · Android", "Windows · Linux · Android", "Windows · Linux · Android"],
    platformsStat: ["Plattformen · Windows, Linux, Android", "Platforms · Windows, Linux, Android", "Plataformas · Windows, Linux, Android", "Plateformes · Windows, Linux, Android", "Piattaforme · Windows, Linux, Android", "Plataformas · Windows, Linux, Android", "Plataformas · Windows, Linux, Android"],
    linux: ["Linux", "Linux", "Linux", "Linux", "Linux", "Linux", "Linux"],
    desktop: ["Desktop", "Desktop", "Escritorio", "Ordinateur", "Desktop", "Desktop", "Computador"],
    mobile: ["Mobil", "Mobile", "Móvil", "Mobile", "Mobile", "Celular", "Telemóvel"],
    suiteInstaller: ["Suite-Installer", "Suite Installer", "Instalador de la suite", "Installateur de la suite", "Installer della suite", "Instalador da suíte", "Instalador da suite"],
    freeOpenSource: ["Lizenz · Kostenlos, Open Source", "License · Free, open source", "Licencia · Gratis, código abierto", "Licence · Gratuit, open source", "Licenza · Gratuita, open source", "Licença · Grátis, código aberto", "Licença · Gratuita, código aberto"],
    adsTrackingNetwork: ["Werbung, Tracking, Käufe", "Ads, tracking, purchases", "Anuncios, rastreo, compras", "Publicité, traçage, achats", "Pubblicità, tracciamento, acquisti", "Anúncios, rastreamento, compras", "Anúncios, rastreio, compras"],
    index: ["Index", "Index", "Índice", "Index", "Indice", "Índice", "Índice"],
    specifications: ["Spezifikationen", "Specifications", "Especificaciones", "Spécifications", "Specifiche", "Especificações", "Especificações"],
    platforms: ["Plattformen", "Platforms", "Plataformas", "Plateformes", "Piattaforme", "Plataformas", "Plataformas"],
    license: ["Lizenz", "License", "Licencia", "Licence", "Licenza", "Licença", "Licença"],
    mitOffline: ["MIT · offline", "MIT · offline", "MIT · sin conexión", "MIT · hors ligne", "MIT · offline", "MIT · offline", "MIT · sem ligação"],
    previewPlatform: ["Vorschau-Plattform", "Preview platform", "Plataforma de vista previa", "Plateforme d'aperçu", "Piattaforma di anteprima", "Plataforma de pré-visualização", "Plataforma de pré-visualização"],
    app: ["App", "App", "Aplicación", "Application", "App", "Aplicativo", "Aplicação"],
    category: ["Kategorie", "Category", "Categoría", "Catégorie", "Categoria", "Categoria", "Categoria"],
    data: ["Daten", "Data", "Datos", "Données", "Dati", "Dados", "Dados"],
    staysOnDevice: ["Bleibt auf dem Gerät", "Stays on device", "Se queda en el dispositivo", "Reste sur l'appareil", "Resta sul dispositivo", "Fica no dispositivo", "Fica no dispositivo"],
    suiteTagline: ["Eine Suite minimaler Apps für Desktop und Mobilgeräte.", "A suite of minimal apps for desktop and mobile.", "Una suite de aplicaciones mínimas para escritorio y móvil.", "Une suite d'applications minimales pour ordinateur et mobile.", "Una suite di app minimali per desktop e mobile.", "Uma suíte de aplicativos mínimos para computador e celular.", "Uma suite de aplicações mínimas para computador e telemóvel."],
    suiteLicense: ["Kostenlos und Open Source unter der MIT-Lizenz. Keine Werbung und kein Tracking.", "Free and open source under the MIT license. No ads and no tracking.", "Gratis y de código abierto bajo la licencia MIT. Sin anuncios y sin rastreo.", "Gratuit et open source sous la licence MIT. Sans publicité et sans traçage.", "Gratuita e open source sotto la licenza MIT. Senza pubblicità e senza tracciamento.", "Grátis e de código aberto sob a licença MIT. Sem anúncios e sem rastreamento.", "Gratuita e de código aberto ao abrigo da licença MIT. Sem anúncios e sem rastreio."],
    appsLanguagesOffline: ["{n} Apps · 7 Sprachen · offline", "{n} apps · 7 languages · offline", "{n} aplicaciones · 7 idiomas · sin conexión", "{n} applications · 7 langues · hors ligne", "{n} app · 7 lingue · offline", "{n} aplicativos · 7 idiomas · offline", "{n} aplicações · 7 idiomas · sem ligação"],
    closing: ["Kostenlos. Open Source.|Offline bei dir.", "Free. Open source.|Yours offline.", "Gratis. Código abierto.|Tuya sin conexión.", "Gratuit. Open source.|À vous, hors ligne.", "Gratuita. Open source.|Tua, offline.", "Grátis. Código aberto.|Seu, offline.", "Gratuita. Código aberto.|Sua, sem ligação."],
    chapters: ["Kapitel", "Chapters", "Capítulos", "Chapitres", "Capitoli", "Capítulos", "Capítulos"],
    altDL: ["{name}, Desktop, hell", "{name}, desktop, light", "{name}, escritorio, claro", "{name}, ordinateur, clair", "{name}, desktop, chiaro", "{name}, computador, claro", "{name}, computador, claro"],
    altDD: ["{name}, Desktop, dunkel", "{name}, desktop, dark", "{name}, escritorio, oscuro", "{name}, ordinateur, sombre", "{name}, desktop, scuro", "{name}, computador, escuro", "{name}, computador, escuro"],
    altML: ["{name}, Mobilgerät, hell", "{name}, mobile, light", "{name}, móvil, claro", "{name}, mobile, clair", "{name}, mobile, chiaro", "{name}, celular, claro", "{name}, telemóvel, claro"],
    altMD: ["{name}, Mobilgerät, dunkel", "{name}, mobile, dark", "{name}, móvil, oscuro", "{name}, mobile, sombre", "{name}, mobile, scuro", "{name}, celular, escuro", "{name}, telemóvel, escuro"],
    dataTitle: ["Keine Datenerhebung", "No Data Collection", "Sin recopilación de datos", "Aucune collecte de données", "Nessuna raccolta di dati", "Nenhuma coleta de dados", "Sem recolha de dados"],
    dataBody: ["Brutalist Suite von LRPSEC erhebt, speichert, verarbeitet, verkauft und teilt keine personenbezogenen Daten, Nutzungsstatistiken, Absturzberichte oder Gerätekennungen. Alles, was Sie erstellen (Notizen, Aufnahmen, Zeichnungen, Fotos, Wiedergabelisten, Kalendertermine, Wecker und App-Einstellungen), bleibt ausschließlich auf Ihrem Gerät.", "Brutalist Suite by LRPSEC does not collect, store, process, sell, or share any personal data, usage metrics, crash reports, or device identifiers. Everything you create—notes, recordings, drawings, photos, playlists, calendar events, alarms, and app settings—stays exclusively on your device.", "Brutalist Suite de LRPSEC no recopila, almacena, procesa, vende ni comparte datos personales, métricas de uso, informes de fallos ni identificadores del dispositivo. Todo lo que creas (notas, grabaciones, dibujos, fotos, listas de reproducción, eventos del calendario, alarmas y ajustes de las aplicaciones) permanece exclusivamente en tu dispositivo.", "Brutalist Suite de LRPSEC ne collecte, ne stocke, ne traite, ne vend ni ne partage aucune donnée personnelle, statistique d’utilisation, rapport de plantage ou identifiant d’appareil. Tout ce que vous créez (notes, enregistrements, dessins, photos, listes de lecture, événements d’agenda, alarmes et réglages des applications) reste exclusivement sur votre appareil.", "Brutalist Suite di LRPSEC non raccoglie, memorizza, elabora, vende né condivide dati personali, metriche di utilizzo, rapporti sugli arresti anomali o identificativi del dispositivo. Tutto ciò che crei (note, registrazioni, disegni, foto, playlist, eventi del calendario, sveglie e impostazioni delle app) resta esclusivamente sul tuo dispositivo.", "O Brutalist Suite da LRPSEC não coleta, armazena, processa, vende nem compartilha dados pessoais, métricas de uso, relatórios de falhas ou identificadores do dispositivo. Tudo o que você cria (notas, gravações, desenhos, fotos, playlists, eventos de calendário, alarmes e configurações dos aplicativos) permanece exclusivamente no seu dispositivo.", "O Brutalist Suite da LRPSEC não recolhe, armazena, trata, vende nem partilha dados pessoais, métricas de utilização, relatórios de falhas ou identificadores do dispositivo. Tudo o que cria (notas, gravações, desenhos, fotografias, listas de reprodução, eventos de calendário, alarmes e definições das aplicações) permanece exclusivamente no seu dispositivo."],
    adsTitle: ["Keine Werbung, Konten oder Tracking", "No Ads, Accounts, or Tracking", "Sin anuncios, cuentas ni rastreo", "Ni publicité, ni compte, ni traçage", "Niente pubblicità, account o tracciamento", "Sem anúncios, contas ou rastreamento", "Sem anúncios, contas ou rastreio"],
    adsBody: ["Jede App in Brutalist Suite ist frei von Werbung, Analyse-SDKs, Telemetrie, Cookies, Drittanbieter-Trackern und Benutzerkonten. Sie müssen sich nie anmelden, registrieren oder einer Profilbildung zustimmen, um eine Funktion zu nutzen.", "Every app in Brutalist Suite is free of advertisements, analytics SDKs, telemetry, cookies, third-party trackers, and user accounts. You never have to sign in, register, or agree to profiling to use any feature.", "Ninguna aplicación de Brutalist Suite contiene publicidad, SDK de analítica, telemetría, cookies, rastreadores de terceros ni cuentas de usuario. Nunca tienes que iniciar sesión, registrarte ni aceptar la elaboración de perfiles para usar ninguna función.", "Toutes les applications de Brutalist Suite sont exemptes de publicité, de SDK d’analyse, de télémétrie, de cookies, de traceurs tiers et de comptes utilisateur. Vous n’avez jamais à vous connecter, à vous inscrire ou à accepter un profilage pour utiliser une fonction.", "Ogni app di Brutalist Suite è priva di pubblicità, SDK di analisi, telemetria, cookie, tracker di terze parti e account utente. Non devi mai accedere, registrarti o acconsentire alla profilazione per usare una funzione.", "Todos os aplicativos do Brutalist Suite são livres de publicidade, SDKs de análise, telemetria, cookies, rastreadores de terceiros e contas de usuário. Você nunca precisa fazer login, se cadastrar ou aceitar a criação de perfil para usar qualquer recurso.", "Todas as aplicações do Brutalist Suite estão livres de publicidade, SDK de análise, telemetria, cookies, rastreadores de terceiros e contas de utilizador. Nunca precisa de iniciar sessão, de se registar ou de aceitar a criação de perfis para utilizar qualquer funcionalidade."],
    networkTitle: ["Von Grund auf offline", "Offline by Design", "Sin conexión por diseño", "Hors ligne par conception", "Offline per scelta progettuale", "Offline por concepção", "Offline por conceção"],
    networkBody: ["Die Apps enthalten keinen Netzwerkcode für den Hintergrund und übertragen keine Daten an Server. Unter Android fordert keine der Apps die Internetberechtigung an. Eine Netzwerkverbindung entsteht nur, wenn Sie selbst einen externen Link in Ihrem eigenen Browser oder Mailprogramm öffnen.", "The apps contain no background networking code and do not transmit data to any server. On Android, none of the apps request the Internet permission. A network connection only happens if you manually open an external link in your own browser or mail app.", "Las aplicaciones no contienen código de red en segundo plano y no transmiten datos a ningún servidor. En Android, ninguna de las aplicaciones solicita el permiso de Internet. Solo se produce una conexión de red si abres manualmente un enlace externo en tu propio navegador o aplicación de correo.", "Les applications ne contiennent aucun code réseau en arrière-plan et ne transmettent aucune donnée à un serveur. Sur Android, aucune des applications ne demande l’autorisation Internet. Une connexion réseau n’a lieu que si vous ouvrez vous-même un lien externe dans votre navigateur ou votre application de messagerie.", "Le app non contengono codice di rete in background e non trasmettono dati ad alcun server. Su Android, nessuna delle app richiede l’autorizzazione Internet. Una connessione di rete avviene solo se apri manualmente un link esterno nel tuo browser o nella tua app di posta.", "Os aplicativos não contêm código de rede em segundo plano e não transmitem dados a nenhum servidor. No Android, nenhum dos aplicativos solicita a permissão de Internet. Uma conexão de rede só acontece se você abrir manualmente um link externo no seu próprio navegador ou aplicativo de e-mail.", "As aplicações não contêm código de rede em segundo plano e não transmitem dados a nenhum servidor. No Android, nenhuma das aplicações pede a permissão de Internet. Só existe uma ligação de rede se abrir manualmente uma hiperligação externa no seu próprio navegador ou aplicação de e-mail."],
    permissionsTitle: ["Geräteberechtigungen", "Device Permissions", "Permisos del dispositivo", "Autorisations de l’appareil", "Autorizzazioni del dispositivo", "Permissões do dispositivo", "Permissões do dispositivo"],
    permissionsBody: ["Jede Berechtigung, die eine App anfordert (etwa Speicher für Ihre Dateien, das Mikrofon für Rekorder, die Kamera für Kamera oder Benachrichtigungen für Uhr und Kalender), wird ausschließlich auf dem Gerät für die angegebene Funktion verwendet und für nichts anderes. Sie können Berechtigungen jederzeit in den Einstellungen Ihres Betriebssystems widerrufen.", "Any permission an app requests—such as storage for your files, microphone for Recorder, camera for Camera, or notifications for Clock and Calendar—is used strictly on-device to run that stated feature and nothing else. You can revoke permissions at any time in your operating system settings.", "Cualquier permiso que solicite una aplicación (como el almacenamiento para tus archivos, el micrófono para Grabadora, la cámara para Cámara o las notificaciones para Reloj y Calendario) se usa estrictamente en el dispositivo para ejecutar la función indicada y nada más. Puedes revocar los permisos en cualquier momento en los ajustes de tu sistema operativo.", "Toute autorisation demandée par une application (comme le stockage pour vos fichiers, le micro pour Enregistreur, la caméra pour Appareil photo ou les notifications pour Horloge et Calendrier) sert strictement, sur l’appareil, à la fonction indiquée et à rien d’autre. Vous pouvez révoquer les autorisations à tout moment dans les réglages de votre système d’exploitation.", "Qualsiasi autorizzazione richiesta da un’app (come l’archiviazione per i tuoi file, il microfono per Registratore, la fotocamera per Fotocamera o le notifiche per Orologio e Calendario) viene usata esclusivamente sul dispositivo per la funzione indicata e nient’altro. Puoi revocare le autorizzazioni in qualsiasi momento nelle impostazioni del sistema operativo.", "Qualquer permissão solicitada por um aplicativo (como o armazenamento para os seus arquivos, o microfone para a Gravadora, a câmera para a Câmera ou as notificações para o Relógio e o Calendário) é usada estritamente no dispositivo para executar o recurso indicado e nada mais. Você pode revogar as permissões a qualquer momento nas configurações do seu sistema operacional.", "Qualquer permissão pedida por uma aplicação (como o armazenamento para os seus ficheiros, o microfone para o Gravador, a câmara para a Câmara ou as notificações para o Relógio e o Calendário) é utilizada estritamente no dispositivo para executar a funcionalidade indicada e nada mais. Pode revogar as permissões em qualquer momento nas definições do seu sistema operativo."],
    privacyTitle: ["Datenschutzerklärung | Brutalist Suite", "Privacy Policy | Brutalist Suite", "Política de privacidad | Brutalist Suite", "Politique de confidentialité | Brutalist Suite", "Informativa sulla privacy | Brutalist Suite", "Política de privacidade | Brutalist Suite", "Política de privacidade | Brutalist Suite"],
    metaPrivacy: ["Brutalist Suite erhebt keine Daten. Die Apps haben keine Werbung, kein Tracking und keine Netznutzung.", "Brutalist Suite collects no data. The apps have no ads, no tracking, and no network use.", "Brutalist Suite no recopila datos. Las aplicaciones no tienen anuncios, ni rastreo, ni uso de red.", "Brutalist Suite ne collecte aucune donnée. Les applications n'ont ni publicité, ni traçage, ni usage du réseau.", "Brutalist Suite non raccoglie dati. Le app non hanno pubblicità, né tracciamento, né uso della rete.", "Brutalist Suite não coleta dados. Os aplicativos não têm anúncios, nem rastreamento, nem uso de rede.", "Brutalist Suite não recolhe dados. As aplicações não têm anúncios, nem rastreio, nem utilização de rede."],
    metaApps: ["Eine Suite minimaler Apps für Desktop und Mobilgeräte. Kostenlos und Open Source unter der MIT-Lizenz. Keine Werbung und kein Tracking.", "A suite of minimal apps for desktop and mobile. Free and open source under the MIT license. No ads and no tracking.", "Una suite de aplicaciones mínimas para escritorio y móvil. Gratis y de código abierto bajo la licencia MIT. Sin anuncios y sin rastreo.", "Une suite d'applications minimales pour ordinateur et mobile. Gratuit et open source sous la licence MIT. Sans publicité et sans traçage.", "Una suite di app minimali per computer e dispositivi mobili. Gratuita e open source sotto la licenza MIT. Senza pubblicità e senza tracciamento.", "Uma suíte de aplicativos mínimos para desktop e celular. Grátis e de código aberto sob a licença MIT. Sem anúncios e sem rastreamento.", "Uma suite de aplicações mínimas para computador e telemóvel. Gratuita e de código aberto ao abrigo da licença MIT. Sem anúncios e sem rastreio."],

    faqQ1: ["Was ist Brutalist Suite?", "What is Brutalist Suite?", "¿Qué es Brutalist Suite?", "Qu'est-ce que Brutalist Suite ?", "Che cos'è Brutalist Suite?", "O que é o Brutalist Suite?", "O que é o Brutalist Suite?"],
    faqA1: ["Brutalist Suite ist eine Suite schlichter, geradliniger Apps für Desktop und Mobilgeräte. Jede erledigt eine Aufgabe, sieht überall gleich aus und hält sich im Hintergrund.", "Brutalist Suite is a suite of simple, no-nonsense apps for desktop and mobile. Each one does one job, looks the same everywhere, and stays out of your way.", "Brutalist Suite es una suite de aplicaciones simples y directas para escritorio y móvil. Cada una hace un solo trabajo, se ve igual en todas partes y no se interpone en tu camino.", "Brutalist Suite est une suite d'applications simples et sans chichi pour ordinateur et mobile. Chacune fait un seul travail, a le même aspect partout, et reste discrète.", "Brutalist Suite è una suite di app semplici e senza fronzoli per desktop e mobile. Ognuna fa un solo lavoro, ha lo stesso aspetto ovunque e non ti sta tra i piedi.", "Brutalist Suite é uma suíte de aplicativos simples e diretos para computador e celular. Cada um faz um único trabalho, tem a mesma aparência em todos os lugares e não atrapalha o seu caminho.", "Brutalist Suite é uma suite de aplicações simples e directas para computador e telemóvel. Cada uma faz um único trabalho, tem o mesmo aspecto em todo o lado e não se atravessa no seu caminho."],
    faqQ2: ["Ist Brutalist Suite kostenlos?", "Is Brutalist Suite free to use?", "¿Brutalist Suite es gratis?", "Brutalist Suite est-il gratuit ?", "Brutalist Suite è gratuito?", "O Brutalist Suite é de graça?", "O Brutalist Suite é gratuito?"],
    faqA2: ["Ja. Jede App kann kostenlos heruntergeladen und genutzt werden, ohne Testphase, ohne Bezahlschranken und ohne Premium-Stufe. Jede App ist außerdem Open Source unter der MIT-Lizenz.", "Yes. Every app is free to download and use, with no trials, no paywalls and no premium tier. Every app is also open source under the MIT license.", "Sí. Todas las aplicaciones se pueden descargar y usar gratis, sin periodos de prueba, sin restricciones de pago y sin un plan premium. Todas las aplicaciones son además de código abierto bajo la licencia MIT.", "Oui. Chaque application est gratuite à télécharger et à utiliser, sans essai, sans péage et sans offre premium. Chaque application est également open source sous la licence MIT.", "Sì. Ogni app si può scaricare e usare gratuitamente, senza prove, senza barriere a pagamento e senza un piano premium. Ogni app è anche open source sotto la licenza MIT.", "Sim. Todo aplicativo pode ser baixado e usado de graça, sem períodos de teste, sem bloqueios pagos e sem um plano premium. Todos os aplicativos também são de código aberto sob a licença MIT.", "Sim. Todas as aplicações podem ser transferidas e usadas gratuitamente, sem períodos de avaliação, sem barreiras pagas e sem um plano premium. Todas as aplicações são também de código aberto sob a licença MIT."],
    faqQ3: ["Enthalten die Apps Werbung, Tracker oder Telemetrie?", "Do the apps include advertisements, trackers, or telemetry?", "¿Las aplicaciones incluyen anuncios, rastreadores o telemetría?", "Les applications incluent-elles de la publicité, des traqueurs ou de la télémétrie ?", "Le app includono pubblicità, tracker o telemetria?", "Os aplicativos incluem anúncios, rastreadores ou telemetria?", "As aplicações incluem anúncios, rastreadores ou telemetria?"],
    faqA3: ["Nein. Es gibt keine Werbung, keine Tracker und keinerlei Telemetrie. Was Sie in den Apps tun, bleibt auf Ihrem Gerät.", "No. There are no ads, no trackers and no telemetry of any kind. What you do in the apps stays on your device.", "No. No hay anuncios, ni rastreadores ni telemetría de ningún tipo. Lo que haces en las aplicaciones se queda en tu dispositivo.", "Non. Il n'y a ni publicité, ni traqueurs, ni télémétrie d'aucune sorte. Ce que vous faites dans les applications reste sur votre appareil.", "No. Non ci sono pubblicità, né tracker né telemetria di alcun tipo. Quello che fai nelle app resta sul tuo dispositivo.", "Não. Não há anúncios, nem rastreadores nem telemetria de nenhum tipo. O que você faz nos aplicativos fica no seu dispositivo.", "Não. Não há anúncios, nem rastreadores nem telemetria de nenhum tipo. O que faz nas aplicações fica no seu dispositivo."],
    faqQ4: ["Funktionieren die Apps offline?", "Do the apps work offline?", "¿Las aplicaciones funcionan sin conexión?", "Les applications fonctionnent-elles hors ligne ?", "Le app funzionano offline?", "Os aplicativos funcionam offline?", "As aplicações funcionam sem ligação à Internet?"],
    faqA4: ["Ja. Alles läuft lokal auf Ihrem Gerät, Sie brauchen also keine Internetverbindung, um die Apps zu nutzen.", "Yes. Everything runs locally on your device, so you don't need an internet connection to use any of the apps.", "Sí. Todo se ejecuta en tu dispositivo, así que no necesitas una conexión a internet para usar ninguna de las aplicaciones.", "Oui. Tout s'exécute localement sur votre appareil, vous n'avez donc pas besoin d'une connexion Internet pour utiliser les applications.", "Sì. Tutto gira in locale sul tuo dispositivo, quindi non ti serve una connessione a Internet per usare le app.", "Sim. Tudo roda localmente no seu dispositivo, então você não precisa de uma conexão com a internet para usar nenhum dos aplicativos.", "Sim. Tudo corre localmente no seu dispositivo, por isso não precisa de uma ligação à Internet para usar nenhuma das aplicações."],
    faqQ5: ["Kann ich einzelne Apps nutzen, ohne die ganze Suite zu installieren?", "Can I use individual apps without installing the entire suite?", "¿Puedo usar aplicaciones sueltas sin instalar toda la suite?", "Puis-je utiliser des applications isolées sans installer toute la suite ?", "Posso usare app singole senza installare l'intera suite?", "Posso usar aplicativos avulsos sem instalar a suíte inteira?", "Posso usar aplicações isoladas sem instalar a suite inteira?"],
    faqA5: ["Ja. Jede App ist ein eigener Download, Sie können also nur die installieren, die Sie brauchen, und den Rest weglassen.", "Yes. Every app is its own download, so you can install just the ones you need and skip the rest.", "Sí. Cada aplicación es una descarga propia, así que puedes instalar solo las que necesitas y dejar el resto.", "Oui. Chaque application a son propre téléchargement, vous pouvez donc installer seulement celles dont vous avez besoin et laisser les autres de côté.", "Sì. Ogni app è un download a sé, quindi puoi installare solo quelle che ti servono e lasciare stare le altre.", "Sim. Cada aplicativo é um download próprio, então você pode instalar só os que precisa e deixar o resto de lado.", "Sim. Cada aplicação é uma transferência própria, por isso pode instalar só as que precisa e deixar as restantes de lado."]
  };

  var NAMES = {
    books: ["Bücher", "Books", "Libros", "Livres", "Libri", "Livros", "Livros"],
    calculator: ["Taschenrechner", "Calculator", "Calculadora", "Calculatrice", "Calcolatrice", "Calculadora", "Calculadora"],
    calendar: ["Kalender", "Calendar", "Calendario", "Calendrier", "Calendario", "Calendário", "Calendário"],
    camera: ["Kamera", "Camera", "Cámara", "Appareil Photo", "Fotocamera", "Câmera", "Câmara"],
    clock: ["Uhr", "Clock", "Reloj", "Horloge", "Orologio", "Relógio", "Relógio"],
    files: ["Dateien", "Files", "Archivos", "Fichiers", "File", "Arquivos", "Ficheiros"],
    gallery: ["Galerie", "Gallery", "Galería", "Galerie", "Galleria", "Galeria", "Galeria"],
    music: ["Musik", "Music", "Música", "Musique", "Musica", "Música", "Música"],
    notes: ["Notizen", "Notes", "Notas", "Notes", "Note", "Notas", "Notas"],
    paint: ["Paint", "Paint", "Paint", "Paint", "Paint", "Paint", "Paint"],
    recorder: ["Rekorder", "Recorder", "Grabadora", "Enregistreur", "Registratore", "Gravador", "Gravador"],
    cinema: ["Kino", "Cinema", "Cine", "Cinéma", "Cinema", "Cinema", "Cinema"],
    maps: ["Karten", "Maps", "Mapas", "Cartes", "Mappe", "Mapas", "Mapas"]
  };

  var CATS = {
    reading: ["Lesen", "Reading", "Lectura", "Lecture", "Lettura", "Leitura", "Leitura"],
    utilities: ["Werkzeuge", "Utilities", "Utilidades", "Utilitaires", "Utilità", "Utilidades", "Utilitários"],
    planning: ["Planung", "Planning", "Planificación", "Organisation", "Pianificazione", "Planejamento", "Planeamento"],
    media: ["Medien", "Media", "Multimedia", "Multimédia", "Multimedia", "Mídia", "Multimédia"],
    writing: ["Schreiben", "Writing", "Escritura", "Écriture", "Scrittura", "Escrita", "Escrita"],
    creative: ["Kreativ", "Creative", "Creatividad", "Création", "Creatività", "Criatividade", "Criatividade"]
  };
  var APP_CAT = { books: "reading", calculator: "utilities", calendar: "planning", camera: "media", clock: "utilities", files: "utilities", gallery: "media", music: "media", notes: "writing", paint: "creative", recorder: "media" };

  var BLURB = {
    books: ["EPUB- und PDF-Bücher in einer klaren, ablenkungsfreien Bibliothek lesen.", "Read EPUB and PDF books in a clean, distraction-free library.", "Lee libros EPUB y PDF en una biblioteca limpia y sin distracciones.", "Lisez des livres EPUB et PDF dans une bibliothèque claire et sans distraction.", "Leggi libri EPUB e PDF in una libreria pulita e senza distrazioni.", "Leia livros EPUB e PDF em uma biblioteca limpa e sem distrações.", "Leia livros EPUB e PDF numa biblioteca limpa e sem distrações."],
    calculator: ["Ein wissenschaftlicher Taschenrechner mit Speicher und Grad oder Bogenmaß.", "A scientific calculator with memory and degrees or radians.", "Una calculadora científica con memoria y grados o radianes.", "Une calculatrice scientifique avec mémoire et degrés ou radians.", "Una calcolatrice scientifica con memoria e gradi o radianti.", "Uma calculadora científica com memória e graus ou radianos.", "Uma calculadora científica com memória e graus ou radianos."],
    calendar: ["Ein Kalender mit fünf Ansichten und Terminerinnerungen.", "A calendar with five views and event reminders.", "Un calendario con cinco vistas y recordatorios de eventos.", "Un calendrier avec cinq vues et des rappels d'événements.", "Un calendario con cinque viste e promemoria per gli eventi.", "Um calendário com cinco visualizações e lembretes de eventos.", "Um calendário com cinco vistas e lembretes de eventos."],
    camera: ["Fotos aufnehmen und Videos aufzeichnen, mit schnellen manuellen Einstellungen.", "Take photos and record videos, with quick manual controls.", "Toma fotos y graba videos, con controles manuales rápidos.", "Prenez des photos et enregistrez des vidéos, avec des réglages manuels rapides.", "Scatta foto e registra video, con controlli manuali rapidi.", "Tire fotos e grave vídeos, com controles manuais rápidos.", "Tire fotografias e grave vídeos, com controlos manuais rápidos."],
    clock: ["Alarme und Erinnerungen, ein Timer und eine Stoppuhr.", "Alarms and reminders, a timer and a stopwatch.", "Alarmas y recordatorios, un temporizador y un cronómetro.", "Alarmes et rappels, un minuteur et un chronomètre.", "Sveglie e promemoria, un timer e un cronometro.", "Alarmes e lembretes, um timer e um cronômetro.", "Alarmes e lembretes, um temporizador e um cronómetro."],
    files: ["Ein Dateimanager mit Vorschau, Suche und allen Dateioperationen.", "A file manager with previews, search and every file operation.", "Un gestor de archivos con vistas previas, búsqueda y todas las operaciones de archivos.", "Un gestionnaire de fichiers avec aperçus, recherche et toutes les opérations sur les fichiers.", "Un file manager con anteprime, ricerca e tutte le operazioni sui file.", "Um gerenciador de arquivos com pré-visualizações, busca e todas as operações de arquivos.", "Um gestor de ficheiros com pré-visualizações, pesquisa e todas as operações de ficheiros."],
    gallery: ["Eine Bild- und Videogalerie mit integriertem Videoplayer.", "An image and video gallery with a built-in video player.", "Una galería de imágenes y videos con reproductor de video integrado.", "Une galerie d'images et de vidéos avec un lecteur vidéo intégré.", "Una galleria di immagini e video con lettore video integrato.", "Uma galeria de imagens e vídeos com reprodutor de vídeo integrado.", "Uma galeria de imagens e vídeos com leitor de vídeo integrado."],
    music: ["Ein Musikplayer mit Wellenform-Suchleiste, Wiedergabelisten und Favoriten.", "A music player with a waveform seek bar, playlists and favorites.", "Un reproductor de música con barra de progreso en forma de onda, listas de reproducción y favoritos.", "Un lecteur de musique avec une barre de progression en forme d'onde, des listes de lecture et des favoris.", "Un lettore musicale con barra di avanzamento a forma d'onda, playlist e preferiti.", "Um reprodutor de música com barra de progresso em forma de onda, playlists e favoritos.", "Um leitor de música com barra de progresso em forma de onda, listas de reprodução e favoritos."],
    notes: ["Einfache Textnotizen, die sich von selbst speichern.", "Plain text notes that save by themselves.", "Notas de texto sin formato que se guardan solas.", "Des notes en texte brut qui s'enregistrent toutes seules.", "Note di testo semplice che si salvano da sole.", "Notas de texto simples que se salvam sozinhas.", "Notas de texto simples que se guardam sozinhas."],
    paint: ["Zeichnen und Malen im gleichen Schwarz-Weiß-Stil.", "Drawing and painting in the same black and white style.", "Dibujo y pintura con el mismo estilo en blanco y negro.", "Dessin et peinture dans le même style noir et blanc.", "Disegno e pittura nello stesso stile in bianco e nero.", "Desenho e pintura no mesmo estilo em preto e branco.", "Desenho e pintura no mesmo estilo a preto e branco."],
    recorder: ["Ein Audiorekorder, der FLAC oder MP3 speichert.", "A sound recorder that saves FLAC or MP3.", "Una grabadora de sonido que guarda en FLAC o MP3.", "Un enregistreur audio qui enregistre en FLAC ou MP3.", "Un registratore audio che salva in FLAC o MP3.", "Um gravador de som que salva em FLAC ou MP3.", "Um gravador de som que guarda em FLAC ou MP3."]
  };

  /* Features: each language is an array of three lines. */
  var FEATURES = {
    books: {
      de: ["EPUB und PDF mit Cover-Bibliothek", "Suche, Favoriten und gemerkte letzte Seite", "Eine oder zwei Seiten, plus Vollbild"],
      en: ["EPUB and PDF with cover library", "Search, favorites and remembered last page", "One or two pages, plus full screen"],
      es: ["EPUB y PDF con biblioteca de portadas", "Búsqueda, favoritos y última página recordada", "Una o dos páginas, además de pantalla completa"],
      fr: ["EPUB et PDF avec bibliothèque de couvertures", "Recherche, favoris et dernière page mémorisée", "Une ou deux pages, plus le plein écran"],
      it: ["EPUB e PDF con libreria delle copertine", "Ricerca, preferiti e ultima pagina memorizzata", "Una o due pagine, più lo schermo intero"],
      "pt-BR": ["EPUB e PDF com biblioteca de capas", "Busca, favoritos e última página lembrada", "Uma ou duas páginas, além de tela cheia"],
      "pt-PT": ["EPUB e PDF com biblioteca de capas", "Pesquisa, favoritos e última página memorizada", "Uma ou duas páginas, além de ecrã inteiro"]
    },
    calculator: {
      de: ["Potenzen, Wurzeln, Fakultät und Logarithmen", "Trigonometrie und Umkehrfunktionen", "Prozent- und Speichertasten"],
      en: ["Powers, roots, factorial and logarithms", "Trigonometry and inverse functions", "Percent and memory keys"],
      es: ["Potencias, raíces, factorial y logaritmos", "Trigonometría y funciones inversas", "Teclas de porcentaje y memoria"],
      fr: ["Puissances, racines, factorielle et logarithmes", "Trigonométrie et fonctions inverses", "Touches de pourcentage et de mémoire"],
      it: ["Potenze, radici, fattoriale e logaritmi", "Trigonometria e funzioni inverse", "Tasti percentuale e memoria"],
      "pt-BR": ["Potências, raízes, fatorial e logaritmos", "Trigonometria e funções inversas", "Teclas de porcentagem e memória"],
      "pt-PT": ["Potências, raízes, fatorial e logaritmos", "Trigonometria e funções inversas", "Teclas de percentagem e memória"]
    },
    calendar: {
      de: ["Jahres-, Monats-, Wochen-, Tages- und Listenansicht", "Termine mit Erinnerungen", "Helles und dunkles Design"],
      en: ["Year, month, week, day and list views", "Events with reminders", "Light and dark themes"],
      es: ["Vistas de año, mes, semana, día y lista", "Eventos con recordatorios", "Temas claro y oscuro"],
      fr: ["Vues année, mois, semaine, jour et liste", "Événements avec rappels", "Thèmes clair et sombre"],
      it: ["Viste anno, mese, settimana, giorno ed elenco", "Eventi con promemoria", "Temi chiaro e scuro"],
      "pt-BR": ["Visualizações de ano, mês, semana, dia e lista", "Eventos com lembretes", "Temas claro e escuro"],
      "pt-PT": ["Vistas de ano, mês, semana, dia e lista", "Eventos com lembretes", "Temas claro e escuro"]
    },
    camera: {
      de: ["Foto- und Videoaufnahme", "Raster, Taschenlampe, ISO, Belichtung und Weißabgleich", "Wechsel zwischen Front- und Rückkamera auf Android"],
      en: ["Photo and video capture", "Grid, torch, ISO, exposure and white balance", "Front and back camera flip on Android"],
      es: ["Captura de fotos y videos", "Cuadrícula, linterna, ISO, exposición y balance de blancos", "Cambio entre cámara frontal y trasera en Android"],
      fr: ["Capture photo et vidéo", "Grille, lampe, ISO, exposition et balance des blancs", "Basculement caméra avant/arrière sur Android"],
      it: ["Scatto di foto e registrazione video", "Griglia, torcia, ISO, esposizione e bilanciamento del bianco", "Passaggio tra fotocamera anteriore e posteriore su Android"],
      "pt-BR": ["Captura de fotos e vídeos", "Grade, lanterna, ISO, exposição e balanço de branco", "Alternância entre câmera frontal e traseira no Android"],
      "pt-PT": ["Captura de fotografias e vídeos", "Grelha, lanterna, ISO, exposição e balanço de brancos", "Alternância entre câmara frontal e traseira no Android"]
    },
    clock: {
      de: ["Alarme mit Wiederholungstagen und Beschriftungen", "Timer und Stoppuhr", "Läuft unter Windows im Infobereich"],
      en: ["Alarms with repeat days and labels", "Timer and stopwatch", "Runs in the notification area on Windows"],
      es: ["Alarmas con días de repetición y etiquetas", "Temporizador y cronómetro", "Funciona en el área de notificación en Windows"],
      fr: ["Alarmes avec jours de répétition et libellés", "Minuteur et chronomètre", "Fonctionne dans la zone de notification sous Windows"],
      it: ["Sveglie con giorni di ripetizione ed etichette", "Timer e cronometro", "Funziona nell'area di notifica su Windows"],
      "pt-BR": ["Alarmes com dias de repetição e rótulos", "Timer e cronômetro", "Funciona na área de notificação no Windows"],
      "pt-PT": ["Alarmes com dias de repetição e etiquetas", "Temporizador e cronómetro", "Funciona na área de notificação no Windows"]
    },
    files: {
      de: ["Ordner durchsuchen mit Vorschau", "Suche und Auswahlwerkzeuge", "Kopieren, Verschieben, Umbenennen und Löschen"],
      en: ["Folder browsing with previews", "Search and selection tools", "Copy, move, rename and delete"],
      es: ["Exploración de carpetas con vistas previas", "Herramientas de búsqueda y selección", "Copiar, mover, renombrar y eliminar"],
      fr: ["Navigation dans les dossiers avec aperçus", "Outils de recherche et de sélection", "Copier, déplacer, renommer et supprimer"],
      it: ["Navigazione nelle cartelle con anteprime", "Strumenti di ricerca e selezione", "Copia, sposta, rinomina ed elimina"],
      "pt-BR": ["Navegação em pastas com pré-visualizações", "Ferramentas de busca e seleção", "Copiar, mover, renomear e excluir"],
      "pt-PT": ["Navegação em pastas com pré-visualizações", "Ferramentas de pesquisa e seleção", "Copiar, mover, mudar o nome e eliminar"]
    },
    gallery: {
      de: ["Filter, Sortierung und Suche", "Favoriten und Diashow", "Integrierter Videoplayer"],
      en: ["Filters, sort and search", "Favorites and slideshow", "Built-in video player"],
      es: ["Filtros, orden y búsqueda", "Favoritos y presentación de diapositivas", "Reproductor de video integrado"],
      fr: ["Filtres, tri et recherche", "Favoris et diaporama", "Lecteur vidéo intégré"],
      it: ["Filtri, ordinamento e ricerca", "Preferiti e presentazione", "Lettore video integrato"],
      "pt-BR": ["Filtros, ordenação e busca", "Favoritos e apresentação de slides", "Reprodutor de vídeo integrado"],
      "pt-PT": ["Filtros, ordenação e pesquisa", "Favoritos e apresentação de diapositivos", "Leitor de vídeo integrado"]
    },
    music: {
      de: ["FLAC, MP3, M4A, AAC und WAV", "Wiedergabelisten, Ordner und Zufallswiedergabe", "Player im Infobereich unter Windows"],
      en: ["FLAC, MP3, M4A, AAC and WAV", "Playlists, folders and shuffle", "Tray player on Windows"],
      es: ["FLAC, MP3, M4A, AAC y WAV", "Listas de reproducción, carpetas y aleatorio", "Reproductor en la bandeja en Windows"],
      fr: ["FLAC, MP3, M4A, AAC et WAV", "Listes de lecture, dossiers et lecture aléatoire", "Lecteur dans la zone de notification sous Windows"],
      it: ["FLAC, MP3, M4A, AAC e WAV", "Playlist, cartelle e riproduzione casuale", "Lettore nell'area di notifica su Windows"],
      "pt-BR": ["FLAC, MP3, M4A, AAC e WAV", "Playlists, pastas e modo aleatório", "Reprodutor na bandeja no Windows"],
      "pt-PT": ["FLAC, MP3, M4A, AAC e WAV", "Listas de reprodução, pastas e modo aleatório", "Leitor na área de notificação no Windows"]
    },
    notes: {
      de: ["Automatisches Speichern beim Tippen", "Suche, Sortierung und Favoriten", "Einfache Textdateien in deinem eigenen Ordner"],
      en: ["Autosave as you type", "Search, sort and favorites", "Plain text files in your own folder"],
      es: ["Guardado automático mientras escribes", "Búsqueda, orden y favoritos", "Archivos de texto sin formato en tu propia carpeta"],
      fr: ["Enregistrement automatique pendant la saisie", "Recherche, tri et favoris", "Fichiers texte brut dans votre propre dossier"],
      it: ["Salvataggio automatico mentre scrivi", "Ricerca, ordinamento e preferiti", "File di testo semplice nella tua cartella"],
      "pt-BR": ["Salvamento automático enquanto você digita", "Busca, ordenação e favoritos", "Arquivos de texto simples na sua própria pasta"],
      "pt-PT": ["Gravação automática enquanto escreve", "Pesquisa, ordenação e favoritos", "Ficheiros de texto simples na sua própria pasta"]
    },
    paint: {
      de: ["Zeichen- und Malwerkzeuge", "Helles und dunkles Design", "Funktioniert offline"],
      en: ["Drawing and painting tools", "Light and dark themes", "Works offline"],
      es: ["Herramientas de dibujo y pintura", "Temas claro y oscuro", "Funciona sin conexión"],
      fr: ["Outils de dessin et de peinture", "Thèmes clair et sombre", "Fonctionne hors ligne"],
      it: ["Strumenti di disegno e pittura", "Temi chiaro e scuro", "Funziona offline"],
      "pt-BR": ["Ferramentas de desenho e pintura", "Temas claro e escuro", "Funciona offline"],
      "pt-PT": ["Ferramentas de desenho e pintura", "Temas claro e escuro", "Funciona sem ligação"]
    },
    recorder: {
      de: ["Aufnahme als FLAC oder MP3", "Einfaches Aufnehmen, Pausieren und Stoppen", "Lokal auf deinem Gerät gespeichert"],
      en: ["Records to FLAC or MP3", "Simple record, pause and stop", "Saved locally on your device"],
      es: ["Graba en FLAC o MP3", "Grabar, pausar y detener de forma sencilla", "Guardado localmente en tu dispositivo"],
      fr: ["Enregistre en FLAC ou MP3", "Enregistrer, mettre en pause et arrêter simplement", "Enregistré localement sur votre appareil"],
      it: ["Registra in FLAC o MP3", "Registra, metti in pausa e ferma in modo semplice", "Salvato in locale sul tuo dispositivo"],
      "pt-BR": ["Grava em FLAC ou MP3", "Gravar, pausar e parar de forma simples", "Salvo localmente no seu dispositivo"],
      "pt-PT": ["Grava em FLAC ou MP3", "Gravar, pausar e parar de forma simples", "Guardado localmente no seu dispositivo"]
    }
  };

  window.BS_DATA = { L: L, APPS: APPS, SOON: SOON, ICONS: ICONS, LOGO: LOGO, UI: UI, NAMES: NAMES, CATS: CATS, APP_CAT: APP_CAT, BLURB: BLURB, FEATURES: FEATURES };
})();
