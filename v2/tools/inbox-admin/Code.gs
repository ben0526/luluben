/* LULUBEN Inbox Admin 0.1 — separate owner-only Apps Script project. */
const ADMIN_HEADERS = ['Received_at','Receipt','Status','Name','Email','Project_type','Message','Consent'];
const ADMIN_STATES = ['NEW','READ','REPLIED','ARCHIVED'];
const ADMIN_LIMIT = 200;
function requireAdmin_() {
  const p = PropertiesService.getScriptProperties();
  const norm = v => String(v || '').trim().toLowerCase();
  const expected = norm(p.getProperty('ADMIN_EMAIL'));
  const active = norm(Session.getActiveUser().getEmail());
  const effective = norm(Session.getEffectiveUser().getEmail());
  if (!expected || !active || active !== expected || effective !== expected) throw new Error('拒絕存取：請使用指定的管理者帳號。');
  return p;
}
function adminSheet_(p) {
  const id = p.getProperty('INBOX_ID');
  if (!id) throw new Error('尚未設定 INBOX_ID。');
  const sheet = SpreadsheetApp.openById(id).getSheetByName('Inbox');
  if (!sheet || sheet.getLastColumn() !== ADMIN_HEADERS.length || JSON.stringify(sheet.getRange(1,1,1,8).getValues()[0]) !== JSON.stringify(ADMIN_HEADERS)) throw new Error('Inbox 欄位不符，停止操作。');
  return sheet;
}
function doGet() {
  try { requireAdmin_(); }
  catch (_) { return HtmlService.createHtmlOutput('<h1>Access denied.</h1><p>僅限指定管理者。</p>').setTitle('Access denied'); }
  return HtmlService.createHtmlOutputFromFile('Admin').setTitle('LULUBEN — Private Inbox').addMetaTag('viewport','width=device-width, initial-scale=1');
}
function adminList() {
  const p = requireAdmin_();
  const sheet = adminSheet_(p);
  const total = Math.max(0,sheet.getLastRow()-1), count = Math.min(total,ADMIN_LIMIT);
  const rows = count ? sheet.getRange(total-count+2,1,count,8).getValues() : [];
  const items = rows.reverse().filter(r=>r[1]).map(r=>({received:r[0] instanceof Date ? r[0].toISOString() : String(r[0]||''),receipt:String(r[1]),status:String(r[2]),name:String(r[3]),email:String(r[4]),type:String(r[5]),message:String(r[6]),consent:String(r[7])}));
  return {items,total,limit:ADMIN_LIMIT};
}
function adminSetStatus(receipt, next, expected) {
  const p = requireAdmin_();
  if (typeof receipt !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(receipt) || !ADMIN_STATES.includes(next) || !ADMIN_STATES.includes(expected)) throw new Error('不支援的狀態或編號。');
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const sheet = adminSheet_(p), n = sheet.getLastRow()-1;
    if (n < 1) throw new Error('找不到留言。');
    const hits = sheet.getRange(2,2,n,1).createTextFinder(receipt).matchEntireCell(true).matchCase(true).findAll();
    if (hits.length !== 1) throw new Error('找不到唯一留言，停止操作。');
    const row = hits[0].getRow(), current = sheet.getRange(row,2,1,2).getValues()[0];
    if (current[0] !== receipt || current[1] !== expected) throw new Error('留言狀態已變更，請重新整理。');
    sheet.getRange(row,3).setValue(next);
    SpreadsheetApp.flush();
    return {ok:true,receipt,status:next};
  } finally { lock.releaseLock(); }
}
