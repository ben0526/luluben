#!/usr/bin/env node
// LULUBEN Project Import Audit 0.1 — local, read-only heuristic inventory.
import fs from 'node:fs/promises';
import path from 'node:path';
import { TextDecoder } from 'node:util';

const args = process.argv.slice(2);
if (args.length !== 1 || args[0] === '--help') {
  console.log('Usage: node import-audit.mjs "<project folder>"');
  process.exitCode = args[0] === '--help' ? 0 : 1;
} else {
  try { await audit(await fs.realpath(args[0])); }
  catch (err) { console.error('Audit failed:', err.message); process.exitCode = 1; }
}

async function audit(root) {
  if (!(await fs.stat(root)).isDirectory()) throw new Error('Specify a directory, not a file.');
  const skipDirs = new Set(['.git','node_modules','.vs','.svn','__pycache__']);
  const sourceExt = new Set(['.html','.htm','.aspx','.ascx','.master','.css','.js','.mjs','.ts']);
  const htmlExt = new Set(['.html','.htm','.aspx','.ascx','.master']);
  const files = new Map(), issues = new Map(), hosts = new Set();
  const counts = Object.create(null), encodings = Object.create(null);
  let skipped = 0, totalBytes = 0, scanned = 0, refs = 0, external = 0;
  const rel = p => path.relative(root,p).split(path.sep).join('/');
  function issue(kind, file, line = 0, detail = '') {
    if (!issues.has(kind)) issues.set(kind, { count:0, examples:[] });
    const group = issues.get(kind); group.count++;
    if (group.examples.length < 12) group.examples.push(`${file}${line ? ':'+line : ''}${detail ? ' — '+detail : ''}`);
  }
  async function walk(dir) {
    for (const e of (await fs.readdir(dir,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))) {
      const p=path.join(dir,e.name), name=rel(p);
      if (e.isSymbolicLink() || (e.isDirectory() && skipDirs.has(e.name.toLowerCase()))) { skipped++; continue; }
      if (e.isDirectory()) { await walk(p); continue; }
      if (!e.isFile()) { skipped++; continue; }
      const stat=await fs.stat(p), ext=path.extname(e.name).toLowerCase() || '(none)';
      files.set(name,{p,ext,size:stat.size}); counts[ext]=(counts[ext]||0)+1; totalBytes+=stat.size;
      if (/^(?:\.env(?:\..*)?|web\.config|appsettings(?:\..*)?\.json)$/i.test(e.name) || /\.(?:pfx|pem|key|p12|mdb|accdb|sql|bak|cs|vb|dll|xlsx?|csv)$/i.test(e.name)) issue('SENSITIVE_FILE_REVIEW',name);
      if (/\.(?:png|jpe?g|gif|webp|avif|svg|mp4|webm)$/i.test(e.name) && stat.size>1024*1024) issue('LARGE_MEDIA',name,0,`${(stat.size/1048576).toFixed(1)} MiB`);
    }
  }
  await walk(root);
  const caseMap = new Map();
  for(const name of files.keys()) {const k=name.toLowerCase(); if(!caseMap.has(k)) caseMap.set(k,[]);caseMap.get(k).push(name);}
  for(const names of caseMap.values()) if(names.length>1) issue('CASE_COLLISION',names[0],0,'Multiple names differ only by case');
  function reference(raw, name, line) {
    const s=raw.trim();
    if(!s || /^(?:#|data:|mailto:|tel:|javascript:|blob:)/i.test(s)) return;
    refs++;
    if(/<%|\$\{|\{\{|&(?:quot|apos);/i.test(s)) {issue('DYNAMIC_REFERENCE',name,line);return;}
    if(/^(?:https?:)?\/\//i.test(s)) {external++;try{hosts.add(new URL(s.startsWith('//')?'https:'+s:s).hostname);}catch{}issue('EXTERNAL_REFERENCE',name,line);return;}
    if(/^(?:[a-z][a-z\d+.-]*:|[/\\]|~\/)/i.test(s)) {issue('ABSOLUTE_OR_SERVER_PATH',name,line);return;}
    let target=s.split(/[?#]/,1)[0]; if(!target)return;
    try{target=decodeURIComponent(target);}catch{issue('ENCODED_PATH_REVIEW',name,line);return;}
    target=target.replaceAll('\\','/');
    const candidate=path.posix.normalize(path.posix.join(path.posix.dirname(name),target));
    if(candidate==='..'||candidate.startsWith('../')) {issue('OUTSIDE_PROJECT',name,line);return;}
    const variants=[candidate,candidate.replace(/\/$/,'')+'/index.html',candidate.replace(/\/$/,'')+'/index.htm'];
    if(variants.some(x=>files.has(x)))return;
    if(variants.some(x=>caseMap.has(x.toLowerCase()))) {issue('PATH_CASE_MISMATCH',name,line);return;}
    // A directory link may be intentional even without index.html.
    if([...files.keys()].some(x=>x.startsWith(candidate.replace(/\/$/,'')+'/'))) {issue('DIRECTORY_LINK_REVIEW',name,line);return;}
    issue('MISSING_LOCAL_REFERENCE',name,line);
  }
  const rules = [
    ['SERVER_SIDE', /<%|\brunat\s*=\s*["']?server|<asp:|<%@|__doPostBack|__VIEWSTATE/i],
    ['FORM_OR_API', /<form\b|\bfetch\s*\(|\bXMLHttpRequest\b|\b(?:axios|\$)\s*\.\s*(?:ajax|post|get)\s*\(|\b(?:WebMethod|PageMethods)\b/i],
    ['CREDENTIAL_OR_TRACKING_REVIEW', /\b(?:api[_-]?key|access[_-]?token|client[_-]?secret|password|connectionString|gtag|fbq|dataLayer|google-analytics)\b/i],
    ['FIXED_WIDTH_REVIEW', /(?:^|[;{\s])(?:min-width|width)\s*:\s*(?:[89]\d{2}|\d{4,})px\b/i],
    ['INLINE_STYLE_REVIEW', /\bstyle\s*=\s*["']/i],
    ['LEGACY_LAYOUT_REVIEW', /<\/?(?:font|center|marquee)\b|\bfloat\s*:\s*(?:left|right)/i],
  ];
  for(const [name,f] of files) {
    if(!sourceExt.has(f.ext)) continue;
    if(f.size>5*1024*1024) {issue('SOURCE_TOO_LARGE',name);continue;}
    const bytes=await fs.readFile(f.p); let txt, enc='UTF-8';
    if(bytes[0]===255&&bytes[1]===254){txt=new TextDecoder('utf-16le').decode(bytes);enc='UTF-16LE';}
    else if(bytes[0]===254&&bytes[1]===255){txt=new TextDecoder('utf-16be').decode(bytes);enc='UTF-16BE';}
    else {try{txt=new TextDecoder('utf-8',{fatal:true}).decode(bytes);}catch{txt=new TextDecoder('big5').decode(bytes);enc='Big5 fallback (verify)';issue('ENCODING_REVIEW',name);}}
    encodings[enc]=(encodings[enc]||0)+1;scanned++;
    const lines=txt.split(/\r?\n/);
    for(let i=0;i<lines.length;i++) {
      const line=lines[i];
      for(const [kind,re] of rules) if(re.test(line))issue(kind,name,i+1);
    }
    // Heuristic: quoted/unquoted HTML attributes, CSS url() and quoted @import.
    // Does not parse comments, template syntax, srcset, JS-generated URLs or <base>.
    const patterns=[];
    if(htmlExt.has(f.ext))patterns.push(/\b(?:src|href|poster|action|data-src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi);
    if(htmlExt.has(f.ext)||f.ext==='.css')patterns.push(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/gi,/@import\s+(?:"([^"]*)"|'([^']*)')/gi);
    for(const re of patterns) {let cursor=0,line=1;for(const m of txt.matchAll(re)){while(cursor<m.index){if(txt.charCodeAt(cursor++)===10)line++;}reference(m[1]??m[2]??m[3]??'',name,line);}}
  }
  console.log('=== LULUBEN PROJECT IMPORT AUDIT 0.1 ===');
  console.log(`Files: ${files.size} | Size: ${(totalBytes/1048576).toFixed(2)} MiB | Source scanned: ${scanned} | Skipped entries: ${skipped}`);
  console.log('File types: '+Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([e,n])=>`${e}=${n}`).join('  '));
  console.log('Source encodings: '+Object.entries(encodings).map(([e,n])=>`${e}=${n}`).join('  '));
  console.log(`References checked: ${refs} | External references: ${external} | Distinct external hosts: ${hosts.size}`);
  console.log('\nEntry candidates:');
  for(const [name,f] of [...files].filter(([,f])=>['.html','.htm','.aspx'].includes(f.ext)).slice(0,30)) console.log(`  ${name} (${(f.size/1024).toFixed(1)} KiB)`);
  console.log('\nReview flags (heuristics, not confirmed defects):');
  if(!issues.size)console.log('  None detected by these checks.');
  for(const [kind,g] of [...issues].sort(([a],[b])=>a.localeCompare(b))){console.log(`\n${kind}: ${g.count}`);for(const s of g.examples)console.log('  '+s);if(g.count>g.examples.length)console.log(`  ... ${g.count-g.examples.length} more`);}
  console.log('\nRead-only. No network requests, no source changes. Manual permission, privacy, browser and visual review still required.');
}
