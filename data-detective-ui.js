// data-detective-ui.js — page wiring, theme (light default) and EN/FR switch.
// Relies on data-detective.js. Every block is guarded, so it is safe on any page.
(function () {
  "use strict";
  var THEME_KEY = "dd_theme", LANG_KEY = "dd_lang";
  var $ = function (id) { return document.getElementById(id); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  var theme = store(THEME_KEY) === "dark" ? "dark" : "light";
  var lang = store(LANG_KEY) === "fr" ? "fr" : "en";
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.lang = lang;

  var FR = {
    "Repository": "Dépôt", "of Remnants": "des Vestiges",
    "Preserve.": "Préserver.", "Verify. Remember.": "Vérifier. Se souvenir.",
    "Dashboard": "Tableau de bord", "Data Inspector": "Inspecteur de données", "Simulation": "Simulation", "Decision History": "Historique des décisions",
    "National Museum of Human Achievements": "Musée national des Réussites de l'Humanité",
    "A glance at the reliability of our heritage data.": "Un aperçu de la fiabilité de nos données patrimoniales.",
    "Valid exhibits": "Œuvres valides", "Data reliability": "Fiabilité des données", "Museum wings": "Ailes du musée",
    "Recent alerts": "Alertes récentes", "Open inspector →": "Ouvrir l'inspecteur →", "Calculation rule": "Règle de calcul",
    "Explore the sources and check the integrity of our data.": "Explorez les sources et vérifiez l'intégrité de nos données.",
    "▶ Run Analysis": "▶ Lancer l'analyse", "Records submitted": "Enregistrements soumis", "Anomalies": "Anomalies",
    "Integrity rate": "Taux d'intégrité", "Detected anomalies": "Anomalies détectées", "Archive records": "Enregistrements d'archives",
    "Title": "Titre", "Year": "Année", "Wing": "Aile", "Status": "Statut",
    "Reproduce an anomaly and compare the results.": "Reproduisez une anomalie et comparez les résultats.",
    "Choose an anomaly type": "Choisissez un type d'anomalie", "Duplicate Entry": "Entrée en double",
    "Missing Data": "Données manquantes", "Inconsistent Data": "Données incohérentes", "Launch Simulation ▶": "Lancer la simulation ▶",
    "Original result": "Résultat initial", "Corrected result": "Résultat corrigé",
    "Entries (with anomaly)": "Entrées (avec anomalie)", "Entries (after fix)": "Entrées (après correction)",
    "Explanation": "Explication", "Launch a simulation to see the anomaly.": "Lancez une simulation pour voir l'anomalie.",
    "Your decision": "Votre décision", "Reason": "Motif", "Accept correction": "Accepter la correction", "Leave to verify": "Laisser à vérifier",
    "Track all decisions and their justifications.": "Suivez toutes les décisions et leurs justifications.",
    "Our commitment: transparent, reliable and trustworthy data.": "Notre engagement : des données transparentes, fiables et dignes de confiance.",
    "Import your data": "Importez vos données",
    "Paste CSV, TSV or JSON, or upload a .csv, .tsv, .json or .txt file. Columns: id, title, year, wing, source. Your data stays in this browser.": "Collez du CSV, du TSV ou du JSON, ou importez un fichier .csv, .tsv, .json ou .txt. Colonnes : id, title, year, wing, source. Vos données restent dans ce navigateur.",
    "Clear history": "Effacer l'historique", "⬇ Export CSV": "⬇ Exporter en CSV", "⬇ Export PDF": "⬇ Exporter en PDF", "Upload file": "Importer un fichier", "Load example": "Charger un exemple", "Download CSV": "Télécharger le CSV", "Analyze my data": "Analyser mes données", "Use museum sample": "Utiliser l'échantillon du musée"
  };
  var WHY = { en: "Why do you accept or defer this correction?", fr: "Pourquoi acceptez-vous ou différez-vous cette correction ?" };
  var PLACEHOLDERS = { ddMotif: WHY, ddUserMotif: WHY, ddInput: { en: "id,title,year,wing,source  (or a JSON array)", fr: "id,title,year,wing,source  (ou un tableau JSON)" } };

  var T = {
    en: {
      totalSub: function (n) { return "of " + n + " records submitted"; },
      issues: function (n) { return n + " issue(s) detected"; },
      none: "No anomaly detected in base data",
      alertSub: function (a, b) { return a + " decision(s) logged · " + b + " left to verify"; },
      valid: "Valid", noAnomaly: "No anomaly detected.", stamp: "Analysis run at ",
      delta: function (d) { return "Entries (after fix) · Δ " + d; },
      saved: "Decision saved. See Decision History.",
      needMotif: "Please enter a reason before saving your decision.",
      noLog: "No decisions recorded yet. Run a simulation first.",
      count: function (n) { return n + " decision(s)"; },
      reason: "Reason: ", ACCEPTED: "Correction accepted", TO_VERIFY: "Left to verify", noMotif: "No reason given",
      datasetSample: "Active dataset: museum sample",
      datasetUser: function (n) { return "Active dataset: your data (" + n + " rows)" + (n > 200 ? " · table shows the first 200" : ""); },
      mine: "your data", parseEmpty: "Paste or upload some data first.", parseErr: "Could not read the data. Use CSV or JSON.",
      tooMany: "Too many rows (max 5000).", tooBig: "File too large (max 1 MB).",
      analyzed: function (r, v, i) { return "Analyzed " + r + " rows: " + v + " valid, " + i + " anomaly(ies)."; },
      sampleBack: "Back to the museum sample.", userSummary: function (r, v) { return "Raw rows: " + r + " → valid: " + v; },
      simUser: "Simulation runs on the valid rows of your imported data.", simFallback: "Your data needs at least 2 valid rows: the simulation uses the museum sample.",
      badType: "Unsupported file type. Use .csv, .tsv, .json or .txt.", notText: "This file is not readable text.",
      typeWarn: function (n) { return " " + n + " value(s) had an invalid data type and were flagged."; },
      hist: { title: "Decision history report", generated: "Generated at", count: "Decisions", id: "ID", time: "Date / time", decision: "Decision", anomaly: "Anomaly", reason: "Reason", before: "Before", after: "After", delta: "Delta", empty: "No decisions to export.", armed: "Click Clear history again to confirm (the log will be erased).", cleared: "History cleared." },
      rep: { title: "Data Detective report", metric: "Metric", value: "Value", submitted: "Records submitted", anomalies: "Anomalies", integrity: "Integrity rate", detected: "Detected anomalies", id: "ID", titleCol: "Title", year: "Year", wing: "Wing", source: "Source", reasons: "Reason(s)", generated: "Generated at" },
      themeToLight: "Switch to light theme", themeToDark: "Switch to dark theme", langBtn: "FR", langLabel: "Passer en français", menu: "Menu"
    },
    fr: {
      totalSub: function (n) { return "sur " + n + " enregistrements soumis"; },
      issues: function (n) { return n + " problème(s) détecté(s)"; },
      none: "Aucune anomalie détectée dans les données de base",
      alertSub: function (a, b) { return a + " décision(s) enregistrée(s) · " + b + " à vérifier"; },
      valid: "Valide", noAnomaly: "Aucune anomalie détectée.", stamp: "Analyse lancée à ",
      delta: function (d) { return "Entrées (après correction) · Δ " + d; },
      saved: "Décision enregistrée. Voir l'historique des décisions.",
      needMotif: "Veuillez saisir un motif avant d'enregistrer votre décision.",
      noLog: "Aucune décision enregistrée. Lancez d'abord une simulation.",
      count: function (n) { return n + " décision(s)"; },
      reason: "Motif : ", ACCEPTED: "Correction acceptée", TO_VERIFY: "Laissé à vérifier", noMotif: "Aucun motif précisé",
      datasetSample: "Jeu de données actif : échantillon du musée",
      datasetUser: function (n) { return "Jeu de données actif : vos données (" + n + " lignes)" + (n > 200 ? " · le tableau montre les 200 premières" : ""); },
      mine: "vos données", parseEmpty: "Collez ou importez d'abord des données.", parseErr: "Données illisibles. Utilisez du CSV ou du JSON.",
      tooMany: "Trop de lignes (max 5000).", tooBig: "Fichier trop volumineux (max 1 Mo).",
      analyzed: function (r, v, i) { return r + " lignes analysées : " + v + " valides, " + i + " anomalie(s)."; },
      sampleBack: "Retour à l'échantillon du musée.", userSummary: function (r, v) { return "Lignes brutes : " + r + " → valides : " + v; },
      simUser: "La simulation utilise les lignes valides de vos données importées.", simFallback: "Vos données doivent contenir au moins 2 lignes valides : la simulation utilise l'échantillon du musée.",
      badType: "Type de fichier non pris en charge. Utilisez .csv, .tsv, .json ou .txt.", notText: "Ce fichier n'est pas du texte lisible.",
      typeWarn: function (n) { return " " + n + " valeur(s) de type invalide ont été signalées."; },
      hist: { title: "Rapport de l'historique des décisions", generated: "Généré le", count: "Décisions", id: "ID", time: "Date / heure", decision: "Décision", anomaly: "Anomalie", reason: "Motif", before: "Avant", after: "Après", delta: "Écart", empty: "Aucune décision à exporter.", armed: "Cliquez à nouveau sur Effacer l'historique pour confirmer (le journal sera supprimé).", cleared: "Historique effacé." },
      rep: { title: "Rapport Data Detective", metric: "Indicateur", value: "Valeur", submitted: "Enregistrements soumis", anomalies: "Anomalies", integrity: "Taux d'intégrité", detected: "Anomalies détectées", id: "ID", titleCol: "Titre", year: "Année", wing: "Aile", source: "Source", reasons: "Motif(s)", generated: "Généré le" },
      themeToLight: "Passer au thème clair", themeToDark: "Passer au thème sombre", langBtn: "EN", langLabel: "Switch to English", menu: "Menu"
    }
  };
  function t() { return T[lang]; }

  var DATA_EN = [
    [/^Règle : .*$/, "Rule: count only exhibits with a unique ID, a non-empty title and a valid year between 2006 and 2046 matching the museum wing."],
    [/^Import utilisateur : (\d+) anomalie\(s\) sur (\d+) lignes$/, "User import: $1 anomaly(ies) in $2 rows"],
    [/^ID manquant$/, "Missing ID"], [/^Doublon de l'ID "(.+)"$/, 'Duplicate ID "$1"'], [/^Titre manquant$/, "Missing title"],
    [/^Année manquante ou invalide$/, "Missing or invalid year"],
    [/^Année (\d+) hors plage \(2006-2046\)$/, "Year $1 out of range (2006-2046)"],
    [/^Année (\d+) incohérente avec l'aile "(.+)"$/, 'Year $1 inconsistent with wing "$2"'],
    [/^Doublon détecté sur l'ID "(.+)"$/, 'Duplicate detected on ID "$1"'],
    [/^Donnée manquante \(année absente sur "(.+)"\)$/, 'Missing data (year absent on "$1")'],
    [/^Donnée incohérente \(année (\d+) dans l'aile "(.+)"\)$/, 'Inconsistent data (year $1 in wing "$2")'],
    [/^La même œuvre apparaît deux fois\..*$/, "The same exhibit appears twice. The fix removes the duplicate so the result is not inflated."],
    [/^Une entrée n'a pas d'année exploitable\..*$/, "An entry has no usable year. The fix excludes the incomplete entry."],
    [/^L'année ne correspond pas à l'aile du musée\..*$/, "The year does not match the museum wing. The fix discards the inconsistent value."]
  ];
  function L(s) {
    if (lang === "fr" || typeof s !== "string") return s;
    for (var i = 0; i < DATA_EN.length; i++) if (DATA_EN[i][0].test(s)) return s.replace(DATA_EN[i][0], DATA_EN[i][1]);
    return s;
  }
  function pct(ev) { return ev.totalInputRecords ? (ev.count / ev.totalInputRecords) * 100 : 0; }

  var USER_KEY = "dd_user_dataset_v1", MAX_ROWS = 5000, MAX_BYTES = 1048576;
  var EXAMPLE = "id,title,year,wing,source\nU-01,First satellite photo,2008,2006-2016,Family archive\nU-02,Open-source robot,2019,2017-2026,School lab\nU-03,Solar kitchen,2035,2027-2046,Local museum\nU-03,Solar kitchen (copy),2035,2027-2046,Import\nU-04,Lost memory,,2027-2046,Fragile tape\nU-05,Impossible date,2090,2027-2046,Unknown";
  var userRecs = (function () { try { var a = JSON.parse(store(USER_KEY) || "null"); return Array.isArray(a) && a.length ? a : null; } catch (e) { return null; } })();
  function saveUser(r) { userRecs = r; store(USER_KEY, JSON.stringify(r)); }
  function clearUser() { userRecs = null; try { localStorage.removeItem(USER_KEY); } catch (e) {} }
  function userMode() { return !!userRecs; }
  function getRecords() { return userRecs || DD_BASE_RECORDS; }

  var typeIssues = 0, lastTypeIssues = 0;
  function toYear(v) {
    if (v == null) return null;
    if (typeof v === "number") { if (!isFinite(v) || Math.floor(v) !== v) { typeIssues++; return NaN; } return v; }
    if (typeof v !== "string") { typeIssues++; return NaN; }
    var s = v.trim(); if (!s) return null;
    if (/^-?\d+$/.test(s)) return Number(s);
    typeIssues++; return NaN;
  }
  function csvCell(v) {
    var isNum = typeof v === "number" && isFinite(v);
    v = v == null ? "" : String(v);
    if (!isNum && /^[=+\-@\t\r]/.test(v)) v = "'" + v;   // block spreadsheet formula injection
    return '"' + v.replace(/"/g, '""') + '"';
  }
  function wingForYear(y) {
    if (typeof y !== "number" || isNaN(y)) return "";
    if (y >= 2006 && y <= 2016) return "2006-2016"; if (y >= 2017 && y <= 2026) return "2017-2026"; if (y >= 2027 && y <= 2046) return "2027-2046"; return "";
  }
  function str(v) { if (v == null) return ""; if (typeof v === "string" || (typeof v === "number" && isFinite(v))) return String(v).trim(); typeIssues++; return ""; }
  function norm(o) { var y = toYear(o.year), w = str(o.wing); return { id: str(o.id), title: str(o.title), year: y, wing: w || wingForYear(y), source: str(o.source) }; }
  function splitCsv(text, d) {
    var rows = [], row = [], f = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === d) { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); f = ""; rows.push(row); row = []; }
      else f += c;
    }
    row.push(f); rows.push(row);
    return rows.filter(function (r) { return r.some(function (x) { return x.trim() !== ""; }); });
  }
  var ALIAS = { id: ["id"], title: ["title", "titre", "name", "nom"], year: ["year", "annee", "année"], wing: ["wing", "aile"], source: ["source"] };
  function parseData(text, ext) {
    typeIssues = 0; lastTypeIssues = 0;
    text = String(text || "").replace(/^\uFEFF/, "").trim();
    if (!text) throw new Error("parseEmpty");
    if (/\u0000/.test(text)) throw new Error("notText");
    var recs;
    if (ext === "json" && text[0] !== "[" && text[0] !== "{") throw new Error("parseErr");
    if (text[0] === "[" || text[0] === "{") {
      var j; try { j = JSON.parse(text); } catch (e) { throw new Error("parseErr"); }
      if (!Array.isArray(j)) j = j && j.records;
      if (!Array.isArray(j)) throw new Error("parseErr");
      recs = j.filter(function (o) { return o && typeof o === "object"; }).map(norm);
    } else {
      var first = text.split(/\r?\n/)[0], best = ",", max = -1;
      if (ext === "tsv") best = "\t"; else [",", ";", "\t"].forEach(function (d) { var n = first.split(d).length; if (n > max) { max = n; best = d; } });
      var rows = splitCsv(text, best), idx = { id: 0, title: 1, year: 2, wing: 3, source: 4 };
      var head = rows[0].map(function (h) { return h.trim().toLowerCase(); }), map = {};
      Object.keys(ALIAS).forEach(function (k) { ALIAS[k].forEach(function (a) { if (map[k] === undefined && head.indexOf(a) !== -1) map[k] = head.indexOf(a); }); });
      if ((map.id === undefined || map.title === undefined) && rows[0].length < 2) throw new Error("parseErr");
      if (map.id !== undefined && map.title !== undefined) { idx = { id: map.id, title: map.title, year: map.year, wing: map.wing, source: map.source }; rows = rows.slice(1); }
      recs = rows.map(function (r) {
        var g = function (k) { return idx[k] === undefined ? "" : r[idx[k]]; };
        return norm({ id: g("id"), title: g("title"), year: g("year"), wing: g("wing"), source: g("source") });
      });
    }
    if (!recs.length) throw new Error("parseEmpty");
    if (recs.length > MAX_ROWS) throw new Error("tooMany");
    lastTypeIssues = typeIssues;
    return recs;
  }

  function init() {
    var statics = [], walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = walker.nextNode())) {
      if (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) continue;
      var k = n.nodeValue.trim();
      if (k && Object.prototype.hasOwnProperty.call(FR, k)) statics.push({ node: n, orig: n.nodeValue, key: k });
    }

    var side = $("ddSide"), menu = $("ddMenu");
    if (menu && side) {
      menu.addEventListener("click", function () { side.classList.toggle("open"); });
      side.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () { side.classList.remove("open"); });
      });
    }

    var top = document.querySelector(".top"), themeBtn, langBtn;
    if (top) {
      var ctrl = el("div", "ctrl");
      themeBtn = el("button", "ico-theme"); themeBtn.type = "button"; themeBtn.id = "ddTheme";
      themeBtn.innerHTML = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><svg class="moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      langBtn = el("button"); langBtn.type = "button"; langBtn.id = "ddLang";
      ctrl.appendChild(themeBtn); ctrl.appendChild(langBtn); top.appendChild(ctrl);
      themeBtn.addEventListener("click", function () {
        var rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!rm) { document.documentElement.classList.add("theme-anim"); setTimeout(function () { document.documentElement.classList.remove("theme-anim"); }, 600); }
        theme = theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", theme); store(THEME_KEY, theme); chrome();
      });
      langBtn.addEventListener("click", function () {
        lang = lang === "fr" ? "en" : "fr"; document.documentElement.lang = lang; store(LANG_KEY, lang); apply();
      });
    }

    var hasEval = typeof ddEvaluateExhibits === "function";
    var state = { selected: "duplicate", current: null, statusMsg: "", statusErr: false, stamp: null, msg: null, userStatusMsg: "", userStatusErr: false };

    function set(id, v) { var e = $(id); if (e) e.textContent = v; }

    function chrome() {
      if (themeBtn) { var lbl = theme === "dark" ? t().themeToLight : t().themeToDark; themeBtn.setAttribute("aria-label", lbl); themeBtn.title = lbl; }
      if (langBtn) { langBtn.textContent = t().langBtn; langBtn.setAttribute("aria-label", t().langLabel); }
      if (menu) menu.setAttribute("aria-label", t().menu);
    }

    function applyStatic() {
      statics.forEach(function (s) {
        s.node.nodeValue = lang === "fr" ? s.orig.replace(s.key, FR[s.key]) : s.orig;
      });
      Object.keys(PLACEHOLDERS).forEach(function (id) { var ph = $(id); if (ph) ph.setAttribute("placeholder", PLACEHOLDERS[id][lang]); });
      var h1 = document.querySelector("h1"), brand = lang === "fr" ? "Dépôt des Vestiges" : "Repository of Remnants";
      if (h1) document.title = h1.textContent + " · " + brand;
    }

    function renderDashboard(ev) {
      if (!$("ddTotal")) return;
      set("ddTotal", ev.count);
      set("ddTotalSub", t().totalSub(ev.totalInputRecords) + (userMode() ? " · " + t().mine : ""));
      set("ddReliability", pct(ev).toFixed(1) + "%");
      var bar = $("ddBar"); if (bar) bar.style.width = pct(ev) + "%";
      var wings = $("ddWings");
      if (wings) {
        wings.textContent = "";
        var by = {};
        ev.validItems.forEach(function (r) { (by[r.wing] = by[r.wing] || []).push(r); });
        var order = ["2006-2016", "2017-2026", "2027-2046"];
        Object.keys(by).sort(function (x, y) { var i = order.indexOf(x), j = order.indexOf(y); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }).forEach(function (w) {
          var d = el("div", "wing"); d.appendChild(el("b", "", by[w].length)); d.appendChild(el("span", "", w || "—")); wings.appendChild(d);
        });
      }
      var log = ddGetAuditLog(), pending = log.filter(function (e) { return e.decision === "TO_VERIFY"; }).length;
      set("ddAlert", ev.issues.length ? t().issues(ev.issues.length) : t().none);
      set("ddAlertSub", t().alertSub(log.length, pending));
    }

    function renderInspector(ev) {
      var body = $("ddRecords"); if (!body) return;
      var box = $("ddIssues");
      body.textContent = ""; if (box) box.textContent = "";
      getRecords().slice(0, 200).forEach(function (r) {
        var iss = ev.issues.filter(function (i) { return i.record === r; })[0], tr = el("tr");
        [r.id, r.title, r.year, r.wing, r.source].forEach(function (v) { tr.appendChild(el("td", "", v)); });
        tr.appendChild(el("td", iss ? "bad" : "ok", iss ? iss.reasons.map(L).join("; ") : t().valid));
        body.appendChild(tr);
      });
      if (box) {
        if (!ev.issues.length) box.appendChild(el("p", "ok", t().noAnomaly));
        ev.issues.forEach(function (i) {
          var d = el("div", "issue"); d.appendChild(el("b", "", i.record.id + " — " + i.record.title));
          d.appendChild(el("p", "sub", i.reasons.map(L).join("; "))); box.appendChild(d);
        });
      }
      set("ddInspTotal", ev.totalInputRecords); set("ddInspAnomaly", ev.issues.length); set("ddInspIntegrity", pct(ev).toFixed(1) + "%");
      set("ddStamp", state.stamp ? t().stamp + state.stamp : "");
    }

    function renderSimulation() {
      if (!$("ddLaunch")) return;
      var c = state.current;
      if (c) {
        set("ddOriginal", c.initialResult); set("ddCorrected", c.correctedResult);
        set("ddDelta", t().delta(c.delta)); set("ddAnomalyTitle", L(c.anomalyTitle)); set("ddExplain", L(c.anomalyDetail));
      }
      var savedEl = $("ddSaved");
      if (savedEl) { savedEl.textContent = state.statusMsg; savedEl.className = state.statusErr ? "bad" : "sub"; }
    }

    function renderHistory() {
      var logEl = $("ddLog"); if (!logEl) return;
      var log = ddGetAuditLog(); logEl.textContent = "";
      set("ddLogCount", t().count(log.length));
      if (!log.length) logEl.appendChild(el("p", "sub", t().noLog));
      log.forEach(function (d) {
        var row = el("div", "entry" + (d.decision === "ACCEPTED" ? "" : " verify")), left = el("div");
        var motif = (!d.motif || d.motif === "Aucun motif précisé" || d.motif === "No reason given") ? t().noMotif : d.motif;
        left.appendChild(el("b", "", t()[d.decision === "ACCEPTED" ? "ACCEPTED" : "TO_VERIFY"]));
        left.appendChild(el("p", "", L(d.anomalyTitle)));
        left.appendChild(el("p", "sub", t().reason + motif + " · " + d.timestamp + " · " + d.id));
        row.appendChild(left); row.appendChild(el("span", "pill", d.initialResult + " → " + d.correctedResult)); logEl.appendChild(row);
      });
    }

    function simOk() { return userMode() && ddEvaluateExhibits(getRecords()).count >= 2; }
    function simRecords() { return simOk() ? getRecords() : undefined; }
    function renderUser(ev) {
      var d = $("ddDataset"); if (!d) return;
      var u = userMode();
      d.textContent = u ? t().datasetUser(getRecords().length) : t().datasetSample;
      var panel = $("ddUserDecision"); if (panel) panel.hidden = !u;
      set("ddUserSummary", t().userSummary(ev.totalInputRecords, ev.count));
      var usEl = $("ddUserSaved");
      if (usEl) { usEl.textContent = state.userStatusMsg; usEl.className = state.userStatusErr ? "bad" : "sub"; }
      set("ddImportMsg", state.msg ? state.msg() : "");
    }
    function renderSimNote() {
      if (!$("ddLaunch")) return;
      var note = $("ddSimNote");
      if (!userMode()) { if (note) note.textContent = ""; return; }
      if (!note) { note = el("p", "sub"); note.id = "ddSimNote"; var sc = document.querySelector(".scenarios"); if (sc) sc.parentNode.insertBefore(note, sc); }
      note.textContent = simOk() ? t().simUser : t().simFallback;
    }

    function apply() {
      chrome(); applyStatic();
      if (hasEval) {
        var ev = ddEvaluateExhibits(getRecords());
        set("ddRule", L(ev.rule));
        renderDashboard(ev); renderInspector(ev); renderUser(ev); renderSimNote(); renderSimulation(); renderHistory();
      }
    }

    if (hasEval) {
      var input = $("ddInput");
      if (input) {
        var analyze = function (text, ext) {
          var recs;
          try { recs = parseData(text, ext); } catch (e) { var code = e.message; state.msg = function () { return t()[code] || t().parseErr; }; apply(); return; }
          saveUser(recs); state.userStatusMsg = ""; state.userStatusErr = false; state.stamp = new Date().toLocaleTimeString();
          var ev = ddEvaluateExhibits(recs);
          var tw = lastTypeIssues;
          state.msg = function () { return t().analyzed(ev.totalInputRecords, ev.count, ev.issues.length) + (tw ? t().typeWarn(tw) : ""); };
          apply();
        };
        var on = function (id, fn) { var b = $(id); if (b) b.addEventListener("click", fn); };
        on("ddAnalyze", function () { analyze(input.value); });
        on("ddExample", function () { input.value = EXAMPLE; analyze(EXAMPLE); });
        on("ddDownload", function () {
          var recs = getRecords();
          var content = (input.value && input.value.trim()) ? input.value :
            "id,title,year,wing,source\n" + recs.map(function (r) {
              return [r.id, r.title, r.year == null ? "" : r.year, r.wing, r.source]
                .map(csvCell).join(",");
            }).join("\n");
          var blob = new Blob(["\uFEFF" + content], { type: "text/csv;charset=utf-8;" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "data-detective-template.csv";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        });
        on("ddUseSample", function () { clearUser(); state.userStatusMsg = ""; state.userStatusErr = false; state.msg = function () { return t().sampleBack; }; apply(); });
        var file = $("ddFile");
        on("ddPick", function () { if (file) file.click(); });
        if (file) file.addEventListener("change", function () {
          var f = file.files && file.files[0]; if (!f) return;
          var mm = /\.([a-z0-9]+)$/i.exec(f.name || ""), ext = mm ? mm[1].toLowerCase() : "";
          var okMime = /^(text\/(csv|plain|tab-separated-values)|application\/json)$/.test(f.type || "");
          if (["csv", "tsv", "json", "txt"].indexOf(ext) === -1 && !(ext === "" && okMime)) { state.msg = function () { return t().badType; }; file.value = ""; apply(); return; }
          if (f.size > MAX_BYTES) { state.msg = function () { return t().tooBig; }; file.value = ""; apply(); return; }
          var rd = new FileReader();
          rd.onload = function () { input.value = String(rd.result || ""); file.value = ""; analyze(input.value, ext); };
          rd.readAsText(f);
        });
        var saveUserDecision = function (decision) {
          var ev = ddEvaluateExhibits(getRecords()), m = $("ddUserMotif");
          var res = ddSaveUserDecision({ anomalyTitle: "Import utilisateur : " + ev.issues.length + " anomalie(s) sur " + ev.totalInputRecords + " lignes", decision: decision, motif: m ? m.value : "", initialResult: ev.totalInputRecords, correctedResult: ev.count });
          if (!res || res.ok === false) { state.userStatusMsg = t().needMotif; state.userStatusErr = true; apply(); return; }
          state.userStatusMsg = t().saved; state.userStatusErr = false; if (m) m.value = ""; apply();
        };
        on("ddUserAccept", function () { saveUserDecision("ACCEPTED"); });
        on("ddUserVerify", function () { saveUserDecision("TO_VERIFY"); });
      }

      function reportData() {
        var ev = ddEvaluateExhibits(getRecords());
        return {
          R: t().rep, ev: ev, when: new Date().toLocaleString(),
          issues: ev.issues.map(function (i) {
            var r = i.record;
            return { id: r.id, title: r.title, year: r.year == null ? "" : r.year, wing: r.wing, source: r.source, reasons: i.reasons.map(L).join("; ") };
          })
        };
      }
      function download(blob, name) {
        var url = URL.createObjectURL(blob), a = document.createElement("a");
        a.href = url; a.download = name;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      }
      function exportCsv() {
        var d = reportData(), R = d.R;
        var cell = csvCell;
        function line(arr) { return arr.map(cell).join(","); }
        var rows = [
          line([R.title]), line([R.generated, d.when]), "",
          line([R.metric, R.value]),
          line([R.submitted, d.ev.totalInputRecords]),
          line([R.anomalies, d.ev.issues.length]),
          line([R.integrity, pct(d.ev).toFixed(1) + "%"]), "",
          line([R.detected]),
          line([R.id, R.titleCol, R.year, R.wing, R.source, R.reasons])
        ];
        d.issues.forEach(function (x) { rows.push(line([x.id, x.title, x.year, x.wing, x.source, x.reasons])); });
        download(new Blob(["\uFEFF" + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" }), "data-detective-report.csv");
      }

      // ---- Minimal dependency-free PDF writer (A4, Helvetica) ----
      var WIN = { 8211: 150, 8212: 151, 8216: 145, 8217: 146, 8220: 147, 8221: 148, 8230: 133, 339: 156, 338: 140, 8364: 128 };
      function latin(sv) {
        var out = "";
        for (var k = 0; k < sv.length; k++) {
          var c = sv.charCodeAt(k), ch;
          if (c < 256) ch = sv.charAt(k); else if (WIN[c]) ch = String.fromCharCode(WIN[c]); else ch = "?";
          if (ch === "\\" || ch === "(" || ch === ")") ch = "\\" + ch;
          else if (ch === "\n" || ch === "\r" || ch === "\t") ch = " ";
          out += ch;
        }
        return out;
      }
      function wrap(text, max) {
        var words = String(text).split(/\s+/), lines = [], cur = "";
        words.forEach(function (w) {
          while (w.length > max) { if (cur) { lines.push(cur); cur = ""; } lines.push(w.slice(0, max)); w = w.slice(max); }
          if (!cur) cur = w; else if ((cur + " " + w).length <= max) cur += " " + w; else { lines.push(cur); cur = w; }
        });
        if (cur) lines.push(cur);
        return lines.length ? lines : [""];
      }
      function buildPdf(items) {
        var pages = [[]], y = 790;
        items.forEach(function (it) {
          var lh = it.size * 1.45 + (it.gap || 0);
          if (y - lh < 56) { pages.push([]); y = 790; }
          y -= lh;
          if (it.text) pages[pages.length - 1].push("BT /" + (it.bold ? "F2" : "F1") + " " + it.size + " Tf 50 " + y.toFixed(1) + " Td (" + latin(it.text) + ") Tj ET");
        });
        var out = "%PDF-1.4\n", off = [];
        function obj(n, body) { off[n] = out.length; out += n + " 0 obj\n" + body + "\nendobj\n"; }
        var kids = pages.map(function (_, i) { return (5 + 2 * i) + " 0 R"; }).join(" ");
        obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
        obj(2, "<< /Type /Pages /Kids [" + kids + "] /Count " + pages.length + " >>");
        obj(3, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
        obj(4, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
        pages.forEach(function (cmds, i) {
          var stream = cmds.join("\n");
          obj(5 + 2 * i, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + (6 + 2 * i) + " 0 R >>");
          obj(6 + 2 * i, "<< /Length " + stream.length + " >>\nstream\n" + stream + "\nendstream");
        });
        var total = 5 + 2 * pages.length, xref = out.length;
        out += "xref\n0 " + total + "\n0000000000 65535 f \n";
        for (var n = 1; n < total; n++) out += ("0000000000" + off[n]).slice(-10) + " 00000 n \n";
        out += "trailer\n<< /Size " + total + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
        var bytes = new Uint8Array(out.length);
        for (var b = 0; b < out.length; b++) bytes[b] = out.charCodeAt(b) & 255;
        return bytes;
      }
      function exportPdf() {
        var d = reportData(), R = d.R, items = [];
        items.push({ text: R.title, size: 20, bold: true, gap: 4 });
        items.push({ text: R.generated + ": " + d.when, size: 10, gap: 14 });
        items.push({ text: R.submitted + ": " + d.ev.totalInputRecords, size: 12 });
        items.push({ text: R.anomalies + ": " + d.ev.issues.length, size: 12 });
        items.push({ text: R.integrity + ": " + pct(d.ev).toFixed(1) + "%", size: 12, gap: 16 });
        items.push({ text: R.detected + " (" + d.issues.length + ")", size: 14, bold: true, gap: 6 });
        d.issues.forEach(function (x) {
          var tl = wrap(x.id + " - " + x.title, 78); tl.forEach(function (l, n) { items.push({ text: l, size: 11, bold: true, gap: n === tl.length - 1 ? 4 : 0 }); });
          wrap(R.year + ": " + x.year + "  |  " + R.wing + ": " + x.wing + "  |  " + R.source + ": " + x.source, 90).forEach(function (l) { items.push({ text: l, size: 10 }); });
          wrap(R.reasons + ": " + x.reasons, 90).forEach(function (l) { items.push({ text: l, size: 10 }); });
          items.push({ text: "", size: 6 });
        });
        download(new Blob([buildPdf(items)], { type: "application/pdf" }), "data-detective-report.pdf");
      }
      var bCsv = $("ddExportCsv"), bPdf = $("ddExportPdf");
      if (bCsv) bCsv.addEventListener("click", exportCsv);
      if (bPdf) bPdf.addEventListener("click", exportPdf);

      // ---- Decision History: export + clear ----
      var bLogCsv = $("ddLogCsv"), bLogPdf = $("ddLogPdf"), bLogClear = $("ddLogClear"), armTimer = null;
      function logMsg(txt) { set("ddLogMsg", txt || ""); }
      function logRows() {
        return ddGetAuditLog().map(function (e) {
          return {
            id: e.id, time: e.timestamp, decision: t()[e.decision === "ACCEPTED" ? "ACCEPTED" : "TO_VERIFY"],
            anomaly: L(e.anomalyTitle), reason: (!e.motif || e.motif === "Aucun motif précisé" || e.motif === "No reason given") ? t().noMotif : e.motif,
            before: e.initialResult, after: e.correctedResult, delta: (e.correctedResult - e.initialResult)
          };
        });
      }
      if (bLogCsv) bLogCsv.addEventListener("click", function () {
        var H = t().hist, rows = logRows();
        if (!rows.length) { logMsg(H.empty); return; }
        logMsg("");
        var out = [csvCell(H.title), [csvCell(H.generated), csvCell(new Date().toLocaleString())].join(","), [csvCell(H.count), csvCell(rows.length)].join(","), "",
          [H.id, H.time, H.decision, H.anomaly, H.reason, H.before, H.after, H.delta].map(csvCell).join(",")];
        rows.forEach(function (r) { out.push([r.id, r.time, r.decision, r.anomaly, r.reason, r.before, r.after, r.delta].map(csvCell).join(",")); });
        download(new Blob(["\uFEFF" + out.join("\r\n")], { type: "text/csv;charset=utf-8;" }), "data-detective-decisions.csv");
      });
      if (bLogPdf) bLogPdf.addEventListener("click", function () {
        var H = t().hist, rows = logRows();
        if (!rows.length) { logMsg(H.empty); return; }
        logMsg("");
        var items = [{ text: H.title, size: 18, bold: true, gap: 4 }, { text: H.generated + ": " + new Date().toLocaleString(), size: 10, gap: 4 }, { text: H.count + ": " + rows.length, size: 12, gap: 14 }];
        rows.forEach(function (r) {
          var head = wrap(r.decision + " - " + r.id, 78);
          head.forEach(function (l, n) { items.push({ text: l, size: 11, bold: true, gap: n === head.length - 1 ? 3 : 0 }); });
          wrap(H.time + ": " + r.time, 90).forEach(function (l) { items.push({ text: l, size: 10 }); });
          wrap(H.anomaly + ": " + r.anomaly, 90).forEach(function (l) { items.push({ text: l, size: 10 }); });
          wrap(H.reason + ": " + r.reason, 90).forEach(function (l) { items.push({ text: l, size: 10 }); });
          items.push({ text: H.before + ": " + r.before + " -> " + H.after + ": " + r.after + "  (" + H.delta + " " + (r.delta > 0 ? "+" : "") + r.delta + ")", size: 10 });
          items.push({ text: "", size: 6 });
        });
        download(new Blob([buildPdf(items)], { type: "application/pdf" }), "data-detective-decisions.pdf");
      });
      if (bLogClear) bLogClear.addEventListener("click", function () {
        var H = t().hist;
        if (!ddGetAuditLog().length) { logMsg(H.empty); return; }
        if (!armTimer) {
          logMsg(H.armed);
          armTimer = setTimeout(function () { armTimer = null; logMsg(""); }, 6000);
          return;
        }
        clearTimeout(armTimer); armTimer = null;
        try { localStorage.removeItem(DD_STORAGE_KEY); } catch (e) {}
        apply(); logMsg(H.cleared);
      });

      var run = $("ddRun");
      if (run) run.addEventListener("click", function () { state.stamp = new Date().toLocaleTimeString(); apply(); });

      var launch = $("ddLaunch");
      if (launch) {
        var buttons = document.querySelectorAll("[data-scenario]");
        Array.prototype.forEach.call(buttons, function (b) {
          if (b.getAttribute("aria-pressed") === "true") state.selected = b.getAttribute("data-scenario");
          b.addEventListener("click", function () {
            state.selected = b.getAttribute("data-scenario");
            Array.prototype.forEach.call(buttons, function (o) { o.setAttribute("aria-pressed", String(o === b)); });
          });
        });
        launch.addEventListener("click", function () {
          state.current = ddReplayAnomaly(state.selected, simRecords()); state.statusMsg = ""; state.statusErr = false;
          ["ddAccept", "ddVerify"].forEach(function (id) { var b = $(id); if (b) b.disabled = false; });
          renderSimulation();
        });
        var save = function (decision) {
          if (!state.current) return;
          var m = $("ddMotif");
          var res = ddSaveUserDecision({ anomalyTitle: state.current.anomalyTitle, decision: decision, motif: m ? m.value : "", initialResult: state.current.initialResult, correctedResult: state.current.correctedResult });
          if (!res || res.ok === false) { state.statusMsg = t().needMotif; state.statusErr = true; renderSimulation(); return; }
          state.statusMsg = t().saved; state.statusErr = false; if (m) m.value = ""; renderSimulation();
        };
        var a = $("ddAccept"), v = $("ddVerify");
        if (a) a.addEventListener("click", function () { save("ACCEPTED"); });
        if (v) v.addEventListener("click", function () { save("TO_VERIFY"); });
      }
    }

    apply();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();