// data-detective.js — Data Detective core logic for the 2006-2046 Museum

const DD_STORAGE_KEY = "midnight_invaders_data_detective_log_v1";

const DD_BASE_RECORDS = [
  { id: "EX-01", title: "Smartphone tactile", year: 2007, wing: "2006-2016", source: "Archive 2007" },
  { id: "EX-02", title: "Réseaux neuronaux profonds", year: 2012, wing: "2006-2016", source: "Archive 2012" },
  { id: "EX-03", title: "Modèles ouverts & agents", year: 2023, wing: "2017-2026", source: "Archive 2023" },
  { id: "EX-04", title: "Micro-réseaux énergétiques locaux", year: 2031, wing: "2027-2046", source: "Mémoire 2046 (fragile)" },
  { id: "EX-05", title: "Dessalement solaire modulaire", year: 2038, wing: "2027-2046", source: "Mémoire 2046 (fragile)" }
];

const DD_CALCULATION_RULE =
  "Règle : compter uniquement les œuvres avec un ID unique, un titre non vide et une année valide entre 2006 et 2046 correspondant à l'aile du musée.";

function ddIsValidYearForWing(year, wing) {
  if (typeof year !== "number" || Number.isNaN(year) || year < 2006 || year > 2046) {
    return false;
  }
  if (wing === "2006-2016") return year >= 2006 && year <= 2016;
  if (wing === "2017-2026") return year >= 2017 && year <= 2026;
  if (wing === "2027-2046") return year >= 2027 && year <= 2046;
  return true;
}

function ddEvaluateExhibits(records = DD_BASE_RECORDS) {
  const seenIds = new Set();
  const validItems = [];
  const issues = [];

  records.forEach((item, index) => {
    const reasons = [];

    if (!item.id || String(item.id).trim() === "") {
      reasons.push("ID manquant");
    } else if (seenIds.has(item.id)) {
      reasons.push(`Doublon de l'ID "${item.id}"`);
    }

    if (!item.title || String(item.title).trim() === "") {
      reasons.push("Titre manquant");
    }

    if (typeof item.year !== "number" || Number.isNaN(item.year)) {
      reasons.push("Année manquante ou invalide");
    } else if (item.year < 2006 || item.year > 2046) {
      reasons.push(`Année ${item.year} hors plage (2006-2046)`);
    } else if (!ddIsValidYearForWing(item.year, item.wing)) {
      reasons.push(`Année ${item.year} incohérente avec l'aile "${item.wing}"`);
    }

    if (reasons.length > 0) {
      issues.push({ index, record: item, reasons });
    } else {
      seenIds.add(item.id);
      validItems.push(item);
    }
  });

  return {
    rule: DD_CALCULATION_RULE,
    count: validItems.length,
    validItems,
    issues,
    totalInputRecords: records.length
  };
}

function ddReplayAnomaly(scenarioType, records = DD_BASE_RECORDS) {
  // Work only on the valid rows, so existing anomalies are not blamed on the injected one.
  const validRows = ddEvaluateExhibits(Array.isArray(records) ? records : []).validItems;
  const hasKnownWing = (list) => list.some((r) => ["2006-2016", "2017-2026", "2027-2046"].includes(r.wing));
  let sourceList = validRows.length >= 2 ? validRows : DD_BASE_RECORDS;
  if (scenarioType === "inconsistent" && !hasKnownWing(sourceList)) sourceList = DD_BASE_RECORDS;
  const corrupted = sourceList.map((r) => ({ ...r }));
  let anomalyTitle = "";
  let anomalyDetail = "";
  let correctedRecords = [];

  if (scenarioType === "duplicate") {
    corrupted.push({ ...sourceList[0], source: "Doublon importé" });
    anomalyTitle = `Doublon détecté sur l'ID "${sourceList[0].id}"`;
    anomalyDetail =
      "La même œuvre apparaît deux fois. La correction retire le doublon pour éviter de gonfler le résultat.";
    const seen = new Set();
    correctedRecords = corrupted.filter((r) => {
      if (seen.has(r.id)) return false;
      seen.add(r.id);
      return true;
    });
  } else if (scenarioType === "missing") {
    const targetIndex = corrupted.length - 1;
    corrupted[targetIndex] = { ...corrupted[targetIndex], year: null };
    anomalyTitle = `Donnée manquante (année absente sur "${corrupted[targetIndex].id}")`;
    anomalyDetail =
      "Une entrée n'a pas d'année exploitable. La correction exclut l'entrée incomplète.";
    correctedRecords = corrupted.filter(
      (r) => typeof r.year === "number" && !Number.isNaN(r.year)
    );
  } else {
    const t = corrupted.findIndex((r) => ["2006-2016", "2017-2026", "2027-2046"].includes(r.wing));
    const badYear = corrupted[t].wing === "2027-2046" ? 2007 : 2045;
    corrupted[t] = { ...corrupted[t], year: badYear };
    anomalyTitle = `Donnée incohérente (année ${badYear} dans l'aile "${corrupted[t].wing}")`;
    anomalyDetail =
      "L'année ne correspond pas à l'aile du musée. La correction écarte la valeur incohérente.";
    correctedRecords = corrupted.filter((r) => ddIsValidYearForWing(r.year, r.wing));
  }

  const correctedEval = ddEvaluateExhibits(correctedRecords);

  return {
    scenarioType,
    anomalyTitle,
    anomalyDetail,
    initialResult: corrupted.length,
    correctedResult: correctedEval.count,
    delta: correctedEval.count - corrupted.length,
    corruptedRecords: corrupted,
    correctedRecords
  };
}

function ddGetAuditLog() {
  try {
    return JSON.parse(localStorage.getItem(DD_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function ddSaveUserDecision({ anomalyTitle, decision, motif, initialResult, correctedResult }) {
  const cleanMotif = (motif || "").trim();
  if (!cleanMotif) {
    return { ok: false, error: "Veuillez saisir un motif avant d'enregistrer la décision." };
  }

  const validDecision = decision === "ACCEPTED" ? "ACCEPTED" : "TO_VERIFY";
  const entry = {
    id: `DEC-${Date.now()}`,
    timestamp: new Date().toLocaleString([], {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }),
    anomalyTitle,
    decision: validDecision,
    decisionLabel: validDecision === "ACCEPTED" ? "Correction acceptée" : "Laissé à vérifier",
    motif: cleanMotif,
    initialResult,
    correctedResult
  };

  const log = ddGetAuditLog();
  log.unshift(entry);
  try {
    localStorage.setItem(DD_STORAGE_KEY, JSON.stringify(log));
  } catch {
    // Ignore storage errors in restricted browser modes
  }
  return { ok: true, entry, log };
}