/* LULUBEN Inbox 0.2 — dedicated bound spreadsheet only. */
const INBOX_NAME = 'Inbox';
const HEADERS = ['Received_at','Receipt','Status','Name','Email','Project_type','Message','Consent'];
const TYPES = ['Web design','UI / UX','Creative development','Other'];
const LIMIT_DAY = 60;
const LIMIT_WINDOW = 12;

// Run only from the Apps Script editor. Trailing underscore prevents google.script.run access.
function setupInbox_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('請從全新的私人試算表開啟 Apps Script。');
  const p = PropertiesService.getScriptProperties();
  const old = p.getProperty('INBOX_ID');
  if (old && old !== ss.getId()) throw new Error('已綁定其他試算表，停止。');
  p.setProperty('CONTACT_ENABLED','false');
  let sheet = ss.getSheetByName(INBOX_NAME);
  if (!sheet) sheet = ss.insertSheet(INBOX_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1,1,1,HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1,1,1,HEADERS.length).setBackground('#191919').setFontColor('#ffffff').setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(7, 440);
  }
  assertHeaders_(sheet);
  p.setProperty('INBOX_ID',ss.getId());
  console.log('INBOX_READY | CONTACT_ENABLED=false');
}
function assertHeaders_(sheet) {
  if (!sheet || sheet.getLastColumn() !== HEADERS.length || JSON.stringify(sheet.getRange(1,1,1,HEADERS.length).getValues()[0]) !== JSON.stringify(HEADERS)) throw new Error('Inbox schema mismatch');
}
function inbox_() {
  const id = PropertiesService.getScriptProperties().getProperty('INBOX_ID');
  if (!id) throw new Error('Inbox not configured');
  const sheet = SpreadsheetApp.openById(id).getSheetByName(INBOX_NAME);
  assertHeaders_(sheet); return sheet;
}
function enabled_() { return PropertiesService.getScriptProperties().getProperty('CONTACT_ENABLED') === 'true'; }
function validate_(raw) {
  if (!raw || typeof raw !== 'object' || raw.consent !== true || raw.website !== '') return null;
  const field = (k,max) => typeof raw[k] === 'string' && raw[k].length <= max ? raw[k].trim() : '';
  const name = field('name',80), email = field('email',254), type = field('type',60), message = field('message',2000);
  if (!name || !message || !TYPES.includes(type) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return {name,email,type,message};
}
// Escape spreadsheet/CSV formula prefixes, even after spaces/control characters.
function plain_(s) { return /^[\s\u0000-\u001f]*[=+\-@]/.test(s) ? "'"+s : s; }
function append_(sheet, data, status, receipt) {
  sheet.appendRow([new Date(),receipt,status,plain_(data.name),plain_(data.email),plain_(data.type),plain_(data.message),'YES']);
  SpreadsheetApp.flush();
}
function doGet() {
  const t = HtmlService.createTemplateFromFile('Contact');
  t.enabled = enabled_(); t.token = '';
  if (t.enabled) {
    t.token = Utilities.getUuid();
    CacheService.getScriptCache().put('contact:'+t.token,String(Date.now()),600);
  }
  return t.evaluate().setTitle('LULUBEN — Contact').addMetaTag('viewport','width=device-width, initial-scale=1');
}
// Public endpoint only; never returns sheet IDs or inbox content.
function submitContact(raw) {
  const fail = message => ({ok:false,message});
  if (!enabled_()) return fail('目前未開放收件。');
  const data = validate_(raw);
  if (!data || typeof raw.token !== 'string' || !/^[a-f0-9-]{36}$/i.test(raw.token)) return fail('資料不完整或格式不正確。');
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(3000)) return fail('目前忙碌，請稍後再試。');
  let receipt;
  try {
    if (!enabled_()) return fail('目前未開放收件。');
    const cache = CacheService.getScriptCache(), key = 'contact:'+raw.token;
    const issued = Number(cache.get(key));
    if (!issued || Date.now()-issued < 1000 || Date.now()-issued > 600000) return fail('表單已過期或操作太快，請重新整理後再試。');
    const p = PropertiesService.getScriptProperties();
    const now = Date.now(), day = Math.floor(now/86400000), window = Math.floor(now/600000);
    const counter = (k,period) => { const v = (p.getProperty(k)||'').split(':'); return Number(v[0]) === period ? Number(v[1])||0 : 0; };
    const d = counter('CONTACT_DAY',day), w = counter('CONTACT_WINDOW',window);
    if (d >= LIMIT_DAY || w >= LIMIT_WINDOW) return fail('目前收件額度已滿，請稍後再試。');
    const sheet = inbox_();
    // Consume token and quota before writing; do not silently retry ambiguous writes.
    cache.remove(key);
    p.setProperties({CONTACT_DAY:day+':'+(d+1), CONTACT_WINDOW:window+':'+(w+1)});
    receipt = Utilities.getUuid();
    append_(sheet,data,'NEW',receipt);
  } catch (_) { return fail('無法確認收件結果，請勿立即重複送出。'); }
  finally { lock.releaseLock(); }
  // The successful write is already flushed; notification is best-effort.
  notifyNewContact_(receipt);
  return {ok:true,receipt};
}
// Private helper: the destination is owner-configured, never visitor-controlled.
function notifyNewContact_(receipt) {
  try {
    const p = PropertiesService.getScriptProperties();
    if (p.getProperty('NOTIFY_ENABLED') !== 'true') return;
    const to = String(p.getProperty('NOTIFY_EMAIL') || '').trim();
    if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(to) || to.length > 254) {
      console.warn('NOTIFY_SKIPPED | invalid recipient'); return;
    }
    if (MailApp.getRemainingDailyQuota() < 1) {
      console.warn('NOTIFY_SKIPPED | quota exhausted'); return;
    }
    MailApp.sendEmail({
      to,
      subject: '[LULUBEN] 你有一封新留言',
      body: 'LULUBEN 作品集已收到一封新留言。\n\n收件編號：' + receipt + '\n\n請使用你已收藏的私人 Inbox Dashboard 查看完整內容。\n\n此為自動通知，請勿直接回覆。',
      name: 'LULUBEN Inbox'
    });
    console.log('NOTIFY_SENT');
  } catch (_) {
    // Never turn a successful submission into a failure due to mail errors.
    console.warn('NOTIFY_FAILED | message retained');
  }
}
// Explicit owner-only editor test: writes one clearly marked synthetic row, no real personal data.
function testInbox_() {
  if (enabled_()) throw new Error('請先關閉正式收件。');
  const lock = LockService.getScriptLock(); lock.waitLock(5000);
  try {
    const data = validate_({name:'DEMO VISITOR',email:'demo@example.com',type:'Web design',message:'LULUBEN synthetic test only',consent:true,website:''});
    const receipt = Utilities.getUuid();
    append_(inbox_(),data,'TEST',receipt);
    console.log('TEST_WRITE_OK | '+receipt);
  } finally { lock.releaseLock(); }
}
