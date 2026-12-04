/** @OnlyCurrentDoc */

const SECRET = 'Bichon2026exit2'; // Ne publie pas ce fichier sur un dépôt GitHub public
const PLUS_RECENT_A_DROITE = false; // false = respecte l'ordre de gauche à droite du Google Sheet (les onglets les plus à gauche tout en haut)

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
  // Ignore les onglets masqués ainsi que l'onglet "Template"
  const tabs = ss.getSheets().filter(function (sh) {
    const name = sh.getName().trim();
    return !sh.isSheetHidden() && !/^template$/i.test(name);
  });

  // Chaque onglet devient un filtre dans l'ordre exact de gauche à droite
  const decks = [];
  tabs.forEach(function (sh) {
    const raw = sh.getDataRange().getDisplayValues();
    if (raw.length < 2) return;

    const h = raw[0].map(function (x) { return String(x).trim().toLowerCase(); });
    let iFr  = findCol_(h, /^(fran[cç]ais|french|fr|mot|mots|word|expression|vocabulaire|vocab|法文|法語|法语)$|mot\s*en\s*fran[cç]ais|fran[cç]ais|french|\(fr\)|法文|法語|法语/i);
    let iEn  = findCol_(h, /^(anglais|english|en|meaning|d[eé]finition|英文|英語|英语)$|mot\s*en\s*anglais|anglais|english|\(en\)|英文|英語|英语/i);
    let iZh  = findCol_(h, /^(mandarin|chinois|chinese|zh|hanzi|中文|正體中文|繁體中文|漢語|汉语)$|mot\s*en\s*mandarin|mandarin|chinois|chinese|\(zh[-_]?tw\)|\(zh\)|中文|繁體|正體/i);
    let iPos = findCol_(h, /^(nature|nature\s*du\s*mot|pos|part\s*of\s*speech|cat[eé]gorie\s*grammaticale|classe\s*grammaticale|type|詞性|词性)$/i);
    let iEx  = findCol_(h, /^(exemple|example|exemples|examples|phrase|sentence|usage|contexte|cas\s*d['’]utilisation|例句|用法|ex\.?)/i);
    let iTg  = findCol_(h, /^(tags?|lesson|le[cç]on|unit|category|cat[eé]gorie|[eé]tiquettes?)$/i);

    // Fallback par position exacte du classeur :
    // Col A (0): français | Col C (2): anglais | Col D (3): mandarin | Col E (4): nature | Col F (5): exemple
    if (iFr < 0) iFr = 0;
    if (iEn < 0 && h.length >= 3) iEn = 2;
    if (iZh < 0 && h.length >= 4) iZh = 3;
    if (iPos < 0 && h.length >= 5) iPos = 4;
    if (iEx < 0 && h.length >= 6) iEx = 5;

    const rows = [['french', 'english', 'chinese', 'pos', 'example', 'tags']];
    for (var r = 1; r < raw.length; r++) {
      const row = raw[r];
      const fr = String(row[iFr] || '').trim();
      if (!fr) continue;
      rows.push([
        fr,
        iEn >= 0 && iEn < row.length ? String(row[iEn] || '').trim() : '',
        iZh >= 0 && iZh < row.length ? String(row[iZh] || '').trim() : '',
        iPos >= 0 && iPos < row.length ? String(row[iPos] || '').trim() : '',
        iEx >= 0 && iEx < row.length ? String(row[iEx] || '').trim() : '',
        iTg >= 0 && iTg < row.length ? String(row[iTg] || '').trim() : ''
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
