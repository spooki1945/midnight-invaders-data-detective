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
    "Our commitment: transparent, reliable and trustworthy data.": "Notre engagement : des données transparentes, fiables et dignes de confiance."
  };
  var PLACEHOLDER = { en: "Why do you accept or defer this correction?", fr: "Pourquoi acceptez-vous ou différez-vous cette correction ?" };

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
      themeToLight: "Passer au thème clair", themeToDark: "Passer au thème sombre", langBtn: "EN", langLabel: "Switch to English", menu: "Menu"
    }
  };
  function t() { return T[lang]; }

  var DATA_EN = [
    [/^Règle : .*$/, "Rule: count only exhibits with a unique ID, a non-empty title and a valid year between 2006 and 2046 matching the museum wing."],
    [/^ID manquant$/, "Missing ID"], [/^Doublon de l'ID "(.+)"$/, 'Duplicate ID "$1"'], [/^Titre manquant$/, "Missing title"],
    [/^Année manquante ou invalide$/, "Missing or invalid year"],
    [/^Année (\d+) hors plage \(2006-2046\)$/, "Year $1 out of range (2006-2046)"],
    [/^Année (\d+) incohérente avec l'aile "(.+)"$/, 'Year $1 inconsistent with wing "$2"'],
    [/^Doublon détecté sur l'ID "(.+)"$/, 'Duplicate detected on ID "$1"'],
    [/^Donnée manquante \(année absente sur "(.+)"\)$/, 'Missing data (year absent on "$1")'],
    [/^Donnée incohérente \(année 2045 dans l'aile "(.+)"\)$/, 'Inconsistent data (year 2045 in wing "$1")'],
    [/^La même œuvre apparaît deux fois\..*$/, "The same exhibit appears twice. The fix removes the duplicate so the result is not inflated."],
    [/^Un souvenir de 2046 n'a pas d'année exploitable\..*$/, "A 2046 memory has no usable year. The fix excludes the incomplete entry."],
    [/^L'année ne correspond pas à l'aile du musée\..*$/, "The year does not match the museum wing. The fix discards the inconsistent value."]
  ];
  function L(s) {
    if (lang === "fr" || typeof s !== "string") return s;
    for (var i = 0; i < DATA_EN.length; i++) if (DATA_EN[i][0].test(s)) return s.replace(DATA_EN[i][0], DATA_EN[i][1]);
    return s;
  }
  function pct(ev) { return ev.totalInputRecords ? (ev.count / ev.totalInputRecords) * 100 : 0; }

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
    var state = { selected: "duplicate", current: null, statusMessage: "", statusError: false, stamp: null };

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
      var ph = $("ddMotif"); if (ph) ph.setAttribute("placeholder", PLACEHOLDER[lang]);
      var h1 = document.querySelector("h1"), brand = lang === "fr" ? "Dépôt des Vestiges" : "Repository of Remnants";
      if (h1) document.title = h1.textContent + " · " + brand;
    }

    function renderDashboard(ev) {
      if (!$("ddTotal")) return;
      set("ddTotal", ev.count);
      set("ddTotalSub", t().totalSub(ev.totalInputRecords));
      set("ddReliability", pct(ev).toFixed(1) + "%");
      var bar = $("ddBar"); if (bar) bar.style.width = pct(ev) + "%";
      var wings = $("ddWings");
      if (wings) {
        wings.textContent = "";
        var by = {};
        ev.validItems.forEach(function (r) { (by[r.wing] = by[r.wing] || []).push(r); });
        Object.keys(by).forEach(function (w) {
          var d = el("div", "wing"); d.appendChild(el("b", "", by[w].length)); d.appendChild(el("span", "", w)); wings.appendChild(d);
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
      DD_BASE_RECORDS.forEach(function (r) {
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
      if (savedEl) {
        savedEl.textContent = state.statusMessage;
        savedEl.className = state.statusError ? "bad" : "sub";
      }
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

    function apply() {
      chrome(); applyStatic();
      if (hasEval) {
        var ev = ddEvaluateExhibits();
        var ruleText = L(ev.rule);
        set("ddRule", ruleText);
        set("ddRuleBottom", ruleText);
        renderDashboard(ev); renderInspector(ev); renderSimulation(); renderHistory();
      }
    }

    if (hasEval) {
      var run = $("ddRun");
      if (run) run.addEventListener("click", function () { state.stamp = new Date().toLocaleTimeString(); renderInspector(ddEvaluateExhibits()); });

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
          state.current = ddReplayAnomaly(state.selected);
          state.statusMessage = "";
          state.statusError = false;
          ["ddAccept", "ddVerify"].forEach(function (id) { var b = $(id); if (b) b.disabled = false; });
          renderSimulation();
        });
        var save = function (decision) {
          if (!state.current) return;
          var m = $("ddMotif");
          var res = ddSaveUserDecision({
            anomalyTitle: state.current.anomalyTitle,
            decision: decision,
            motif: m ? m.value : "",
            initialResult: state.current.initialResult,
            correctedResult: state.current.correctedResult
          });
          if (!res || res.ok === false) {
            state.statusMessage = t().needMotif;
            state.statusError = true;
            renderSimulation();
            return;
          }
          state.statusMessage = t().saved;
          state.statusError = false;
          if (m) m.value = "";
          renderSimulation();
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