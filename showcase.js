(function () {
  var OUTLINKS = {
    itch: {
      href: "https://lrpsec.itch.io/brutalist-apps",
      enabled: false,
      label: "itch.io"
    },
    play: {
      href: "",
      enabled: false,
      label: "Google Play"
    },
    apple: {
      href: "",
      enabled: false,
      label: "App Store"
    },
    github: {
      href: "https://github.com/lrpsec/brutalist-apps",
      enabled: true,
      label: "GitHub",
      handle: "Source"
    }
  };

  var ORDER = ["itch", "play", "apple", "github"];

  var ICONS = {
    itch: '<svg class="link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.07 2.41 2.4 2.41 1.328 0 2.362-1.102 2.362-2.41 0 1.308 1.137 2.41 2.466 2.41h.024c1.33 0 2.466-1.102 2.466-2.41 0 1.308 1.034 2.41 2.363 2.41 1.33 0 2.4-1.102 2.4-2.41 0 1.308 1.106 2.41 2.435 2.41C22.78 8.43 24 7.282 24 5.98V4.95c-.02-.62-2.082-2.99-3.13-3.612-3.253-.114-5.508-.134-8.87-.133-3.362 0-7.945.053-8.87.133zm6.376 6.477a2.74 2.74 0 0 1-.468.602c-.5.49-1.19.795-1.947.795a2.786 2.786 0 0 1-1.95-.795c-.182-.178-.32-.37-.446-.59-.127.222-.303.412-.486.59a2.788 2.788 0 0 1-1.95.795c-.092 0-.187-.025-.264-.052-.107 1.113-.152 2.176-.168 2.95v.005l-.006 1.167c.02 2.334-.23 7.564 1.03 8.85 1.952.454 5.545.662 9.15.663 3.605 0 7.198-.21 9.15-.664 1.26-1.284 1.01-6.514 1.03-8.848l-.006-1.167v-.004c-.016-.775-.06-1.838-.168-2.95-.077.026-.172.052-.263.052a2.788 2.788 0 0 1-1.95-.795c-.184-.178-.36-.368-.486-.59-.127.22-.265.412-.447.59a2.786 2.786 0 0 1-1.95.794c-.76 0-1.446-.303-1.948-.793a2.74 2.74 0 0 1-.468-.602 2.738 2.738 0 0 1-.463.602 2.787 2.787 0 0 1-1.95.794h-.16a2.787 2.787 0 0 1-1.95-.793 2.738 2.738 0 0 1-.464-.602zm-2.004 2.59v.002c.795.002 1.5 0 2.373.953.687-.072 1.406-.108 2.125-.107.72 0 1.438.035 2.125.107.873-.953 1.578-.95 2.372-.953.376 0 1.876 0 2.92 2.934l1.123 4.028c.832 2.995-.266 3.068-1.636 3.07-2.03-.075-3.156-1.55-3.156-3.025-1.124.184-2.436.276-3.748.277-1.312 0-2.624-.093-3.748-.277 0 1.475-1.125 2.95-3.156 3.026-1.37-.004-2.468-.077-1.636-3.072l1.122-4.027c1.045-2.934 2.545-2.934 2.92-2.934zM12 12.714c-.002.002-2.14 1.964-2.523 2.662l1.4-.056v1.22c0 .056.56.033 1.123.007.562.026 1.124.05 1.124-.008v-1.22l1.4.055C14.138 14.677 12 12.713 12 12.713z"/></svg>',
    play: '<svg class="link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>',
    apple: '<svg class="link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>',
    github: '<svg class="link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'
  };

  function renderOutlinks() {
    var mount = document.getElementById("hero-outlinks");
    if (!mount) return;
    mount.innerHTML = "";
    ORDER.forEach(function (key) {
      var item = OUTLINKS[key];
      if (!item) return;
      var live = !!(item.enabled && item.href);
      var soon = window.lrpsecT ? window.lrpsecT("comingSoon") : "Coming soon";
      var handle = live ? (item.handle || "") : soon;
      var inner =
        (ICONS[key] || "") +
        '<span class="link-copy"><span class="link-label">' + item.label + "</span>" +
        (handle ? ' <span class="link-handle">' + handle + "</span>" : "") +
        "</span>";
      var el;
      if (live) {
        el = document.createElement("a");
        el.className = "hero-link glitch-target";
        el.href = item.href;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.innerHTML = '<span class="glitch-fx">' + inner + "</span>";
      } else {
        el = document.createElement("button");
        el.type = "button";
        el.className = "hero-link";
        el.disabled = true;
        el.setAttribute("aria-disabled", "true");
        el.setAttribute("aria-label", item.label + ", " + soon);
        el.innerHTML = inner;
      }
      mount.appendChild(el);
    });
  }

  renderOutlinks();

  var APPS = window.BRUTALIST_APPS || [];
  var ALIASES = {
    alarms: "clock",
    alarm: "clock",
    explorer: "files",
    launcher: "games",
    note: "notes",
    player: "music",
    reader: "books",
    "book-reader": "books",
    "file-manager": "files",
    "game-launcher": "games",
    "music-player": "music"
  };
  var grid = document.getElementById("apps-grid");
  var panel = document.getElementById("app-panel");
  if (!grid || !panel || !APPS.length) return;

  function appName(app) {
    if (window.lrpsecT && app.nameKey) return window.lrpsecT(app.nameKey);
    return app.name;
  }

  function resolveId(id) {
    id = (id || "").toLowerCase();
    return ALIASES[id] || id;
  }

  var lastButton = null;

  function themeName() {
    return document.documentElement.getAttribute("data-theme") === "BLACK" ? "BLACK" : "WHITE";
  }

  function copyKey(app, prefix) {
    if (app.nameKey && app.nameKey.indexOf("app") === 0) return prefix + app.nameKey.slice(3);
    return prefix + app.id.charAt(0).toUpperCase() + app.id.slice(1);
  }

  function appCopy(app, prefix) {
    var key = copyKey(app, prefix);
    return window.lrpsecT ? window.lrpsecT(key) : key;
  }

  function escapeHtml(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderFaq() {
    var el = document.getElementById("faq-a8b");
    if (!el || !window.lrpsecT) return;
    var itch = '<a href="https://lrpsec.itch.io/brutalist-apps">itch.io</a>';
    el.innerHTML = escapeHtml(window.lrpsecT("faqA8b")).replace("{itch}", itch);
  }

  function byId(id) {
    for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id) return APPS[i];
    return null;
  }

  function indexOf(id) {
    for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id) return i;
    return -1;
  }

  function iconUrl(id) {
    return "/icons/" + id + ".svg" + (id === "maps" ? "?v=10" : "?v=9");
  }

  function updateThemeLabels() {
    var word = themeName();
    panel.querySelectorAll(".shot-ph-theme").forEach(function (el) {
      el.textContent = word;
    });
  }

  document.documentElement.addEventListener("lrpsec-theme", function () {
    updateThemeLabels();
    preloadPanelShots().then(function () {
      var open = panel.getAttribute("data-open");
      if (open && byId(open)) renderShots(byId(open));
      if (lightbox && !lightbox.hidden) showLightboxShot();
    });
  });

  function soonLabel() {
    return window.lrpsecT ? window.lrpsecT("comingSoon") : "Coming soon";
  }

  function refreshTiles() {
    grid.querySelectorAll(".app-tile").forEach(function (btn) {
      var app = byId(btn.getAttribute("data-app"));
      if (!app) return;
      var label = appName(app);
      var aria = app.comingSoon ? label + ", " + soonLabel() : label;
      btn.setAttribute("aria-label", aria);
      var nameNode = btn.querySelector(".app-tile-name");
      if (nameNode) nameNode.textContent = label;
      var soonNode = btn.querySelector(".app-tile-soon");
      if (soonNode) soonNode.textContent = soonLabel();
    });
  }

  APPS.forEach(function (app) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "app-tile glitch-target";
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("data-app", app.id);
    var label = appName(app);
    if (app.comingSoon) {
      btn.setAttribute("aria-disabled", "true");
      btn.setAttribute("aria-label", label + ", " + soonLabel());
    } else {
      btn.setAttribute("aria-label", label);
    }
    btn.innerHTML =
      '<span class="glitch-fx">' +
      '<span class="app-icon" style="--icon: url(' + iconUrl(app.id) + ')" aria-hidden="true"></span>' +
      '<span class="app-tile-label">' +
      '<span class="app-tile-name">' + label + "</span>" +
      (app.comingSoon ? '<span class="app-tile-soon">' + soonLabel() + "</span>" : "") +
      "</span></span>";
    btn.addEventListener("click", function () {
      if (app.comingSoon) return;
      openApp(app.id, true);
    });
    grid.appendChild(btn);
  });

  function tile(id) {
    return grid.querySelector('[data-app="' + id + '"]');
  }

  function shotsForTheme(app, dark) {
    var tone = dark ? "dark" : "light";
    var suf = dark ? "Dark" : "Light";
    var desktop = { file: "desktop-" + tone, row: "desktop", altKey: "shotAltDesktop" + suf, phKey: "phDesktop" + suf };
    var mobile = { file: "mobile-" + tone, row: "mobile", altKey: "shotAltMobile" + suf, phKey: "phMobile" + suf };
    var id = app && app.id;
    if (id === "games") return [desktop];
    if (id === "home" || id === "keyboard") return [mobile];
    return [desktop, mobile];
  }

  function shots(app) {
    return shotsForTheme(app, themeName() === "BLACK");
  }

  function shotPath(appId, shot) {
    var key = appId + "-" + shot.file;
    if (DEVICE_FILES[key]) return "assets/devices/" + DEVICE_FILES[key] + ".png?v=9";
    return "assets/devices/empty-" + shot.file + ".png?v=9";
  }

  var decodedImgs = Object.create(null);
  var decodeWait = Object.create(null);
  function loadDecoded(url) {
    if (decodedImgs[url]) return Promise.resolve(decodedImgs[url]);
    if (decodeWait[url]) return decodeWait[url];
    var im = new Image();
    im.alt = "";
    decodeWait[url] = new Promise(function (resolve, reject) {
      im.onload = function () {
        var p = im.decode ? im.decode() : Promise.resolve();
        p.then(function () {
          decodedImgs[url] = im;
          resolve(im);
        }, reject);
      };
      im.onerror = function () {
        delete decodeWait[url];
        reject(new Error("load failed"));
      };
      im.src = url;
    });
    return decodeWait[url];
  }

  var DEVICE_FILES = {
    "camera-desktop-dark": "empty-desktop-dark",
    "camera-desktop-light": "empty-desktop-light",
    "camera-mobile-dark": "empty-mobile-dark",
    "camera-mobile-light": "empty-mobile-light"
  };

  function isKnownMissingPanel(app, shot) {
    return false;
  }

  function alignPanelDevices() {
    var board = panel.querySelector(".shot-board");
    if (!board) return;
    var imgs = board.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].style.maxHeight = "";
      imgs[i].style.width = "";
      imgs[i].style.height = "";
    }
  }

  function allPreloadUrls() {
    var urls = [];
    var seen = Object.create(null);
    function add(url) {
      if (!url || seen[url]) return;
      seen[url] = 1;
      urls.push(url);
    }
    for (var i = 0; i < APPS.length; i++) {
      var app = APPS[i];
      add(iconUrl(app.id));
      var lists = shotsForTheme(app, false).concat(shotsForTheme(app, true));
      for (var j = 0; j < lists.length; j++) {
        if (!isKnownMissingPanel(app, lists[j])) add(shotPath(app.id, lists[j]));
      }
    }
    return urls;
  }

  function attachDecoded(el, src) {
    el.src = src;
    el.setAttribute("data-src", src);
    el.onerror = function () {
      el.classList.remove("is-ready");
      if (el.parentNode) {
        el.parentNode.classList.remove("has-img");
        el.parentNode.removeChild(el);
      }
    };
    if (decodedImgs[src]) {
      el.classList.add("is-ready");
      return Promise.resolve(el);
    }
    var p = el.decode ? el.decode() : Promise.resolve();
    return p.then(function () {
      el.classList.add("is-ready");
      return el;
    });
  }

  function preloadPanelShots() {
    return Promise.all(allPreloadUrls().map(function (url) {
      return loadDecoded(url).catch(function () { return null; });
    }));
  }

  function renderShots(app) {
    var board = panel.querySelector(".shot-board");
    if (!board) return;
    board.innerHTML = "";
    var tr = window.lrpsecT || function (key) { return key; };
    board.setAttribute("role", "group");
    board.setAttribute("aria-label", tr("shotsLabel"));
    board.classList.remove("shot-board-single", "shot-board-desktop", "shot-board-mobile");

    var desktopRow = document.createElement("div");
    desktopRow.className = "shot-row shot-row-desktop";
    var mobileRow = document.createElement("div");
    mobileRow.className = "shot-row shot-row-mobile";

    var list = shots(app);
    if (list.length === 1) {
      board.classList.add("shot-board-single");
      board.classList.add(list[0].row === "desktop" ? "shot-board-desktop" : "shot-board-mobile");
    }

    list.forEach(function (shot, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shot-btn shot-btn-" + shot.row;
      btn.setAttribute("data-shot-index", String(i));
      var alt = tr(shot.altKey, { name: appName(app) });
      btn.setAttribute("aria-label", alt);

      var frame = document.createElement("span");
      frame.className = "shot-frame shot-frame-" + shot.row;

      var ph = document.createElement("span");
      ph.className = "shot-ph";
      ph.innerHTML =
        '<span class="shot-ph-kicker">' + escapeHtml(tr("placeholder")) + "</span>" +
        '<span class="shot-ph-label">' + escapeHtml(tr(shot.phKey)) + "</span>";
      frame.appendChild(ph);
      btn.appendChild(frame);

      ph.hidden = true;
      if (isKnownMissingPanel(app, shot)) {
        ph.hidden = false;
        frame.classList.add("is-placeholder");
      } else {
        var url = shotPath(app.id, shot);
        loadDecoded(url).then(function () {
          if (!btn.isConnected) return;
          var img = document.createElement("img");
          img.alt = alt;
          frame.appendChild(img);
          return attachDecoded(img, url).then(function () {
            if (!btn.isConnected) return;
            frame.classList.add("has-img");
            frame.classList.remove("is-placeholder");
            ph.hidden = true;
            alignPanelDevices();
          });
        }).catch(function () {
          if (!btn.isConnected) return;
          if (ph.parentNode !== frame) frame.appendChild(ph);
          frame.classList.add("is-placeholder");
          frame.classList.remove("has-img");
          ph.hidden = false;
        });
      }

      btn.addEventListener("click", function () {
        openLightbox(app, i);
      });

      var item = document.createElement("div");
      item.className = "shot-item";
      item.appendChild(btn);
      (shot.row === "desktop" ? desktopRow : mobileRow).appendChild(item);
    });

    if (desktopRow.childNodes.length) board.appendChild(desktopRow);
    if (mobileRow.childNodes.length) board.appendChild(mobileRow);
  }

  function renderDescription(text, summaryEl, featEl) {
    summaryEl.innerHTML = "";
    if (featEl) {
      featEl.innerHTML = "";
      featEl.hidden = true;
    }
    var blocks = String(text || "").split(/\n\n+/);
    var i, j, block, lines, paraLines, items, p, li, line;
    for (i = 0; i < blocks.length; i++) {
      block = blocks[i].trim();
      if (!block) continue;
      lines = block.split("\n");
      paraLines = [];
      items = [];
      for (j = 0; j < lines.length; j++) {
        line = lines[j].trim();
        if (!line) continue;
        if (/^-\s+/.test(line)) items.push(line.replace(/^-\s+/, ""));
        else paraLines.push(line);
      }
      if (paraLines.length) {
        p = document.createElement("p");
        p.textContent = paraLines.join(" ");
        summaryEl.appendChild(p);
      }
      if (items.length && featEl) {
        for (j = 0; j < items.length; j++) {
          li = document.createElement("li");
          li.textContent = items[j];
          featEl.appendChild(li);
        }
        featEl.hidden = false;
      }
    }
  }

  function renderPanel(app) {
    panel.querySelector(".panel-name").textContent = appName(app);
    var blurbP = panel.querySelector(".panel-blurb");
    if (blurbP) blurbP.textContent = appCopy(app, "blurb");
    var feat = panel.querySelector(".panel-features");
    renderDescription(appCopy(app, "desc"), panel.querySelector(".panel-summary"), feat);
    renderShots(app);
  }

  var lightbox = document.getElementById("shot-lightbox");
  var lbClose = lightbox ? lightbox.querySelector(".shot-lb-close") : null;
  var lbPrev = lightbox ? lightbox.querySelector(".shot-lb-prev") : null;
  var lbNext = lightbox ? lightbox.querySelector(".shot-lb-next") : null;
  var lbImg = lightbox ? lightbox.querySelector(".shot-lb-img") : null;
  var lbPh = lightbox ? lightbox.querySelector(".shot-lb-ph") : null;
  var lbStatus = lightbox ? lightbox.querySelector(".shot-lb-status") : null;
  var lbState = { app: null, index: 0, lastFocus: null, token: 0, ptrX: 0, ptrY: 0, ptrDown: false };
  var lbZoom = {
    scale: 1,
    x: 0,
    y: 0,
    pointers: Object.create(null),
    pinch: null,
    pan: null,
    moved: false,
    lastTap: 0,
    lastTapX: 0,
    lastTapY: 0
  };

  function lbPointerCount() {
    var n = 0, id;
    for (id in lbZoom.pointers) n += 1;
    return n;
  }

  function lbPinchInfo() {
    var a = null, b = null, id;
    for (id in lbZoom.pointers) {
      if (!a) a = lbZoom.pointers[id];
      else if (!b) b = lbZoom.pointers[id];
    }
    if (!a || !b) return null;
    var dx = b.x - a.x;
    var dy = b.y - a.y;
    return { dist: Math.hypot(dx, dy) || 1, midX: (a.x + b.x) / 2, midY: (a.y + b.y) / 2 };
  }

  function clampLbPan() {
    if (!lbImg || lbImg.hidden || lbZoom.scale <= 1) {
      lbZoom.x = 0;
      lbZoom.y = 0;
      return;
    }
    var w = lbImg.offsetWidth;
    var h = lbImg.offsetHeight;
    if (!w || !h) return;
    var maxX = Math.max(0, (w * lbZoom.scale - window.innerWidth) / 2);
    var maxY = Math.max(0, (h * lbZoom.scale - window.innerHeight) / 2);
    lbZoom.x = Math.min(maxX, Math.max(-maxX, lbZoom.x));
    lbZoom.y = Math.min(maxY, Math.max(-maxY, lbZoom.y));
  }

  function syncLbCursor() {
    if (!lightbox) return;
    if (lbZoom.scale > 1) lightbox.classList.add("is-zoomed");
    else {
      lightbox.classList.remove("is-zoomed");
      lightbox.classList.remove("is-panning");
    }
  }

  function applyLbZoom() {
    if (!lbImg) return;
    if (lbZoom.scale <= 1) {
      lbZoom.scale = 1;
      lbZoom.x = 0;
      lbZoom.y = 0;
      lbImg.style.transform = "";
    } else {
      clampLbPan();
      lbImg.style.transform = "translate(" + lbZoom.x + "px, " + lbZoom.y + "px) scale(" + lbZoom.scale + ")";
    }
    syncLbCursor();
  }

  function resetLbZoom() {
    lbZoom.scale = 1;
    lbZoom.x = 0;
    lbZoom.y = 0;
    lbZoom.pointers = Object.create(null);
    lbZoom.pinch = null;
    lbZoom.pan = null;
    lbZoom.moved = false;
    lbZoom.lastTap = 0;
    applyLbZoom();
  }

  function startLbPinch() {
    var info = lbPinchInfo();
    if (!info || !lbImg) {
      lbZoom.pinch = null;
      return;
    }
    var rect = lbImg.getBoundingClientRect();
    lbZoom.pinch = {
      dist: info.dist,
      midX: info.midX,
      midY: info.midY,
      scale: lbZoom.scale,
      x: lbZoom.x,
      y: lbZoom.y,
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2
    };
    lbZoom.pan = null;
  }

  function lbZoomAt(clientX, clientY, next) {
    if (!lbImg || lbImg.hidden) return;
    next = Math.min(5, Math.max(1, next));
    var prev = lbZoom.scale;
    if (next === 1) {
      lbZoom.scale = 1;
      lbZoom.x = 0;
      lbZoom.y = 0;
      applyLbZoom();
      return;
    }
    if (next === prev) return;
    var rect = lbImg.getBoundingClientRect();
    var ratio = next / prev;
    var ox = clientX - (rect.left + rect.width / 2);
    var oy = clientY - (rect.top + rect.height / 2);
    lbZoom.x -= ox * (ratio - 1);
    lbZoom.y -= oy * (ratio - 1);
    lbZoom.scale = next;
    applyLbZoom();
  }

  function lbToggleZoom(clientX, clientY) {
    if (!lbImg || lbImg.hidden) return;
    if (lbZoom.scale > 1) {
      lbZoom.scale = 1;
      lbZoom.x = 0;
      lbZoom.y = 0;
      applyLbZoom();
    } else {
      lbZoomAt(clientX, clientY, 2);
    }
  }


  function lbTr(key, vars) {
    return (window.lrpsecT || function (k) { return k; })(key, vars);
  }

  function refreshLightboxChrome() {
    if (!lightbox) return;
    if (lbClose) lbClose.setAttribute("aria-label", lbTr("close"));
    if (lbPrev) lbPrev.setAttribute("aria-label", lbTr("previous"));
    if (lbNext) lbNext.setAttribute("aria-label", lbTr("next"));
    var many = !!(lbState.app && shots(lbState.app).length > 1);
    if (lbPrev) lbPrev.hidden = !many;
    if (lbNext) lbNext.hidden = !many;
  }

  function showLightboxShot() {
    if (!lightbox || !lbState.app) return;
    resetLbZoom();
    var list = shots(lbState.app);
    if (!list.length) return;
    lbState.index = (lbState.index + list.length) % list.length;
    var shot = list[lbState.index];
    var app = lbState.app;
    var alt = lbTr(shot.altKey, { name: appName(app) });
    lightbox.setAttribute("aria-label", alt);
    if (lbStatus) lbStatus.textContent = lbTr("shotOf", { n: String(lbState.index + 1), total: String(list.length) });
    if (lbPh) {
      lbPh.className = "shot-lb-ph shot-frame-" + shot.row;
      lbPh.hidden = false;
      var kicker = lbPh.querySelector(".shot-ph-kicker");
      var label = lbPh.querySelector(".shot-ph-label");
      if (kicker) kicker.textContent = lbTr("placeholder");
      if (label) label.textContent = lbTr(shot.phKey);
    }
    if (lbImg) {
      lbImg.hidden = true;
      lbImg.classList.remove("is-ready");
      lbImg.removeAttribute("src");
      lbImg.alt = alt;
    }
    var token = ++lbState.token;
    var url = shotPath(app.id, shot);
    if (isKnownMissingPanel(app, shot)) {
      if (lbPh) lbPh.hidden = false;
    } else {
      loadDecoded(url).then(function () {
        if (lbState.token !== token || !lbImg) return;
        lbImg.alt = alt;
        lbImg.hidden = false;
        return attachDecoded(lbImg, url).then(function () {
          if (lbState.token !== token) return;
          if (lbPh) lbPh.hidden = true;
        });
      }).catch(function () {
        if (lbState.token !== token) return;
        if (lbImg) {
          lbImg.hidden = true;
          lbImg.classList.remove("is-ready");
          lbImg.removeAttribute("src");
          lbImg.alt = alt;
        }
        if (lbPh) lbPh.hidden = false;
      });
    }
  }

  function openLightbox(app, index) {
    if (!lightbox) return;
    lbState.app = app;
    lbState.index = index;
    lbState.lastFocus = document.activeElement;
    refreshLightboxChrome();
    showLightboxShot();
    lightbox.hidden = false;
    document.body.classList.add("lb-open");
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lb-open");
    resetLbZoom();
    lbState.token++;
    if (lbImg) {
      lbImg.hidden = true;
      lbImg.removeAttribute("src");
    }
    var back = lbState.lastFocus;
    if (back && typeof back.focus === "function") back.focus();
  }

  function stepLightbox(dir) {
    if (!lightbox || lightbox.hidden) return;
    var n = shots(lbState.app).length;
    if (n < 2) return;
    lbState.index = (lbState.index + dir + n) % n;
    showLightboxShot();
  }

  function lightboxFocusables() {
    return [lbClose, lbPrev, lbNext].filter(function (el) { return el && !el.disabled && !el.hidden; });
  }

  function trapLightboxTab(e) {
    var items = lightboxFocusables();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  var MOTION_MS = 300;
  var MOTION_EASE = "cubic-bezier(0.25, 0, 0, 1)";
  var panelAnimTimer = 0;

  function motionOk() {
    return !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function clearPanelAnimStyles() {
    panel.style.height = "";
    panel.style.overflow = "";
    panel.style.transform = "";
    panel.style.transition = "";
  }

  function cancelPanelAnim() {
    if (panelAnimTimer) {
      clearTimeout(panelAnimTimer);
      panelAnimTimer = 0;
    }
  }

  function measurePanelHeight() {
    var prev = panel.style.height;
    panel.style.height = "auto";
    var h = panel.scrollHeight;
    panel.style.height = prev;
    return h;
  }

  function runPanelHeight(from, to, fromY, toY, done) {
    cancelPanelAnim();
    if (!motionOk()) {
      clearPanelAnimStyles();
      if (done) done();
      return;
    }
    panel.style.overflow = "hidden";
    panel.style.transition = "none";
    panel.style.height = from + "px";
    panel.style.transform = "translateY(" + fromY + "px)";
    panel.getBoundingClientRect();
    panel.style.transition = "height " + MOTION_MS + "ms " + MOTION_EASE + ", transform " + MOTION_MS + "ms " + MOTION_EASE;
    panel.style.height = to + "px";
    panel.style.transform = "translateY(" + toY + "px)";
    panelAnimTimer = setTimeout(function () {
      panelAnimTimer = 0;
      if (done) done();
    }, MOTION_MS);
  }

  function scrollToY(y) {
    var top = Math.max(0, y);
    if (Math.abs(window.scrollY - top) < 1) return;
    window.scrollTo({ top: top, behavior: motionOk() ? "smooth" : "auto" });
  }

  function headerOffset() {
    var head = document.querySelector(".masthead");
    var h = head ? head.getBoundingClientRect().height : 0;
    return Math.ceil(h) + 8;
  }

  function scrollToFrame(top) {
    scrollToY(top - headerOffset());
  }

  function scrollPanelIntoView(finalHeight) {
    var rect = panel.getBoundingClientRect();
    var top = rect.top + window.scrollY;
    scrollToFrame(top);
  }

  function scrollBackToAppsGrid() {
    if (!grid) return;
    var top = grid.getBoundingClientRect().top + window.scrollY;
    scrollToFrame(top);
  }

  function openApp(id, pushHash) {
    var app = byId(id);
    if (!app || app.comingSoon) return;
    lastButton = tile(id) || lastButton;
    grid.querySelectorAll(".app-tile").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-app") === id ? "true" : "false");
    });
    if (pushHash && location.hash !== "#" + id) {
      history.pushState(null, "", "#" + id);
    }
    var closing = panel.getAttribute("data-closing");
    var already = !panel.hidden && !closing;
    if (already && panel.getAttribute("data-open") === id) {
      scrollPanelIntoView(measurePanelHeight());
      return;
    }
    var from = 0;
    var fromY = -12;
    if (!panel.hidden) {
      from = panel.getBoundingClientRect().height;
      fromY = 0;
    }
    panel.removeAttribute("data-closing");
    renderPanel(app);
    panel.hidden = false;
    panel.setAttribute("data-open", id);
    var to = measurePanelHeight();
    var panelTop = panel.getBoundingClientRect().top + window.scrollY;
    runPanelHeight(from, to, fromY, 0, function () {
      clearPanelAnimStyles();
    });
    var close = panel.querySelector(".panel-close");
    if (close) {
      try { close.focus({ preventScroll: true }); }
      catch (err) { close.focus(); }
    }
    function afterLayout() {
      scrollToFrame(panelTop);
    }
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(afterLayout);
    } else {
      afterLayout();
    }
  }

  function closePanel() {
    if (panel.hidden || panel.getAttribute("data-closing")) return;
    closeLightbox();
    panel.setAttribute("data-closing", "1");
    if (location.hash && location.hash.length > 1) {
      history.pushState(null, "", location.pathname + location.search);
    }
    function finish() {
      cancelPanelAnim();
      clearPanelAnimStyles();
      panel.hidden = true;
      panel.removeAttribute("data-open");
      panel.removeAttribute("data-closing");
      grid.querySelectorAll(".app-tile").forEach(function (b) {
        b.setAttribute("aria-pressed", "false");
      });
      if (lastButton) {
        try { lastButton.focus({ preventScroll: true }); }
        catch (err) { lastButton.focus(); }
      }
      function afterClose() {
        scrollBackToAppsGrid();
      }
      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(function () {
          requestAnimationFrame(afterClose);
        });
      } else {
        afterClose();
      }
    }
    var from = panel.getBoundingClientRect().height;
    runPanelHeight(from, 0, 0, -12, finish);
  }

  function glitchFaqSummary(item) {
    if (!motionOk()) return;
    var summary = item.querySelector("summary");
    if (!summary) return;
    summary.classList.remove("is-glitching");
    summary.getBoundingClientRect();
    summary.classList.add("is-glitching");
    if (summary._glitchTimer) clearTimeout(summary._glitchTimer);
    summary._glitchTimer = setTimeout(function () {
      summary.classList.remove("is-glitching");
      summary._glitchTimer = 0;
    }, 280);
  }

  function animateFaqBody(item, body, opening) {
    if (item._faqTimer) {
      clearTimeout(item._faqTimer);
      item._faqTimer = 0;
    }
    glitchFaqSummary(item);
    var from = body.getBoundingClientRect().height;
    if (opening) {
      item.setAttribute("open", "");
      body.style.overflow = "hidden";
      body.style.height = "auto";
      var to = body.scrollHeight;
      body.style.transition = "none";
      body.style.height = from + "px";
      body.getBoundingClientRect();
      body.style.transition = "height " + MOTION_MS + "ms " + MOTION_EASE;
      body.style.height = to + "px";
      item._faqTimer = setTimeout(function () {
        item._faqTimer = 0;
        item.removeAttribute("data-faq-anim");
        body.style.height = "";
        body.style.transition = "";
        body.style.overflow = "";
      }, MOTION_MS);
    } else {
      body.style.overflow = "hidden";
      body.style.transition = "none";
      body.style.height = from + "px";
      body.getBoundingClientRect();
      body.style.transition = "height " + MOTION_MS + "ms " + MOTION_EASE;
      body.style.height = "0px";
      item._faqTimer = setTimeout(function () {
        item._faqTimer = 0;
        item.removeAttribute("open");
        item.removeAttribute("data-faq-anim");
        body.style.height = "";
        body.style.transition = "";
        body.style.overflow = "";
      }, MOTION_MS);
    }
  }

  function initFaqMotion() {
    var items = document.querySelectorAll(".faq-item");
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var body = item.querySelector(".faq-body");
      if (!body) {
        body = document.createElement("div");
        body.className = "faq-body";
        var move = [];
        var n;
        for (n = item.firstChild; n; n = n.nextSibling) {
          if (n.nodeType === 1 && n.tagName === "SUMMARY") continue;
          move.push(n);
        }
        for (var j = 0; j < move.length; j++) body.appendChild(move[j]);
        item.appendChild(body);
      }
      if (item.getAttribute("data-faq-ready")) continue;
      item.setAttribute("data-faq-ready", "1");
      var summary = item.querySelector("summary");
      if (!summary) continue;
      summary.addEventListener("click", function (e) {
        if (!motionOk()) return;
        e.preventDefault();
        var el = this.parentNode;
        var wrap = el.querySelector(".faq-body");
        if (!wrap) return;
        var opening = !el.hasAttribute("open") || el.getAttribute("data-faq-anim") === "close";
        if (el.getAttribute("data-faq-anim") === "open") opening = false;
        el.setAttribute("data-faq-anim", opening ? "open" : "close");
        animateFaqBody(el, wrap, opening);
      });
    }
  }

  function applyHash() {
    var id = resolveId((location.hash || "").replace(/^#/, ""));
    if (id && byId(id)) openApp(id, false);
    else if (!panel.hidden) closePanel();
  }

  panel.querySelector(".panel-close").addEventListener("click", closePanel);

  if (lightbox) {
    refreshLightboxChrome();
    if (lbClose) lbClose.addEventListener("click", function (e) {
      e.stopPropagation();
      closeLightbox();
    });
    if (lbPrev) lbPrev.addEventListener("click", function (e) {
      e.stopPropagation();
      stepLightbox(-1);
    });
    if (lbNext) lbNext.addEventListener("click", function (e) {
      e.stopPropagation();
      stepLightbox(1);
    });
    lightbox.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target.closest && e.target.closest(".shot-lb-close, .shot-lb-nav")) return;
      lbState.ptrDown = true;
      lbState.ptrX = e.clientX;
      lbState.ptrY = e.clientY;
      if (lbPointerCount() === 0) lbZoom.moved = false;
      lbZoom.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (lbPointerCount() >= 2) {
        startLbPinch();
        lbZoom.moved = true;
      } else if (lbZoom.scale > 1 && lbImg && !lbImg.hidden) {
        e.preventDefault();
        lbZoom.pan = { x: e.clientX, y: e.clientY, ox: lbZoom.x, oy: lbZoom.y };
        lightbox.classList.add("is-panning");
      }
      if (lightbox.setPointerCapture) {
        try { lightbox.setPointerCapture(e.pointerId); } catch (err) {}
      }
    });
    lightbox.addEventListener("pointermove", function (e) {
      if (!lbZoom.pointers[e.pointerId]) return;
      lbZoom.pointers[e.pointerId].x = e.clientX;
      lbZoom.pointers[e.pointerId].y = e.clientY;
      if (lbZoom.pinch && lbPointerCount() >= 2) {
        var now = lbPinchInfo();
        if (now && lbImg && !lbImg.hidden) {
          var next = Math.min(5, Math.max(1, lbZoom.pinch.scale * (now.dist / lbZoom.pinch.dist)));
          var ratio = next / lbZoom.pinch.scale;
          var layoutCx = lbZoom.pinch.cx - lbZoom.pinch.x;
          var layoutCy = lbZoom.pinch.cy - lbZoom.pinch.y;
          if (next === 1) {
            lbZoom.scale = 1;
            lbZoom.x = 0;
            lbZoom.y = 0;
          } else {
            lbZoom.scale = next;
            lbZoom.x = (now.midX - layoutCx) * (1 - ratio) + lbZoom.pinch.x * ratio;
            lbZoom.y = (now.midY - layoutCy) * (1 - ratio) + lbZoom.pinch.y * ratio;
          }
          applyLbZoom();
        }
        lbZoom.moved = true;
        return;
      }
      if (lbZoom.pan && lbZoom.scale > 1) {
        var px = e.clientX - lbZoom.pan.x;
        var py = e.clientY - lbZoom.pan.y;
        if (Math.abs(px) > 2 || Math.abs(py) > 2) lbZoom.moved = true;
        lbZoom.x = lbZoom.pan.ox + px;
        lbZoom.y = lbZoom.pan.oy + py;
        applyLbZoom();
        return;
      }
      if (Math.hypot(e.clientX - lbState.ptrX, e.clientY - lbState.ptrY) > 8) lbZoom.moved = true;
    });
    lightbox.addEventListener("pointerup", function (e) {
      if (lbZoom.pointers[e.pointerId]) delete lbZoom.pointers[e.pointerId];
      var left = lbPointerCount();
      if (left >= 2) {
        startLbPinch();
        return;
      }
      if (left === 1) {
        lbZoom.pinch = null;
        var rid, rest;
        for (rid in lbZoom.pointers) rest = lbZoom.pointers[rid];
        if (rest && lbZoom.scale > 1) {
          lbZoom.pan = { x: rest.x, y: rest.y, ox: lbZoom.x, oy: lbZoom.y };
        } else {
          lbZoom.pan = null;
        }
        return;
      }
      lbZoom.pinch = null;
      lbZoom.pan = null;
      lightbox.classList.remove("is-panning");
      if (lightbox.releasePointerCapture) {
        try { lightbox.releasePointerCapture(e.pointerId); } catch (err) {}
      }
      if (!lbState.ptrDown) return;
      lbState.ptrDown = false;
      if (e.target.closest && e.target.closest(".shot-lb-close, .shot-lb-nav")) return;
      var dx = e.clientX - lbState.ptrX;
      var dy = e.clientY - lbState.ptrY;
      var isTap = !lbZoom.moved && Math.hypot(dx, dy) < 10;
      if (isTap && e.pointerType !== "mouse" && lbImg && !lbImg.hidden) {
        var t = Date.now();
        if (t - lbZoom.lastTap < 350 && Math.hypot(e.clientX - lbZoom.lastTapX, e.clientY - lbZoom.lastTapY) < 28) {
          lbZoom.lastTap = 0;
          lbToggleZoom(e.clientX, e.clientY);
          return;
        }
        lbZoom.lastTap = t;
        lbZoom.lastTapX = e.clientX;
        lbZoom.lastTapY = e.clientY;
      }
      if (lbZoom.moved) {
        if (lbZoom.scale <= 1 && Math.abs(dx) > 40 && Math.abs(dx) >= Math.abs(dy)) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
        return;
      }
      var onMedia = e.target.closest && e.target.closest(".shot-lb-img, .shot-lb-ph, .shot-lb-stage");
      if (onMedia) return;
      if (lbZoom.scale > 1) return;
      closeLightbox();
    });
    lightbox.addEventListener("pointercancel", function (e) {
      if (lbZoom.pointers[e.pointerId]) delete lbZoom.pointers[e.pointerId];
      if (lbPointerCount() === 0) {
        lbState.ptrDown = false;
        lbZoom.pinch = null;
        lbZoom.pan = null;
        lightbox.classList.remove("is-panning");
      }
    });
    lightbox.addEventListener("wheel", function (e) {
      if (lightbox.hidden) return;
      e.preventDefault();
      if (!lbImg || lbImg.hidden) return;
      var dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 16;
      else if (e.deltaMode === 2) dy *= 80;
      lbZoomAt(e.clientX, e.clientY, lbZoom.scale * Math.exp(-dy * 0.002));
    }, { passive: false });
    if (lbImg) {
      lbImg.addEventListener("dblclick", function (e) {
        e.preventDefault();
        e.stopPropagation();
        lbToggleZoom(e.clientX, e.clientY);
      });
    }
    lightbox.addEventListener("touchmove", function (e) {
      e.preventDefault();
    }, { passive: false });
  }

  document.addEventListener("keydown", function (e) {
    if (lightbox && !lightbox.hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
        return;
      }
      if (e.key === "Tab") trapLightboxTab(e);
      return;
    }
    if (e.key === "Escape" && !panel.hidden) {
      e.preventDefault();
      closePanel();
    }
  });

  window.addEventListener("hashchange", applyHash);
  window.addEventListener("resize", alignPanelDevices);

  document.documentElement.addEventListener("lrpsec-lang", function () {
    renderOutlinks();
    refreshTiles();
    renderFaq();
    initFaqMotion();
    var open = panel.getAttribute("data-open");
    if (open && byId(open)) renderPanel(byId(open));
    refreshLightboxChrome();
    if (lightbox && !lightbox.hidden) showLightboxShot();
  });

  renderFaq();
  initFaqMotion();
  function afterFirstPaint(fn) {
    var start = function () {
      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(function () { requestAnimationFrame(fn); });
      } else {
        setTimeout(fn, 0);
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", start);
    } else {
      start();
    }
  }
  afterFirstPaint(function () {
    preloadPanelShots().then(function () {
      var bootId = resolveId((location.hash || "").replace(/^#/, ""));
      if (bootId && byId(bootId)) openApp(bootId, false);
    });
  });
})();
