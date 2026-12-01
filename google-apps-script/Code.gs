/** @OnlyCurrentDoc */

const SECRET = 'MONCODESECRET'; // Remplace par ton propre code secret
const PLUS_RECENT_A_DROITE = false; // true = onglet le plus à droite en premier ; false = ordre normal des onglets

function findCol_(headers, rx) {
  for (var i = 0; i < headers.length; i++) {
    if (rx.test(headers[i])) return i;
  }
  return -1;
}

function doGet(e) {
  const key = (e && e.parameter && e.parameter.key) ? String(e.parameter.key) : '';
  if (key !== SECRET) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: 'Accès refusé' }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tabs = ss.getSheets().filter(function (sh) {
    return !sh.isSheetHidden();
  });

  // Chaque onglet visible non vide devient un deck distinct
  const decks = [];
  tabs.forEach(function (sh) {
    const raw = sh.getDataRange().getDisplayValues();
    if (raw.length < 2) return;

    const h = raw[0].map(function (x) { return String(x).trim().toLowerCase(); });
    let iFr = findCol_(h, /^(fran[cç]ais|french|fr|mot|mots|word|expression|vocabulaire|vocab|法文|法語|法语)$|fran[cç]ais|french|\(fr\)|法文|法語|法语/i);
    let iZh = findCol_(h, /^(chinois|chinese|zh|hanzi|中文|正體中文|繁體中文|漢語|汉语)$|chinois|chinese|\(zh[-_]?tw\)|\(zh\)|中文|繁體|正體/i);
    let iEn = findCol_(h, /^(anglais|english|en|meaning|d[eé]finition|英文|英語|英语)$|anglais|english|\(en\)|英文|英語|英语/i);
    let iEx = findCol_(h, /^(exemple|example|exemples|examples|phrase|sentence|usage|contexte|cas\s*d['’]utilisation|例句|用法|ex\.?)$/i);
    let iTg = findCol_(h, /^(tags?|lesson|le[cç]on|unit|category|cat[eé]gorie|[eé]tiquettes?)$/i);

    // Fallback par position si certains en-têtes ne sont pas reconnus :
    // 0: français, 1: chinois, 2: anglais, 3: exemple
    if (iFr < 0) iFr = 0;
    if (iZh < 0 && h.length >= 2 && iEn !== 1 && iEx !== 1) iZh = 1;
    if (iEn < 0 && h.length >= 3 && iZh !== 2 && iEx !== 2) iEn = 2;
    if (iEx < 0 && h.length >= 4 && iZh !== 3 && iEn !== 3 && iTg !== 3) iEx = 3;

    const rows = [['french', 'english', 'chinese', 'example', 'tags']];
    for (var r = 1; r < raw.length; r++) {
      const row = raw[r];
      const fr = String(row[iFr] || '').trim();
      if (!fr) continue;
      rows.push([
        fr,
        iEn >= 0 ? String(row[iEn] || '').trim() : '',
        iZh >= 0 ? String(row[iZh] || '').trim() : '',
        iEx >= 0 ? String(row[iEx] || '').trim() : '',
        iTg >= 0 ? String(row[iTg] || '').trim() : ''
      ]);
    }

    if (rows.length > 1) {
      decks.push({ name: sh.getName().trim(), rows: rows });
    }
  });

  if (PLUS_RECENT_A_DROITE) decks.reverse();

  return ContentService
    .createTextOutput(JSON.stringify({ decks: decks }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * BONUS OPTIONNEL :
 * Remplit automatiquement les cellules vides de la colonne "exemple" dans ton Google Sheet
 * avec des phrases naturelles générées par Gemini, pour les sauvegarder définitivement.
 *
 * Configuration (une seule fois) :
 * 1. Dans Apps Script : Paramètres du projet -> Propriétés du script -> Ajouter :
 *    Propriété : GEMINI_API_KEY | Valeur : ta clé API Google AI Studio
 * 2. Sélectionne la fonction "remplirExemplesManquants" en haut et clique sur "Exécuter".
 */
function remplirExemplesManquants() {
  const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!apiKey) {
    throw new Error('Ajoute GEMINI_API_KEY dans Paramètres du projet > Propriétés du script.');
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tabs = ss.getSheets().filter(function (sh) { return !sh.isSheetHidden(); });
  let count = 0;

  tabs.forEach(function (sh) {
    const raw = sh.getDataRange().getDisplayValues();
    if (raw.length < 2) return;
    const h = raw[0].map(function (x) { return String(x).trim().toLowerCase(); });
    let iFr = findCol_(h, /^(fran[cç]ais|french|fr|mot|mots|word|expression|vocabulaire|vocab|法文|法語|法语)$|fran[cç]ais|french|\(fr\)|法文|法語|法语/i);
    let iZh = findCol_(h, /^(chinois|chinese|zh|hanzi|中文|正體中文|繁體中文|漢語|汉语)$|chinois|chinese|\(zh[-_]?tw\)|\(zh\)|中文|繁體|正體/i);
    let iEn = findCol_(h, /^(anglais|english|en|meaning|d[eé]finition|英文|英語|英语)$|anglais|english|\(en\)|英文|英語|英语/i);
    let iEx = findCol_(h, /^(exemple|example|exemples|examples|phrase|sentence|usage|contexte|cas\s*d['’]utilisation|例句|用法|ex\.?)$/i);
    if (iFr < 0) iFr = 0;
    if (iEx < 0) return; // Ne touche pas aux onglets sans colonne exemple

    for (var r = 1; r < raw.length; r++) {
      const fr = String(raw[r][iFr] || '').trim();
      const ex = String(raw[r][iEx] || '').trim();
      if (!fr || ex) continue;

      const en = iEn >= 0 ? String(raw[r][iEn] || '').trim() : '';
      const zh = iZh >= 0 ? String(raw[r][iZh] || '').trim() : '';
      const prompt = 'Écris UNE seule phrase d\'exemple courte et naturelle en français utilisant « ' + fr + ' »'
        + (en || zh ? ' (' + [en, zh].filter(Boolean).join(' / ') + ')' : '')
        + '. Réponds uniquement par la phrase en français, sans guillemets ni traduction.';

      const resp = UrlFetchApp.fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(apiKey),
        {
          method: 'post',
          contentType: 'application/json',
          payload: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 80 }
          }),
          muteHttpExceptions: true
        }
      );

      if (resp.getResponseCode() === 200) {
        const json = JSON.parse(resp.getContentText());
        const txt = (((json.candidates || [])[0] || {}).content || {}).parts?.[0]?.text || '';
        const clean = txt.trim().replace(/^["«“]|["»”]$/g, '').trim();
        if (clean) {
          sh.getRange(r + 1, iEx + 1).setValue(clean);
          count++;
          Utilities.sleep(300);
        }
      }
    }
  });

  Logger.log(count + ' exemple(s) ajouté(s).');
}
