/* Nartya — logique du site. Aucun paquet, aucune build. */
(function () {
  "use strict";

  var REPO = "https://github.com/valtapp/nartya-updates";
  var RELEASES = REPO + "/releases";
  var DL = RELEASES + "/download/";

  function rd(tag, file) {
    return DL + encodeURIComponent(tag) + "/" + encodeURIComponent(file);
  }

  var ICON = {
    android:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M5 11h14v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M7.5 11 6 5.5"/><path d="M16.5 11 18 5.5"/><circle cx="9.5" cy="14.5" r=".8" fill="currentColor"/><circle cx="14.5" cy="14.5" r=".8" fill="currentColor"/></svg>',
    windows:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5.4 10.6 4.3v7.2H3zM11.7 4.1 21 2.8v8.7h-9.3zM3 12.6h7.6v7.1L3 18.6zM11.7 12.6H21v8.6l-9.3-1.3z"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    chevron:
      '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    arrow:
      '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>'
  };

  /* Données de secours : les mêmes valeurs que les fichiers JSON.
     Elles s'affichent si un fichier ne répond pas, puis le JSON prend le dessus. */
  var APPS = [
    {
      id: "spotifit",
      num: "01",
      name: "Spotifit",
      feed: "spotifit-release.json",
      line: "Lecteur de musique complet : recherche, playlists, paroles synchronisées, sur Windows et Android.",
      req: "Android 6.0 ou plus récent · Windows 10/11 64 bits",
      boot: {
        androidUrl: rd("spotifit-android-v2.4.2", "Spotifit-Android-2.4.2.apk"),
        androidVersion: "2.4.2",
        androidSize: 6922190,
        androidSha256: "8cf849fe593c3fd3f879f93bfad8b964208333b3f916ddeb4baaab858fb93d01",
        androidSignerSha256: "72:20:2F:8A:16:69:1A:2B:37:7F:E2:05:A0:65:21:D7:60:83:CE:7F:11:25:54:5D:BF:80:57:69:00:D4:18:1B",
        windowsUrl: rd("spotifit-v2.3.0", "Spotifit-Setup-2.3.0.exe"),
        windowsVersion: "2.3.0",
        windowsSize: 159041986,
        windowsSha256: "120ad423a4cebb9d52d3d0f4e46a45c3a49bb9da6b64f12e7d32db5c37c436d8",
        releasedAt: "2026-12-14T06:50:00.000Z",
        verifiedAt: "2026-12-14",
        notes:
          "Spotifit Android 2.4.2 : corrige le plantage au démarrage, mise à jour intégrée, bouton favoris et minuterie de lecture."
      },
      past: [
        { os: "Android", v: "2.4.1", file: "Spotifit-Android-2.4.1.apk", tag: "spotifit-android-v2.4.1", size: 6921279, date: "2026-12-14" },
        { os: "Android", v: "2.3.1", file: "Spotifit-Android-2.3.1.apk", tag: "spotifit-android-v2.3.1", size: 6913918, date: "2026-12-14" },
        { os: "Android", v: "2.2.0", file: "Spotifit-Android-2.2.0.apk", tag: "spotifit-android-v2.2.0", size: 7255673, date: "2026-12-13" },
        { os: "Windows", v: "2.2.0", file: "Spotifit-Setup-2.2.0.exe", tag: "spotifit-v2.2.0", size: 159038988, date: "2026-12-13" }
      ]
    },
    {
      id: "capcat",
      num: "02",
      name: "CapCat",
      feed: "capcat-release.json",
      line: "Éditeur vidéo local : montage, sous-titres et export 4K, sans envoyer un seul fichier en ligne.",
      req: "Android 8.0 ou plus récent · Windows 10/11 64 bits",
      boot: {
        androidUrl: rd("capcat-v0.2.18", "CapCat-0.2.18-android.apk"),
        androidVersion: "0.2.18",
        androidSize: 49357671,
        androidSha256: "db0630cafd01cf46bab849ca6cdf4dfcc75e30909a6adf32b4e3b0991ab6aa8f",
        androidSignerSha256: "97:68:F3:AC:91:A6:4C:0E:8C:05:43:1B:C2:CA:78:A8:30:D1:20:DE:03:95:7B:44:05:8E:7B:6F:F7:4B:57:59",
        windowsUrl: rd("capcat-v0.2.18", "CapCat-Windows-x64.zip"),
        windowsVersion: "0.2.18",
        windowsSize: 156341843,
        windowsSha256: "3f43f679d99ae2dec5c9b31a1249c057368f164b971ae328cc03eb47ca6f0cba",
        releasedAt: "2026-12-12T10:50:28.264Z",
        verifiedAt: "2026-12-14",
        notes:
          "Refonte complète de la fluidité et de l'interface : transitions animées entre écrans, retours tactiles à ressort, halo lumineux fluide, barre de lecture et panneaux verre poli."
      },
      past: [
        { os: "Android", v: "0.2.17", file: "CapCat-0.2.17-android.apk", tag: "capcat-v0.2.17", size: 49339167, date: "2026-12-12" },
        { os: "Windows", v: "0.2.17", file: "CapCat-Windows-x64.zip", tag: "capcat-v0.2.17", size: 156341843, date: "2026-12-12" },
        { os: "Android", v: "0.2.16", file: "CapCat-0.2.16-android.apk", tag: "capcat-v0.2.16", size: 49312067, date: "2026-12-12" }
      ]
    },
    {
      id: "nartya",
      num: "03",
      name: "Nartya",
      feed: "android-release.json",
      line: "Espace anime : lecture, Cast TV et reprise de la position d'un écran à l'autre.",
      req: "Android 7.0 ou plus récent · Windows 10/11 64 bits",
      boot: {
        androidUrl: rd("v1.13.28", "Nartya-1.13.28-android.apk"),
        androidVersion: "1.13.28",
        androidSize: 45177994,
        androidSha256: "b3f96587d205125947ca5de54e41f7898429e27d9688569d078b3549196bb451",
        androidSignerSha256: "97:68:F3:AC:91:A6:4C:0E:8C:05:43:1B:C2:CA:78:A8:30:D1:20:DE:03:95:7B:44:05:8E:7B:6F:F7:4B:57:59",
        windowsUrl: rd("v1.13.28", "Nartya-Windows-x64.exe"),
        windowsVersion: "1.13.28",
        windowsSize: 54619259,
        windowsSha256: "cf93f05f9bd44956190e94de6c61e43ca78865d8b99889fdefc799e023ba87a0",
        releasedAt: "2026-12-12T08:51:43.979Z",
        verifiedAt: "2026-12-14",
        notes: ""
      },
      past: [
        { os: "Android", v: "1.13.27", file: "Nartya-1.13.27-android.apk", tag: "v1.13.27", size: 45174987, date: "2026-12-12" },
        { os: "Windows", v: "1.13.27", file: "Nartya-Windows-x64.exe", tag: "v1.13.27", size: 37565952, date: "2026-12-12" },
        { os: "Android", v: "1.13.26", file: "Nartya-1.13.26-android.apk", tag: "v1.13.26", size: 45174887, date: "2026-12-12" }
      ]
    },
    {
      id: "discocord",
      num: "04",
      name: "DiscoCord",
      feed: "discocord-release.json",
      line: "Client Discord en français : thèmes, dossiers, messages programmés et règles synchronisées entre PC et téléphone.",
      req: "Android 9 ou plus récent · Windows 10/11 64 bits",
      boot: {
        androidUrl: rd("discocord-v2.0.5", "DiscoCord-2.0.5-android.apk"),
        androidVersion: "2.0.5",
        androidSize: 254608739,
        androidSha256: "752a44213e39645e9f0bc634aba26832f041316bab005e24daa4cbba6b0798ef",
        androidSignerSha256: "33:1B:F6:7E:6A:F9:34:19:3A:E9:7C:22:7E:E7:FD:B3:76:56:D0:AE:FF:90:EA:FB:F8:4C:65:7B:03:95:63:88",
        windowsUrl: rd("discocord-v2.0.6", "DiscoCord-Windows-x64.zip"),
        windowsVersion: "2.0.6",
        windowsSize: 154347727,
        windowsSha256: "83bb8d9e81ce16b97545137c95d92f809200abb020cf7e22235e1d400d91ec88",
        releasedAt: "2026-12-13T12:00:00.000Z",
        verifiedAt: "2026-12-14",
        notes:
          "Mise à jour corrigée : téléchargement et installation directement dans DiscoCord, demande d'autorisation Windows si le dossier demande des droits, et messages d'erreur clairs."
      },
      past: [
        { os: "Android", v: "2.0.5", file: "DiscoCord-2.0.5-android.apk", tag: "discocord-v2.0.5", size: 254608739, date: "2026-12-12" },
        { os: "Windows", v: "2.0.5", file: "DiscoCord-Windows-x64.zip", tag: "discocord-v2.0.5", size: 154345836, date: "2026-12-12" },
        { os: "Android", v: "2.0.4", file: "DiscoCord-2.0.4-android.apk", tag: "discocord-v2.0.4", size: 254608739, date: "2026-12-12" }
      ]
    }
  ];

  /* Historique public du dépôt : tags, dates et tailles réels. */
  var HISTORY = [
    { app: "spotifit", tag: "spotifit-android-v2.4.2", v: "2.4.2", at: "2026-12-14T06:48:34Z", file: "Spotifit-Android-2.4.2.apk" },
    { app: "spotifit", tag: "spotifit-android-v2.4.1", v: "2.4.1", at: "2026-12-14T06:30:00Z", file: "Spotifit-Android-2.4.1.apk" },
    { app: "spotifit", tag: "spotifit-android-v2.3.1", v: "2.3.1", at: "2026-12-14T06:13:12Z", file: "Spotifit-Android-2.3.1.apk" },
    { app: "spotifit", tag: "spotifit-v2.3.0", v: "2.3.0", at: "2026-12-13T09:24:06Z", file: "Spotifit-Setup-2.3.0.exe" },
    { app: "discocord", tag: "discocord-v2.0.6", v: "2.0.6", at: "2026-12-13T09:19:16Z", file: "DiscoCord-Windows-x64.zip" },
    { app: "spotifit", tag: "spotifit-android-v2.2.0", v: "2.2.0", at: "2026-12-13T01:33:44Z", file: "Spotifit-Android-2.2.0.apk" },
    { app: "spotifit", tag: "spotifit-v2.2.0", v: "2.2.0", at: "2026-12-13T01:00:51Z", file: "Spotifit-Setup-2.2.0.exe" },
    { app: "discocord", tag: "discocord-v2.0.5", v: "2.0.5", at: "2026-12-12T20:24:38Z", file: "DiscoCord-2.0.5-android.apk" },
    { app: "nartya", tag: "v1.13.28", v: "1.13.28", at: "2026-12-12T08:51:45Z", file: "Nartya-1.13.28-android.apk" },
    { app: "capcat", tag: "capcat-v0.2.18", v: "0.2.18", at: "2026-12-12T10:50:01Z", file: "CapCat-0.2.18-android.apk" },
    { app: "nartya", tag: "v1.13.27", v: "1.13.27", at: "2026-12-12T08:04:24Z", file: "Nartya-1.13.27-android.apk" },
    { app: "capcat", tag: "capcat-v0.2.17", v: "0.2.17", at: "2026-12-12T10:40:25Z", file: "CapCat-0.2.17-android.apk" },
    { app: "nartya", tag: "v1.13.26", v: "1.13.26", at: "2026-12-12T07:54:37Z", file: "Nartya-1.13.26-android.apk" },
    { app: "capcat", tag: "capcat-v0.2.16", v: "0.2.16", at: "2026-12-12T10:14:43Z", file: "CapCat-0.2.16-android.apk" }
  ];

  var byId = {};
  APPS.forEach(function (a) { byId[a.id] = a; });

  var reduceMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }
  function safeUrl(u) {
    return typeof u === "string" && /^https:\/\/github\.com\/valtapp\//.test(u) ? u : "";
  }
  function firstName(url) {
    if (!url) return "";
    var parts = url.split("?")[0].split("/");
    return decodeURIComponent(parts[parts.length - 1] || "");
  }
  function versionIn(text) {
    var m = /(\d+\.\d+(?:\.\d+)?)/.exec(text || "");
    return m ? m[1] : "";
  }
  function pick() {
    for (var i = 0; i < arguments.length; i++) {
      var v = arguments[i];
      if (typeof v === "string" && v.trim()) return v.trim();
      if (typeof v === "number" && isFinite(v) && v > 0) return v;
    }
    return "";
  }
  function bytesOrMb(size, mb) {
    var s = pick(size);
    if (s) return Number(s);
    var m = pick(mb);
    return m ? Math.round(Number(m) * 1024 * 1024) : 0;
  }

  function fmtBytes(n) {
    if (!n || !isFinite(n)) return "—";
    var mo = n / 1048576;
    var txt = mo >= 100 ? Math.round(mo) : Math.round(mo * 10) / 10;
    return String(txt).replace(".", ",") + " Mo";
  }

  var dateFmt = null;
  try {
    dateFmt = new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    });
  } catch (e) { dateFmt = null; }

  function fmtDate(value) {
    if (!value) return "—";
    var d = new Date(value);
    if (isNaN(d.getTime())) return "—";
    if (!dateFmt) return d.toISOString().slice(0, 10);
    return dateFmt.format(d);
  }

  function shortSha(sha) {
    if (!sha) return "";
    var s = String(sha);
    return s.length > 24 ? s.slice(0, 12) + "…" + s.slice(-8) : s;
  }

  function normalise(app, raw) {
    var d = raw || {};
    var androidUrl = safeUrl(pick(d.androidUrl, d.downloadUrl));
    var windowsUrl = safeUrl(pick(d.windowsUrl));
    var notes = pick(d.notes);
    if (!notes && Array.isArray(d.changelog) && d.changelog.length) {
      notes = d.changelog.filter(function (x) { return typeof x === "string"; }).join(" · ");
    }
    return {
      android: {
        os: "Android",
        url: androidUrl,
        version: pick(d.androidVersion, d.latest, d.version) || versionIn(firstName(androidUrl)),
        size: bytesOrMb(d.androidSize != null ? d.androidSize : d.size, d.androidSizeMb),
        sha: pick(d.androidSha256, d.sha256).toLowerCase(),
        signer: pick(d.androidSignerSha256, d.signerSha256, d.androidSignatureSha256)
      },
      windows: {
        os: "Windows",
        url: windowsUrl,
        version: (function () {
          var v = pick(d.windowsVersion) || versionIn(firstName(windowsUrl));
          return v || pick(d.version);
        })(),
        size: bytesOrMb(d.windowsSize, d.windowsSizeMb),
        sha: pick(d.windowsSha256).toLowerCase()
      },
      releasedAt: pick(d.releasedAt),
      verifiedAt: pick(d.verifiedAt, d.verified_at),
      notes: notes,
      minAndroid: pick(d.minAndroid),
      version: pick(d.androidVersion, d.latest, d.version)
    };
  }

  function mergeApp(app, raw) {
    var live = normalise(app, raw);
    var base = normalise(app, app.boot);
    app.data = {
      android: mergeFile(base.android, live.android),
      windows: mergeFile(base.windows, live.windows),
      releasedAt: live.releasedAt || base.releasedAt,
      verifiedAt: live.verifiedAt || base.verifiedAt,
      notes: raw && "notes" in raw ? live.notes : base.notes,
      minAndroid: live.minAndroid || base.minAndroid,
      version: live.version || base.version
    };
    app.live = Boolean(raw);
    return app.data;
  }

  function mergeFile(base, live) {
    return {
      os: base.os,
      url: live.url || base.url,
      version: live.version || base.version,
      size: live.size || base.size,
      sha: live.sha || base.sha,
      signer: live.signer || base.signer || ""
    };
  }

  function filesOf(app) {
    return [app.data.android, app.data.windows].filter(function (f) { return f && f.url; });
  }

  function preferredOs() {
    var ua = navigator.userAgent || "";
    if (/Android/i.test(ua)) return "Android";
    if (/Windows/i.test(ua)) return "Windows";
    return "Android";
  }

  function fileHtml(app, f, isPrimary) {
    var name = firstName(f.url);
    var release = RELEASES + "/tag/" + encodeURIComponent(tagFor(app, f));
    var verified = app.data.verifiedAt
      ? '<span class="seal">' + ICON.check + "Vérifié le " + esc(fmtDate(app.data.verifiedAt)) + "</span>"
      : "";
    var hash = f.sha
      ? '<code id="sha-' + app.id + "-" + f.os.toLowerCase() + '">' + esc(f.sha) + "</code>" +
        '<button class="copy" type="button" data-copy="' + esc(f.sha) + '">Copier</button>'
      : '<code class="is-empty">Aucune empreinte publiée pour ce fichier.</code>' +
        '<button class="copy" type="button" disabled aria-disabled="true">—</button>';

    return (
      '<div class="file' + (isPrimary ? " is-primary" : "") + '">' +
        '<div class="file-top">' +
          '<span class="file-os">' + ICON[f.os.toLowerCase()] + esc(f.os) + "</span>" +
          '<span class="file-name">' + esc(name) + "</span>" +
        "</div>" +
        '<div class="file-body">' +
          '<a class="btn btn-primary js-dl" href="' + esc(f.url) + '"' +
            ' data-file="' + esc(name) + '"' +
            ' data-sha="' + esc(f.sha) + '"' +
            ' data-size="' + esc(f.size || 0) + '">' +
            ICON.download + "<span>Télécharger pour " + esc(f.os) + "</span>" +
            (f.size ? '<span class="size">' + esc(fmtBytes(f.size)) + "</span>" : "") +
          "</a>" +
          '<dl class="file-meta">' +
            "<div><dt>Version</dt><dd>" + esc(f.version || "—") + "</dd></div>" +
            "<div><dt>Publié</dt><dd>" + esc(fmtDate(app.data.releasedAt)) + "</dd></div>" +
            "<div><dt>Taille réelle</dt><dd>" + esc(fmtBytes(f.size)) + "</dd></div>" +
          "</dl>" +
          '<div class="hash"><span class="hash-label">sha256' +
            (f.sha ? ' <span class="ok">· empreinte publiée</span>' : "") +
          "</span>" + hash + "</div>" +
          (f.signer
            ? '<div class="signature"><b>Clé de signature</b><span>' + esc(f.signer) + "</span></div>"
            : "") +
          '<p class="verified">' + verified +
            '<a href="' + esc(release) + '" target="_blank" rel="noopener">Release GitHub d\'origine</a>' +
          "</p>" +
        "</div>" +
      "</div>"
    );
  }

  function tagFor(app, f) {
    var known = app.boot && app.boot.windowsUrl;
    if (f.os === "Android" && app.id === "nartya") return "v" + app.data.version;
    if (f.os === "Android" && app.id === "spotifit") return "spotifit-android-v" + f.version;
    if (f.os === "Android" && app.id === "capcat") return "capcat-v" + f.version;
    if (f.os === "Android" && app.id === "discocord") return "discocord-v" + f.version;
    if (app.id === "nartya") return "v" + (f.version || app.data.version);
    if (app.id === "spotifit") return "spotifit-v" + f.version;
    if (app.id === "capcat") return "capcat-v" + f.version;
    if (app.id === "discocord") return "discocord-v" + f.version;
    return versionIn(known || "") ? "v" + versionIn(known) : "";
  }

  function pastHtml(app) {
    if (!app.past || !app.past.length) return "";
    var items = app.past.map(function (p) {
      return (
        "<li>" +
          '<span class="vlabel">' + esc(p.os) + " " + esc(p.v) + "</span>" +
          '<span class="vfile">' + esc(p.file) + " · " + esc(fmtBytes(p.size)) + " · " + esc(fmtDate(p.date)) + "</span>" +
          '<a class="vlink" href="' + esc(rd(p.tag, p.file)) + '" data-direct="1">Télécharger</a>' +
        "</li>"
      );
    }).join("");
    return (
      '<details class="versions">' +
        "<summary>Versions précédentes (" + app.past.length + ")" + ICON.chevron + "</summary>" +
        '<div class="versions-inner"><div class="versions-clip"><ul>' + items + "</ul></div></div>" +
      "</details>"
    );
  }

  function ficheHtml(app) {
    var pref = preferredOs();
    var files = filesOf(app);
    files.sort(function (a, b) {
      return a.os === pref ? -1 : b.os === pref ? 1 : 0;
    });
    var android = app.data.android;
    var versions = [];
    if (app.data.windows && app.data.windows.url && app.data.windows.version) {
      versions.push("Windows " + app.data.windows.version);
    }
    if (android.url && android.version) versions.push("Android " + android.version);
    var notes = app.data.notes;

    return (
      '<article class="fiche reveal" id="' + app.id + '" data-app="' + app.id + '">' +
        '<header class="fiche-head">' +
          '<span class="fiche-num">' + app.num + "</span>" +
          "<div>" +
            "<h2>" + esc(app.name) + "</h2>" +
            '<p class="fiche-line">' + esc(app.line) + "</p>" +
            '<ul class="fiche-tags">' +
              files.map(function (f) { return '<li class="tag">' + esc(f.os) + "</li>"; }).join("") +
              '<li class="tag is-live">Gratuit</li>' +
            "</ul>" +
          "</div>" +
        "</header>" +
        '<div class="fiche-grid"><span></span><div class="fiche-body">' +
          "<div>" +
            '<dl class="kv">' +
              "<div><dt>Version</dt><dd>" + esc(versions.join(" · ") || "—") + "</dd></div>" +
              "<div><dt>Publication</dt><dd>" + esc(fmtDate(app.data.releasedAt)) + "</dd></div>" +
              "<div><dt>Prérequis</dt><dd>" + esc(app.req) + "</dd></div>" +
            "</dl>" +
            '<p class="notes"><b>Notes de version</b>' + esc(notes || "Aucune note n'est publiée pour cette version.") + "</p>" +
          "</div>" +
          '<div class="files">' +
            files.map(function (f, i) { return fileHtml(app, f, i === 0); }).join("") +
            pastHtml(app) +
          "</div>" +
        "</div></div>" +
      "</article>"
    );
  }

  function indexHtml() {
    return (
      '<div class="index reveal" role="list">' +
        APPS.map(function (app) {
          var f = filesOf(app);
          var v = app.data.android.url ? app.data.android.version : (app.data.windows.version || "");
          return (
            '<a href="#' + app.id + '" role="listitem">' +
              '<span class="num">' + app.num + "</span>" +
              "<span>" +
                '<span class="name">' + esc(app.name) + "</span>" +
                '<span class="what">' + esc(app.line) + "</span>" +
              "</span>" +
              '<span class="plat">' +
                f.map(function (x) { return '<span class="tag">' + esc(x.os) + "</span>"; }).join("") +
              "</span>" +
              '<span class="ver">' + (v ? "v" + esc(v) : "") + "</span>" +
              ICON.arrow +
            "</a>"
          );
        }).join("") +
      "</div>"
    );
  }

  function feedHtml() {
    var list = APPS.slice().sort(function (a, b) {
      return new Date(b.data.releasedAt || 0) - new Date(a.data.releasedAt || 0);
    });
    return list.map(function (app) {
      return (
        "<li>" +
          '<span class="who">' + esc(app.name) + "</span>" +
          '<span class="when">' + esc(fmtDate(app.data.releasedAt)) + "</span>" +
          '<span class="ver">v' + esc(app.data.version || "—") + "</span>" +
        "</li>"
      );
    }).join("");
  }

  function updatesHtml() {
    var notes = {};
    APPS.forEach(function (app) {
      if (app.data && app.data.notes) notes[app.id + "@" + app.data.version] = app.data.notes;
    });
    var rows = HISTORY.slice().sort(function (a, b) {
      return new Date(b.at) - new Date(a.at);
    });
    return rows.map(function (row) {
      var app = byId[row.app];
      if (!app) return "";
      var note = notes[row.app + "@" + row.v] || "Release " + row.tag;
      return (
        "<tr>" +
          '<td class="date">' + esc(fmtDate(row.at)) + "</td>" +
          '<td class="app">' + esc(app.name) + "</td>" +
          '<td class="ver">v' + esc(row.v) + "</td>" +
          '<td class="notes">' + esc(note) + "</td>" +
          '<td class="dl"><a href="' + esc(rd(row.tag, row.file)) + '" data-direct="1">' +
            ICON.download + "Fichier</a></td>" +
        "</tr>"
      );
    }).join("");
  }

  function render() {
    var index = document.getElementById("app-index");
    if (index) index.innerHTML = indexHtml();

    var list = document.getElementById("fiches");
    if (list) list.innerHTML = APPS.map(ficheHtml).join("");

    var feed = document.getElementById("feed-list");
    if (feed) feed.innerHTML = feedHtml();

    var updates = document.getElementById("updates-body");
    if (updates) updates.innerHTML = updatesHtml();

    var count = document.getElementById("stat-files");
    if (count) {
      var n = APPS.reduce(function (sum, app) { return sum + filesOf(app).length; }, 0);
      count.textContent = String(n);
    }
    var hashes = document.getElementById("stat-hashes");
    if (hashes) {
      var h = APPS.reduce(function (sum, app) {
        return sum + filesOf(app).filter(function (f) { return f.sha; }).length;
      }, 0);
      hashes.textContent = String(h);
    }
    var last = document.getElementById("stat-last");
    if (last) {
      var newest = APPS.slice().sort(function (a, b) {
        return new Date(b.data.releasedAt || 0) - new Date(a.data.releasedAt || 0);
      })[0];
      last.textContent = newest ? fmtDate(newest.data.releasedAt) : "—";
    }
    var apps = document.getElementById("stat-apps");
    if (apps) apps.textContent = String(APPS.length);

    observeReveals();
    markNav();
  }

  /* ---------- copie d'empreinte ---------- */

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy") ? resolve() : reject();
      } catch (err) { reject(err); }
      document.body.removeChild(ta);
    });
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest(".copy");
    if (!btn || btn.disabled) return;
    var value = btn.dataset.copy || "";
    if (!value) return;
    copyText(value).then(function () {
      btn.dataset.done = "1";
      btn.textContent = "Copié";
      setTimeout(function () {
        delete btn.dataset.done;
        btn.textContent = "Copier";
      }, 1800);
    }).catch(function () {
      btn.textContent = "Copie impossible";
    });
  });

  /* ---------- téléchargement avec progression ---------- */

  var toast = null;
  var toastTimer = null;

  function ensureToast() {
    if (toast) return toast;
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML =
      '<div class="toast-row"><span class="toast-file"></span></div>' +
      '<div class="toast-bar"><span></span></div>' +
      '<p class="toast-msg"></p>';
    document.body.appendChild(toast);
    return toast;
  }

  function showToast(file, msg, state) {
    var el = ensureToast();
    el.querySelector(".toast-file").textContent = file;
    el.querySelector(".toast-msg").textContent = msg || "";
    el.classList.remove("is-done", "is-bad", "is-wait");
    if (state) el.classList.add(state);
    el.classList.add("is-on");
    clearTimeout(toastTimer);
  }

  function hideToast(delay) {
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (toast) toast.classList.remove("is-on");
    }, delay || 3200);
  }

  /* GitHub ne laisse pas lire ses fichiers depuis un autre domaine : le compteur
     d'octets n'est donc pas possible. Le navigateur prend le relais, affiche sa
     propre progression, et cette barre indique que le téléchargement est parti. */
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest("a.js-dl");
    if (!a) return;
    var name = a.dataset.file || firstName(a.href);
    var size = Number(a.dataset.size || 0);
    var msg = "Téléchargement lancé";
    if (size) msg += " · " + fmtBytes(size);
    msg += ". La progression s'affiche dans ton navigateur.";
    showToast(name, msg, "is-wait");
    hideToast(6500);
  });

  /* ---------- apparition au défilement ---------- */

  var revealObserver = null;
  function observeReveals() {
    var items = document.querySelectorAll(".reveal:not(.is-in)");
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add("is-in"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    }
    Array.prototype.forEach.call(items, function (el) { revealObserver.observe(el); });
  }

  /* ---------- navigation active ---------- */

  function markNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
    var targets = links.map(function (l) {
      return document.getElementById(l.getAttribute("href").slice(1));
    });
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l, i) {
          l.setAttribute("aria-current", targets[i] === entry.target ? "true" : "false");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    targets.forEach(function (t) { if (t) io.observe(t); });
  }

  /* ---------- démarrage ---------- */

  APPS.forEach(function (app) { mergeApp(app, null); });
  render();

  Promise.all(APPS.map(function (app) {
    return fetch(app.feed, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) { return mergeApp(app, data); })
      .catch(function () { return mergeApp(app, null); });
  })).then(function () {
    render();
  });
})();
