/* One dictionary per language. Retranslate by editing that language only.
   Headings and section titles stay in capitals. Other UI copy is in
   normal case. Real acronyms (MIT, PNG, LRPSEC) stay. Brand names
   and app names are not translated. */
(function () {
  var KEY = "lrpsec-lang";
  var ORDER = ["en", "es", "pt-BR", "pt-PT", "fr", "de", "it"];
  var LABEL = { en: "EN", es: "ES", "pt-BR": "PT-BR", "pt-PT": "PT-PT", fr: "FR", de: "DE", it: "IT" };
  var NAME = {
    en: "English",
    es: "Español",
    "pt-BR": "Português (Brasil)",
    "pt-PT": "Português (Portugal)",
    fr: "Français",
    de: "Deutsch",
    it: "Italiano"
  };
  var HTML = { en: "en", es: "es", "pt-BR": "pt-BR", "pt-PT": "pt-PT", fr: "fr", de: "de", it: "it" };

  var DICT = {
    en: {
      skip: "Skip to content",
      theme: "Theme",
      language: "Language",
      portfolioHome: "Portfolio",
      role: "Cybersecurity professional | Founder of Brutalist Apps.",
      roleCyber: "Cybersecurity Professional,",
      roleApps: "founder of Brutalist Apps.",
      projects: "Projects",
      links: "Links",
      visit: "Visit",
      suiteTagline: "A suite of minimal apps for desktop and mobile.",
      suiteLicense: "Free and open source under the MIT license. No ads and no tracking.",
      apps: "APPS",
      by: "by",
      privacy: "Privacy Policy",
      comingSoon: "Coming soon",
      close: "Close",
      placeholder: "Placeholder",
      screenshot: "SCREENSHOT {n}",
      white: "White",
      black: "Black",
      shotAria: "{name} placeholder screenshot {n}",
      previous: "Previous",
      next: "Next",
      shotsLabel: "Screenshots",
      shotOf: "{n} of {total}",
      shotAltDesktopLight: "{name}, desktop, light",
      shotAltDesktopDark: "{name}, desktop, dark",
      shotAltMobileLight: "{name}, mobile, light",
      shotAltMobileDark: "{name}, mobile, dark",
      phDesktopLight: "Desktop light",
      phDesktopDark: "Desktop dark",
      phMobileLight: "Mobile light",
      phMobileDark: "Mobile dark",
      data: "Data",
      dataBody: "Brutalist Apps collect no data.",
      ads: "Ads and Tracking",
      adsBody: "The apps have no ads and no tracking.",
      network: "Network",
      networkBody: "The apps do not use the network.",
      permissions: "Permissions",
      permissionsBody: "Permissions are used only for their stated features.",
      contact: "Contact",
      metaPortfolio: "Cybersecurity professional | Founder of Brutalist Apps.",
      metaApps: "A suite of minimal apps for desktop and mobile. Free and open source under the MIT license. No ads and no tracking.",
      metaPrivacy: "Brutalist Apps collect no data. The apps have no ads, no tracking, and no network use.",
      privacyTitle: "Privacy Policy | Brutalist Apps",
      appBooks: "Books",
      appCalculator: "Calculator",
      appCalendar: "Calendar",
      appCamera: "Camera",
      appClock: "Clock",
      appFiles: "Files",
      appGallery: "Gallery",
      appGames: "Games",
      appHome: "Home",
      appKeyboard: "Keyboard",
      appMusic: "Music",
      appNotes: "Notes",
      appPaint: "Paint",
      appRecorder: "Recorder",
      appCinema: "Cinema",
      appMaps: "Maps",
    },
    es: {
      skip: "Saltar al contenido",
      theme: "Tema",
      language: "Idioma",
      portfolioHome: "Portafolio",
      role: "Profesional de ciberseguridad | Fundador de Brutalist Apps.",
      roleCyber: "Profesional de ciberseguridad,",
      roleApps: "fundador de Brutalist Apps.",
      projects: "Proyectos",
      links: "Enlaces",
      visit: "Visitar",
      suiteTagline: "Una suite de aplicaciones mínimas para escritorio y móvil.",
      suiteLicense: "Gratis y de código abierto bajo la licencia MIT. Sin anuncios y sin rastreo.",
      apps: "APLICACIONES",
      by: "por",
      privacy: "Política de privacidad",
      comingSoon: "Próximamente",
      close: "Cerrar",
      placeholder: "Provisional",
      screenshot: "CAPTURA {n}",
      white: "Blanco",
      black: "Negro",
      shotAria: "{name}, captura provisional {n}",
      previous: "Anterior",
      next: "Siguiente",
      shotsLabel: "Capturas",
      shotOf: "{n} de {total}",
      shotAltDesktopLight: "{name}, escritorio, claro",
      shotAltDesktopDark: "{name}, escritorio, oscuro",
      shotAltMobileLight: "{name}, móvil, claro",
      shotAltMobileDark: "{name}, móvil, oscuro",
      phDesktopLight: "Escritorio claro",
      phDesktopDark: "Escritorio oscuro",
      phMobileLight: "Móvil claro",
      phMobileDark: "Móvil oscuro",
      data: "Datos",
      dataBody: "Brutalist Apps no recopila datos.",
      ads: "Anuncios y rastreo",
      adsBody: "Las aplicaciones no tienen anuncios ni rastreo.",
      network: "Red",
      networkBody: "Las aplicaciones no usan la red.",
      permissions: "Permisos",
      permissionsBody: "Los permisos se usan solo para sus funciones declaradas.",
      contact: "Contacto",
      metaPortfolio: "Profesional de ciberseguridad | Fundador de Brutalist Apps.",
      metaApps: "Una suite de aplicaciones mínimas para escritorio y móvil. Gratis y de código abierto bajo la licencia MIT. Sin anuncios y sin rastreo.",
      metaPrivacy: "Brutalist Apps no recopila datos. Las aplicaciones no tienen anuncios, ni rastreo, ni uso de red.",
      privacyTitle: "Política de privacidad | Brutalist Apps",
      appBooks: "Libros",
      appCalculator: "Calculadora",
      appCalendar: "Calendario",
      appCamera: "Cámara",
      appClock: "Reloj",
      appFiles: "Archivos",
      appGallery: "Galería",
      appGames: "Juegos",
      appHome: "Inicio",
      appKeyboard: "Teclado",
      appMusic: "Música",
      appNotes: "Notas",
      appPaint: "Paint",
      appRecorder: "Grabadora",
      appCinema: "Cine",
      appMaps: "Mapas",
    },
    "pt-BR": {
      skip: "Pular para o conteúdo",
      theme: "Tema",
      language: "Idioma",
      portfolioHome: "Portfólio",
      role: "Profissional de cibersegurança | Fundador de Brutalist Apps.",
      roleCyber: "Profissional de cibersegurança,",
      roleApps: "fundador de Brutalist Apps.",
      projects: "Projetos",
      links: "Links",
      visit: "Visitar",
      suiteTagline: "Uma suíte de aplicativos mínimos para computador e celular.",
      suiteLicense: "Grátis e de código aberto sob a licença MIT. Sem anúncios e sem rastreamento.",
      apps: "APLICATIVOS",
      by: "por",
      privacy: "Política de privacidade",
      comingSoon: "Em breve",
      close: "Fechar",
      placeholder: "Provisório",
      screenshot: "CAPTURA {n}",
      white: "Branco",
      black: "Preto",
      shotAria: "{name}, captura provisória {n}",
      previous: "Anterior",
      next: "Próxima",
      shotsLabel: "Capturas",
      shotOf: "{n} de {total}",
      shotAltDesktopLight: "{name}, computador, claro",
      shotAltDesktopDark: "{name}, computador, escuro",
      shotAltMobileLight: "{name}, celular, claro",
      shotAltMobileDark: "{name}, celular, escuro",
      phDesktopLight: "Computador claro",
      phDesktopDark: "Computador escuro",
      phMobileLight: "Celular claro",
      phMobileDark: "Celular escuro",
      data: "Dados",
      dataBody: "Brutalist Apps não coleta dados.",
      ads: "Anúncios e rastreamento",
      adsBody: "Os aplicativos não têm anúncios nem rastreamento.",
      network: "Rede",
      networkBody: "Os aplicativos não usam a rede.",
      permissions: "Permissões",
      permissionsBody: "As permissões são usadas somente para os recursos informados.",
      contact: "Contato",
      metaPortfolio: "Profissional de cibersegurança | Fundador de Brutalist Apps.",
      metaApps: "Uma suíte de aplicativos mínimos para desktop e celular. Grátis e de código aberto sob a licença MIT. Sem anúncios e sem rastreamento.",
      metaPrivacy: "Brutalist Apps não coleta dados. Os aplicativos não têm anúncios, nem rastreamento, nem uso de rede.",
      privacyTitle: "Política de privacidade | Brutalist Apps",
      appBooks: "Livros",
      appCalculator: "Calculadora",
      appCalendar: "Calendário",
      appCamera: "Câmera",
      appClock: "Relógio",
      appFiles: "Arquivos",
      appGallery: "Galeria",
      appGames: "Jogos",
      appHome: "Início",
      appKeyboard: "Teclado",
      appMusic: "Música",
      appNotes: "Notas",
      appPaint: "Paint",
      appRecorder: "Gravador",
      appCinema: "Cinema",
      appMaps: "Mapas",
    },
    "pt-PT": {
      skip: "Saltar para o conteúdo",
      theme: "Tema",
      language: "Idioma",
      portfolioHome: "Portefólio",
      role: "Profissional de cibersegurança | Fundador de Brutalist Apps.",
      roleCyber: "Profissional de cibersegurança,",
      roleApps: "fundador de Brutalist Apps.",
      projects: "Projetos",
      links: "Ligações",
      visit: "Visitar",
      suiteTagline: "Uma suite de aplicações mínimas para computador e telemóvel.",
      suiteLicense: "Gratuita e de código aberto ao abrigo da licença MIT. Sem anúncios e sem rastreio.",
      apps: "APLICAÇÕES",
      by: "por",
      privacy: "Política de privacidade",
      comingSoon: "Brevemente",
      close: "Fechar",
      placeholder: "Provisório",
      screenshot: "CAPTURA {n}",
      white: "Branco",
      black: "Preto",
      shotAria: "{name}, captura provisória {n}",
      previous: "Anterior",
      next: "Seguinte",
      shotsLabel: "Capturas",
      shotOf: "{n} de {total}",
      shotAltDesktopLight: "{name}, computador, claro",
      shotAltDesktopDark: "{name}, computador, escuro",
      shotAltMobileLight: "{name}, telemóvel, claro",
      shotAltMobileDark: "{name}, telemóvel, escuro",
      phDesktopLight: "Computador claro",
      phDesktopDark: "Computador escuro",
      phMobileLight: "Telemóvel claro",
      phMobileDark: "Telemóvel escuro",
      data: "Dados",
      dataBody: "Brutalist Apps não recolhe dados.",
      ads: "Anúncios e rastreio",
      adsBody: "As aplicações não têm anúncios nem rastreio.",
      network: "Rede",
      networkBody: "As aplicações não utilizam a rede.",
      permissions: "Permissões",
      permissionsBody: "As permissões são utilizadas apenas para as funcionalidades indicadas.",
      contact: "Contacto",
      metaPortfolio: "Profissional de cibersegurança | Fundador de Brutalist Apps.",
      metaApps: "Uma suite de aplicações mínimas para computador e telemóvel. Gratuita e de código aberto ao abrigo da licença MIT. Sem anúncios e sem rastreio.",
      metaPrivacy: "Brutalist Apps não recolhe dados. As aplicações não têm anúncios, nem rastreio, nem utilização de rede.",
      privacyTitle: "Política de privacidade | Brutalist Apps",
      appBooks: "Livros",
      appCalculator: "Calculadora",
      appCalendar: "Calendário",
      appCamera: "Câmara",
      appClock: "Relógio",
      appFiles: "Ficheiros",
      appGallery: "Galeria",
      appGames: "Jogos",
      appHome: "Início",
      appKeyboard: "Teclado",
      appMusic: "Música",
      appNotes: "Notas",
      appPaint: "Paint",
      appRecorder: "Gravador",
      appCinema: "Cinema",
      appMaps: "Mapas",
    },
    fr: {
      skip: "Aller au contenu",
      theme: "Thème",
      language: "Langue",
      portfolioHome: "Portfolio",
      role: "Professionnel de la cybersécurité | Fondateur de Brutalist Apps.",
      roleCyber: "Professionnel de la cybersécurité,",
      roleApps: "fondateur de Brutalist Apps.",
      projects: "Projets",
      links: "Liens",
      visit: "Visiter",
      suiteTagline: "Une suite d'applications minimales pour ordinateur et mobile.",
      suiteLicense: "Gratuit et open source sous la licence MIT. Sans publicité et sans traçage.",
      apps: "APPLICATIONS",
      by: "par",
      privacy: "Politique de confidentialité",
      comingSoon: "Bientôt",
      close: "Fermer",
      placeholder: "Provisoire",
      screenshot: "CAPTURE {n}",
      white: "Blanc",
      black: "Noir",
      shotAria: "{name}, capture provisoire {n}",
      previous: "Précédent",
      next: "Suivant",
      shotsLabel: "Captures",
      shotOf: "{n} sur {total}",
      shotAltDesktopLight: "{name}, ordinateur, clair",
      shotAltDesktopDark: "{name}, ordinateur, sombre",
      shotAltMobileLight: "{name}, mobile, clair",
      shotAltMobileDark: "{name}, mobile, sombre",
      phDesktopLight: "Ordinateur clair",
      phDesktopDark: "Ordinateur sombre",
      phMobileLight: "Mobile clair",
      phMobileDark: "Mobile sombre",
      data: "Données",
      dataBody: "Brutalist Apps ne collecte aucune donnée.",
      ads: "Publicité et traçage",
      adsBody: "Les applications n'ont ni publicité ni traçage.",
      network: "Réseau",
      networkBody: "Les applications n'utilisent pas le réseau.",
      permissions: "Autorisations",
      permissionsBody: "Les autorisations servent uniquement aux fonctions indiquées.",
      contact: "Contact",
      metaPortfolio: "Professionnel de la cybersécurité | Fondateur de Brutalist Apps.",
      metaApps: "Une suite d'applications minimales pour ordinateur et mobile. Gratuit et open source sous la licence MIT. Sans publicité et sans traçage.",
      metaPrivacy: "Brutalist Apps ne collecte aucune donnée. Les applications n'ont ni publicité, ni traçage, ni usage du réseau.",
      privacyTitle: "Politique de confidentialité | Brutalist Apps",
      appBooks: "Livres",
      appCalculator: "Calculatrice",
      appCalendar: "Calendrier",
      appCamera: "Appareil Photo",
      appClock: "Horloge",
      appFiles: "Fichiers",
      appGallery: "Galerie",
      appGames: "Jeux",
      appHome: "Accueil",
      appKeyboard: "Clavier",
      appMusic: "Musique",
      appNotes: "Notes",
      appPaint: "Paint",
      appRecorder: "Enregistreur",
      appCinema: "Cinéma",
      appMaps: "Cartes",
    },
    de: {
      skip: "Zum Inhalt springen",
      theme: "Thema",
      language: "Sprache",
      portfolioHome: "Portfolio",
      role: "Cybersicherheits-Fachkraft | Gründer von Brutalist Apps.",
      roleCyber: "Cybersicherheits-Fachkraft,",
      roleApps: "Gründer von Brutalist Apps.",
      projects: "Projekte",
      links: "Links",
      visit: "Besuchen",
      suiteTagline: "Eine Suite minimaler Apps für Desktop und Mobilgeräte.",
      suiteLicense: "Kostenlos und Open Source unter der MIT-Lizenz. Keine Werbung und kein Tracking.",
      apps: "APPS",
      by: "von",
      privacy: "Datenschutzerklärung",
      comingSoon: "Demnächst",
      close: "Schließen",
      placeholder: "Platzhalter",
      screenshot: "AUFNAHME {n}",
      white: "Weiß",
      black: "Schwarz",
      shotAria: "{name}, Platzhalter-Aufnahme {n}",
      previous: "Zurück",
      next: "Weiter",
      shotsLabel: "Aufnahmen",
      shotOf: "{n} von {total}",
      shotAltDesktopLight: "{name}, Desktop, hell",
      shotAltDesktopDark: "{name}, Desktop, dunkel",
      shotAltMobileLight: "{name}, Mobilgerät, hell",
      shotAltMobileDark: "{name}, Mobilgerät, dunkel",
      phDesktopLight: "Desktop hell",
      phDesktopDark: "Desktop dunkel",
      phMobileLight: "Mobilgerät hell",
      phMobileDark: "Mobilgerät dunkel",
      data: "Daten",
      dataBody: "Brutalist Apps erhebt keine Daten.",
      ads: "Werbung und Tracking",
      adsBody: "Die Apps haben keine Werbung und kein Tracking.",
      network: "Netzwerk",
      networkBody: "Die Apps nutzen das Netzwerk nicht.",
      permissions: "Berechtigungen",
      permissionsBody: "Berechtigungen werden nur für die angegebenen Funktionen verwendet.",
      contact: "Kontakt",
      metaPortfolio: "Cybersicherheits-Fachkraft | Gründer von Brutalist Apps.",
      metaApps: "Eine Suite minimaler Apps für Desktop und Mobilgeräte. Kostenlos und Open Source unter der MIT-Lizenz. Keine Werbung und kein Tracking.",
      metaPrivacy: "Brutalist Apps erhebt keine Daten. Die Apps haben keine Werbung, kein Tracking und keine Netznutzung.",
      privacyTitle: "Datenschutzerklärung | Brutalist Apps",
      appBooks: "Bücher",
      appCalculator: "Taschenrechner",
      appCalendar: "Kalender",
      appCamera: "Kamera",
      appClock: "Uhr",
      appFiles: "Dateien",
      appGallery: "Galerie",
      appGames: "Spiele",
      appHome: "Startseite",
      appKeyboard: "Tastatur",
      appMusic: "Musik",
      appNotes: "Notizen",
      appPaint: "Paint",
      appRecorder: "Rekorder",
      appCinema: "Kino",
      appMaps: "Karten",
    },
    it: {
      skip: "Vai al contenuto",
      theme: "Tema",
      language: "Lingua",
      portfolioHome: "Portfolio",
      role: "Professionista della cybersicurezza | Fondatore di Brutalist Apps.",
      roleCyber: "Professionista della cybersicurezza,",
      roleApps: "fondatore di Brutalist Apps.",
      projects: "Progetti",
      links: "Collegamenti",
      visit: "Visita",
      suiteTagline: "Una suite di app minimali per desktop e mobile.",
      suiteLicense: "Gratuita e open source sotto la licenza MIT. Senza pubblicità e senza tracciamento.",
      apps: "APP",
      by: "di",
      privacy: "Informativa sulla privacy",
      comingSoon: "Prossimamente",
      close: "Chiudi",
      placeholder: "Segnaposto",
      screenshot: "SCHERMATA {n}",
      white: "Bianco",
      black: "Nero",
      shotAria: "{name}, schermata segnaposto {n}",
      previous: "Precedente",
      next: "Successiva",
      shotsLabel: "Schermate",
      shotOf: "{n} di {total}",
      shotAltDesktopLight: "{name}, desktop, chiaro",
      shotAltDesktopDark: "{name}, desktop, scuro",
      shotAltMobileLight: "{name}, mobile, chiaro",
      shotAltMobileDark: "{name}, mobile, scuro",
      phDesktopLight: "Desktop chiaro",
      phDesktopDark: "Desktop scuro",
      phMobileLight: "Mobile chiaro",
      phMobileDark: "Mobile scuro",
      data: "Dati",
      dataBody: "Brutalist Apps non raccoglie dati.",
      ads: "Pubblicità e tracciamento",
      adsBody: "Le app non hanno pubblicità né tracciamento.",
      network: "Rete",
      networkBody: "Le app non usano la rete.",
      permissions: "Permessi",
      permissionsBody: "I permessi servono solo alle funzioni indicate.",
      contact: "Contatto",
      metaPortfolio: "Professionista della cybersicurezza | Fondatore di Brutalist Apps.",
      metaApps: "Una suite di app minimali per computer e dispositivi mobili. Gratuita e open source sotto la licenza MIT. Senza pubblicità e senza tracciamento.",
      metaPrivacy: "Brutalist Apps non raccoglie dati. Le app non hanno pubblicità, né tracciamento, né uso della rete.",
      privacyTitle: "Informativa sulla privacy | Brutalist Apps",
      appBooks: "Libri",
      appCalculator: "Calcolatrice",
      appCalendar: "Calendario",
      appCamera: "Fotocamera",
      appClock: "Orologio",
      appFiles: "File",
      appGallery: "Galleria",
      appGames: "Giochi",
      appHome: "Inizio",
      appKeyboard: "Tastiera",
      appMusic: "Musica",
      appNotes: "Note",
      appPaint: "Paint",
      appRecorder: "Registratore",
      appCinema: "Cinema",
      appMaps: "Mappe",
    
    }
  };

  function allowed(code) {
    return ORDER.indexOf(code) !== -1;
  }

  function detect() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (allowed(saved)) return saved;
    var nav = (navigator.language || "en").toLowerCase();
    if (nav === "pt-pt" || nav.indexOf("pt-pt") === 0) return "pt-PT";
    if (nav === "pt" || nav.indexOf("pt-") === 0) return "pt-BR";
    var primary = nav.split("-")[0];
    if (primary === "en" || primary === "es" || primary === "fr" || primary === "de" || primary === "it") return primary;
    return "en";
  }

  var current = detect();

  function fill(str, vars) {
    if (!vars) return str;
    return str.replace(/\{(\w+)\}/g, function (_, name) {
      return vars[name] == null ? "" : String(vars[name]);
    });
  }

  function t(key, vars) {
    var table = DICT[current] || DICT.en;
    var str = table[key] || DICT.en[key] || key;
    return fill(str, vars);
  }

  function setMeta(name, attr, value) {
    var el = document.querySelector("meta[" + attr + "=\"" + name + "\"]");
    if (el) el.setAttribute("content", value);
  }

  function apply(lang, persist) {
    if (!allowed(lang)) lang = "en";
    current = lang;
    document.documentElement.lang = HTML[lang];
    document.documentElement.setAttribute("data-lang", lang);
    if (persist) {
      try { localStorage.setItem(KEY, lang); } catch (e) {}
    }
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      el.textContent = value;
      if (el.hasAttribute("data-text")) el.setAttribute("data-text", value);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });
    var page = document.body && document.body.getAttribute("data-i18n-page");
    if (page === "portfolio") {
      setMeta("description", "name", t("metaPortfolio"));
      setMeta("og:description", "property", t("metaPortfolio"));
      setMeta("twitter:description", "name", t("metaPortfolio"));
    } else if (page === "apps") {
      setMeta("description", "name", t("metaApps"));
      setMeta("og:description", "property", t("metaApps"));
      setMeta("twitter:description", "name", t("metaApps"));
    } else if (page === "privacy") {
      document.title = t("privacyTitle");
      setMeta("og:title", "property", t("privacyTitle"));
      setMeta("twitter:title", "name", t("privacyTitle"));
      setMeta("description", "name", t("metaPrivacy"));
      setMeta("og:description", "property", t("metaPrivacy"));
      setMeta("twitter:description", "name", t("metaPrivacy"));
    }
    var currentLabel = document.getElementById("lang-current");
    if (currentLabel) currentLabel.textContent = LABEL[lang];
    document.querySelectorAll(".lang-menu button").forEach(function (btn) {
      var on = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-current", on ? "true" : "false");
    });
    document.documentElement.dispatchEvent(new CustomEvent("lrpsec-lang", { detail: { lang: lang } }));
  }

  function closeMenu() {
    var menu = document.getElementById("lang-menu");
    var toggle = document.getElementById("lang-toggle");
    if (menu) menu.hidden = true;
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function buildMenu() {
    var menu = document.getElementById("lang-menu");
    var toggle = document.getElementById("lang-toggle");
    if (!menu || !toggle) return;
    menu.innerHTML = "";
    ORDER.forEach(function (code) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-lang", code);
      btn.textContent = NAME[code];
      btn.addEventListener("click", function () {
        apply(code, true);
        closeMenu();
        toggle.focus();
      });
      li.appendChild(btn);
      menu.appendChild(li);
    });
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!menu.hidden && !menu.parentNode.contains(e.target)) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  window.lrpsecT = t;
  window.lrpsecLang = function () { return current; };
  buildMenu();
  apply(current, false);
})();
