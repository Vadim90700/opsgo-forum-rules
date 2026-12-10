/**
 * ОПСГО: отдаёт заголовок, преамбулу и подпись с листа «Шапка и подпись»,
 * а также главы, статьи, наказания и пояснения с листа «Закон».
 * Тестовые строки «трататата» и «биба / боба» пропускаются.
 */
const SPREADSHEET_ID = '1Hr3c3BcW8PHpIVfp0Fh3jMHaZgPZPk7wTgpT8A8qjzw';
const HEADER_SHEET_NAME = 'Шапка и подпись';
const RULES_SHEET_NAME = 'Закон';

function doGet(e) {
  const data = getPageData_();
  const callback = String((e && e.parameter && e.parameter.callback) || '');
  if (callback && !/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/.test(callback)) {
    return ContentService.createTextOutput(JSON.stringify({ error: 'Invalid callback' }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  const body = callback ? callback + '(' + JSON.stringify(data) + ');' : JSON.stringify(data);
  return ContentService.createTextOutput(body).setMimeType(
    callback ? ContentService.MimeType.JAVASCRIPT : ContentService.MimeType.JSON
  );
}

function getPageData_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const headerSheet = ss.getSheetByName(HEADER_SHEET_NAME);
  const rulesSheet = ss.getSheetByName(RULES_SHEET_NAME);
  if (!headerSheet) throw new Error('Не найден лист «' + HEADER_SHEET_NAME + '» в таблице ОПСГО.');
  if (!rulesSheet) throw new Error('Не найден лист «' + RULES_SHEET_NAME + '» в таблице ОПСГО.');
  const header = headerSheet.getRange('B1:B3').getDisplayValues().map(row => row[0] || '');
  const lastRow = rulesSheet.getLastRow();
  const rows = lastRow >= 2 ? rulesSheet.getRange(2, 1, lastRow - 1, 7).getDisplayValues() : [];
  const sections = [];
  let current = null;
  rows.forEach(row => {
    const chapterNumber = String(row[0] || '').trim();
    const chapterName = String(row[1] || '').trim();
    const articleNumber = String(row[2] || '').trim();
    const articleTitle = String(row[3] || '').trim();
    const articleText = String(row[4] || '').trim();
    const punishment = String(row[5] || '').trim();
    const explanation = String(row[6] || '').trim();
    if (/трататата|биба|боба/i.test(row.join(' '))) return;
    if (chapterNumber && chapterName) {
      current = { number: chapterNumber, title: chapterName, articles: [] };
      sections.push(current);
      return;
    }
    if (articleNumber && (articleTitle || articleText) && current) {
      current.articles.push({
        number: articleNumber,
        title: articleTitle,
        text: articleText,
        punishment: punishment,
        explanation: explanation
      });
    }
  });
  return {
    title: header[0], preamble: header[1], signature: header[2],
    sections: sections.filter(section => section.articles.length),
    updatedAt: new Date().toISOString()
  };
}
