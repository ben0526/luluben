const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),crypto=require('node:crypto');
const props=new Map(),cache=new Map(),rows=[];const p={getProperty:k=>props.get(k)||null,setProperty:(k,v)=>props.set(k,v),setProperties:o=>Object.entries(o).forEach(([k,v])=>props.set(k,v))};
let sheet, quota=100, mailThrows=false, writeThrows=false, flushThrows=false, held=false; const mails=[]; const range={setValues(v){rows.push(...v);return this},setBackground(){return this},setFontColor(){return this},setFontWeight(){return this},getValues(){return [rows[0]]}};
const s={getLastRow:()=>rows.length,getLastColumn:()=>rows[0]?.length||0,getRange:()=>range,setFrozenRows(){},setColumnWidth(){},appendRow:r=>{if(writeThrows)throw Error("write");rows.push(r)}};const ss={getId:()=> 'fixture',getSheetByName:()=>sheet,insertSheet:()=>sheet=s};const lock={tryLock:()=>{held=true;return true},waitLock(){held=true},releaseLock(){held=false}};
const ctx=vm.createContext({console,PropertiesService:{getScriptProperties:()=>p},SpreadsheetApp:{getActiveSpreadsheet:()=>ss,openById:id=>{assert.equal(id,'fixture');return ss},flush(){if(flushThrows)throw Error("flush")}},Utilities:{getUuid:()=>crypto.randomUUID()},CacheService:{getScriptCache:()=>({get:k=>cache.get(k),put:(k,v)=>cache.set(k,v),remove:k=>cache.delete(k)})},LockService:{getScriptLock:()=>lock},MailApp:{getRemainingDailyQuota:()=>quota,sendEmail:m=>{assert.equal(held,false);assert.equal(rows.at(-1)[2],'NEW');if(mailThrows)throw Error('mail');mails.push(m)}}});vm.runInContext(fs.readFileSync(__dirname+'/Code.gs','utf8'),ctx);
const valid={name:'Demo',email:'demo@example.com',type:'Web design',message:'Hello',website:'',consent:true};function token(){const t=crypto.randomUUID();cache.set('contact:'+t,String(Date.now()-2000));return t;}function send(over={}){return ctx.submitContact({...valid,token:token(),...over});}
ctx.setupInbox_();assert.equal(props.get('CONTACT_ENABLED'),'false');assert.equal(rows.length,1);assert.equal(send().ok,false);ctx.testInbox_();assert.equal(rows[1][2],'TEST');ctx.setupInbox_();assert.equal(rows.length,2);
props.set('CONTACT_ENABLED','true');assert.equal(send({consent:false}).ok,false);assert.equal(send({website:'bot'}).ok,false);assert.equal(send({email:'invalid'}).ok,false);assert.equal(send({message:'x'.repeat(2001)}).ok,false);assert.equal(send({type:'unknown'}).ok,false);assert.equal(send({token:crypto.randomUUID()}).ok,false);
const t=token();const ok=send({token:t,message:' =SUM(1,2)'});assert.equal(ok.ok,true);assert.equal(rows[2][1],ok.receipt);assert.equal(rows[2][2],'NEW');assert.equal(rows[2][6],"'=SUM(1,2)");assert.equal(send({token:t}).ok,false);assert.equal(ctx.plain_('+1'),"'+1");assert.equal(ctx.plain_('normal'),'normal');
for(let i=0;i<11;i++) assert.equal(send().ok,true);assert.equal(send().ok,false);assert.equal(rows.length,14);props.set('CONTACT_WINDOW','');props.set('CONTACT_DAY',Math.floor(Date.now()/86400000)+':60');assert.equal(send().ok,false);props.set('CONTACT_ENABLED','false');assert.equal(send().ok,false);console.log('PASS: setup/idempotency, disabled, TEST write, validation, replay, formula prefix, receipt, global limits');

assert.equal(mails.length,0);
props.set('CONTACT_DAY','');props.set('CONTACT_WINDOW','');props.set('CONTACT_ENABLED','true');
props.set('NOTIFY_ENABLED','true');props.set('NOTIFY_EMAIL','owner@example.com');
const notified=send({message:'PRIVATE_CONTENT',name:'PRIVATE_NAME',email:'private@example.com'});
assert.equal(notified.ok,true);assert.equal(mails.length,1);assert.equal(mails[0].to,'owner@example.com');
assert.ok(mails[0].body.includes(notified.receipt));assert.ok(!JSON.stringify(mails[0]).includes('PRIVATE_'));assert.ok(!JSON.stringify(mails[0]).includes('private@example.com'));
const n=rows.length;mailThrows=true;assert.equal(send().ok,true);assert.equal(rows.length,n+1);assert.equal(mails.length,1);mailThrows=false;
quota=0;assert.equal(send().ok,true);assert.equal(mails.length,1);quota=100;
props.set('NOTIFY_EMAIL','owner@example.com,other@example.com');assert.equal(send().ok,true);assert.equal(mails.length,1);
props.set('NOTIFY_EMAIL','owner@example.com');props.set('NOTIFY_ENABLED','false');assert.equal(send().ok,true);assert.equal(mails.length,1);
props.set('NOTIFY_ENABLED','true');writeThrows=true;assert.equal(send().ok,false);assert.equal(mails.length,1);writeThrows=false;
flushThrows=true;assert.equal(send().ok,false);assert.equal(mails.length,1);flushThrows=false;
props.set('CONTACT_ENABLED','false');assert.equal(send().ok,false);ctx.testInbox_();assert.equal(mails.length,1);
console.log('PASS: notification opt-in, fixed recipient, write first, mail failure isolation, quota, privacy, no notification on failed writes or TEST rows');
