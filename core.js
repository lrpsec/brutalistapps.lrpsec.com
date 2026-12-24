/* Shared behaviour: theme, language, device previews, links. */
(function () {
  var D = window.BS_DATA;
  var THEME_KEY = "lrpsec-theme";
  var LANG_KEY = "lrpsec-lang";
  var ORDER = ["de", "en", "es", "fr", "it", "pt-BR", "pt-PT"];
  var LABEL = { de: "DE", en: "EN", es: "ES", fr: "FR", it: "IT", "pt-BR": "PT-BR", "pt-PT": "PT-PT" };
  var NAME = { de: "Deutsch", en: "English", es: "Español", fr: "Français", it: "Italiano", "pt-BR": "Português (Brasil)", "pt-PT": "Português (Portugal)" };
  var root = document.documentElement;
  var BASE = document.body.getAttribute("data-base") || "";
  var PAGE = document.body.getAttribute("data-page") || "home";

  var GH = "https://github.com/lrpsec/brutalistsuite";
  var RELEASES = "https://github.com/lrpsec/brutalistsuite/releases";

  function ls(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function lsSet(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }

  /* ---------- language ---------- */
  function detectLang() {
    var saved = ls(LANG_KEY);
    if (ORDER.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("pt-pt") === 0) return "pt-PT";
    if (nav === "pt" || nav.indexOf("pt-") === 0) return "pt-BR";
    var p = nav.split("-")[0];
    return ["en", "es", "fr", "de", "it"].indexOf(p) !== -1 ? p : "en";
  }
  var lang = detectLang();
  function t(key, vars) {
    var row = D.UI[key];
    var s = row ? row[ORDER.indexOf(lang)] : key;
    if (s == null && row) s = row[1];
    if (vars) s = String(s).replace(/\{(\w+)\}/g, function (_, n) { return vars[n] == null ? "" : String(vars[n]); });
    return s;
  }
  function pick(table) { return table[ORDER.indexOf(lang)] || table[1]; }
  function appName(id) { return pick(D.NAMES[id]); }
  function appCat(id) { return pick(D.CATS[D.APP_CAT[id]]); }
  function appBlurb(id) { return pick(D.BLURB[id]); }
  function appFeatures(id) { return D.FEATURES[id][lang] || D.FEATURES[id].en; }

  /* ---------- theme ---------- */
  function detectTheme() {
    var saved = ls(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  var theme = root.getAttribute("data-theme") || detectTheme();
  var tone = function () { return theme; };

  function applyTheme(next, persist) {
    theme = next === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", theme);
    if (persist) lsSet(THEME_KEY, theme);
    var meta = document.getElementById("theme-color");
    if (meta) meta.setAttribute("content", theme === "dark" ? (document.body.getAttribute("data-dark-color") || "#000000") : (document.body.getAttribute("data-light-color") || "#ffffff"));
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      b.setAttribute("aria-label", t("theme") + ": " + (theme === "dark" ? t("dark") : t("light")));
      b.setAttribute("title", theme === "dark" ? t("themeLight") : t("themeDark"));
      var l = b.querySelector("[data-theme-label]");
      if (l) l.textContent = theme === "dark" ? t("dark") : t("light");
    });
    updateShots();
    document.dispatchEvent(new CustomEvent("bs-theme", { detail: { theme: theme } }));
  }

  function icon(id) {
    return '<svg class="app-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" focusable="false">' + (D.ICONS[id] || "") + "</svg>";
  }

  /* ---------- mock devices (empty laptop & smartphone frames, no screenshots) ---------- */
  function shotUrl(kind) {
    return BASE + "assets/devices/empty-" + kind + "-" + tone() + ".png";
  }
  function device(id, kind) {
    var plat = kind === "desktop" ? t("windows") : t("android");
    var name = appName(id);
    var label = esc(name + " \u00b7 " + plat);
    if (kind === "desktop") {
      return '<div class="device laptop" role="img" aria-label="' + label + '"><div class="laptop-lid"><span class="laptop-cam" aria-hidden="true"></span><div class="laptop-screen" aria-hidden="true"></div></div><div class="laptop-base" aria-hidden="true"><span></span></div></div>';
    }
    return '<div class="device phone" role="img" aria-label="' + label + '">' +
      '<span class="phone-key phone-key-vol" aria-hidden="true"></span><span class="phone-key phone-key-power" aria-hidden="true"></span>' +
      '<div class="phone-screen" aria-hidden="true">' +
        '<div class="phone-status">' +
          '<span class="phone-time">9:41</span>' +
          '<span class="phone-cam"></span>' +
          '<span class="phone-sys">' +
            '<svg viewBox="0 0 14 12" class="phone-sig"><rect x="0" y="8.5" width="2.4" height="3.5"/><rect x="3.8" y="6" width="2.4" height="6"/><rect x="7.6" y="3" width="2.4" height="9"/><rect x="11.4" y="0" width="2.4" height="12"/></svg>' +
            '<svg viewBox="0 0 16 12" class="phone-wifi"><path d="M8 11.2 0.6 3.9a10.5 10.5 0 0 1 14.8 0Z"/></svg>' +
            '<svg viewBox="0 0 24 12" class="phone-batt"><rect x="0.6" y="0.6" width="20" height="10.8" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="3" y="3" width="12" height="6"/><rect x="21.6" y="4" width="2" height="4"/></svg>' +
          '</span>' +
        '</div>' +
        '<span class="phone-gesture"></span>' +
      '</div>' +
    '</div>';
  }
  function updateShots() {}

  function appById(id) { for (var i = 0; i < D.APPS.length; i++) if (D.APPS[i].id === id) return D.APPS[i]; return null; }
  function kindFor(app, platform) {
    if (platform === "windows") return app.win ? "desktop" : "mobile";
    return app.and ? "mobile" : "desktop";
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function downloads(app, cls) {
    var h = '<div class="downloads ' + (cls || "") + '">';
    if (app.win) h += '<a class="btn btn-fill" href="' + RELEASES + '" target="_blank" rel="noopener" data-t="windowsDownload"></a>';
    if (app.and) h += '<a class="btn ' + (app.win ? "" : "btn-fill") + '" href="' + RELEASES + '" target="_blank" rel="noopener" data-t="androidApk"></a>';
    h += '<a class="btn" href="' + GH + '" target="_blank" rel="noopener" data-t="source"></a>';
    return h + "</div>";
  }

  /* ---------- text ---------- */
  function applyLang(next, persist) {
    if (ORDER.indexOf(next) === -1) next = "en";
    lang = next;
    if (persist) lsSet(LANG_KEY, lang);
    root.lang = lang;
    root.setAttribute("data-lang", lang);
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    document.querySelectorAll("[data-t-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-t-aria"))); });
    document.querySelectorAll("[data-app-name]").forEach(function (el) { el.textContent = appName(el.getAttribute("data-app-name")); });
    var n = D.APPS.length;
    document.querySelectorAll("[data-t-n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t-n"), { n: n }); });
    var cur = document.getElementById("lang-current");
    if (cur) cur.textContent = LABEL[lang];
    document.querySelectorAll("#lang-menu [data-lang]").forEach(function (b) { b.setAttribute("aria-current", b.getAttribute("data-lang") === lang ? "true" : "false"); });
    if (PAGE === "privacy") {
      document.title = t("privacyTitle");
      var md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", t("metaPrivacy"));
    } else {
      var m2 = document.querySelector('meta[name="description"]');
      if (m2) m2.setAttribute("content", t("metaApps"));
    }
    applyTheme(theme, false);
    document.dispatchEvent(new CustomEvent("bs-lang", { detail: { lang: lang } }));
  }

  function buildLangMenu() {
    var menu = document.getElementById("lang-menu");
    var toggle = document.getElementById("lang-toggle");
    if (!menu || !toggle) return;
    menu.innerHTML = "";
    ORDER.forEach(function (code) {
      var li = document.createElement("li");
      li.setAttribute("role", "none");
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "menuitem");
      b.setAttribute("data-lang", code);
      b.setAttribute("lang", code);
      b.textContent = NAME[code];
      b.addEventListener("click", function () { applyLang(code, true); close(); toggle.focus(); });
      li.appendChild(b);
      menu.appendChild(li);
    });
    function close() { menu.hidden = true; toggle.setAttribute("aria-expanded", "false"); }
    function open() {
      menu.hidden = false; toggle.setAttribute("aria-expanded", "true");
      var on = menu.querySelector('[aria-current="true"]') || menu.querySelector("button");
      if (on) on.focus();
    }
    toggle.addEventListener("click", function (e) { e.stopPropagation(); if (menu.hidden) open(); else close(); });
    document.addEventListener("click", function (e) { if (!menu.hidden && !menu.parentNode.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { close(); toggle.focus(); } });
    menu.addEventListener("keydown", function (e) {
      var items = Array.prototype.slice.call(menu.querySelectorAll("button"));
      var i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });
  }

  window.BS = {
    D: D, t: t, appName: appName, appCat: appCat, appBlurb: appBlurb, appFeatures: appFeatures,
    icon: icon, device: device, appById: appById, kindFor: kindFor, pad: pad, esc: esc, downloads: downloads,
    updateShots: updateShots, GH: GH, RELEASES: RELEASES, BASE: BASE,
    lang: function () { return lang; }, theme: function () { return theme; }, tone: tone
  };

  buildLangMenu();
  document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
    b.addEventListener("click", function () { applyTheme(theme === "dark" ? "light" : "dark", true); });
  });
  if (!ls(THEME_KEY) && window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function (e) { if (!ls(THEME_KEY)) applyTheme(e.matches ? "dark" : "light", false); };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
  }
  applyLang(lang, false);
})();
