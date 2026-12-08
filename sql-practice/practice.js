/* =====================================================================
   SQL · Zero to Hero — "SQL Practice" tab
   Needs, in this order:  the page's own scripts → sql-notes.js →
   sql-practice/practice-data.js → sql-practice/practice.js
   and the stylesheet  sql-practice/practice.css
   Everything runs in the browser on the page's SQLite engine (sql.js).
   ===================================================================== */
(function(){
'use strict';
const API=window.SQLZ, REG=window.SQLZ_DB||{}, QBANK=window.SQLZ_QUESTIONS;
if(!QBANK){console.warn('SQL Practice: sql-practice/questions.js is not loaded');return;}
if(!API||!API.addView){console.warn('SQL Practice: load sql-notes.js before practice.js');return;}
const D={dbs:Object.assign({},REG),questions:QBANK};

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const {esc,store,highlight:hl,fmt,say}=API, ICO=API.icons;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const DIFFS=['Easy','Medium','Hard'];

/* ---------- shop.db comes from the page itself (the course's sample data) ---------- */
try{
  const T=(typeof TABLES!=='undefined')?TABLES:null;      // global from the page
  if(T&&typeof seedSQL==='function') D.dbs.shop={label:'shop.db',desc:"The course's own online store: customers, products, orders, order items and employees.",
    seed:seedSQL(),schema:Object.fromEntries(T.map(t=>[t.name,t.cols])),counts:Object.fromEntries(T.map(t=>[t.name,t.rows.length]))};
}catch(e){}
const DBS=['hospital','northwind','shop','school'].filter(k=>D.dbs[k]&&D.dbs[k].seed&&D.dbs[k].schema).concat(Object.keys(D.dbs).filter(k=>!['hospital','northwind','shop','school'].includes(k)&&D.dbs[k].seed));
const QS=D.questions.filter(q=>DBS.includes(q.db));

/* ---------- saved state ---------- */
const done=new Set(store.get('sqlz-pq3-done',[])), peek=new Set(store.get('sqlz-pq3-peek',[]));
let drafts=store.get('sqlz-pq3-drafts',{});
let cur=QS.find(q=>q.id===store.get('sqlz-pq3-cur',0))||QS.find(q=>!done.has(q.id))||QS[0];
let showLeft=store.get('sqlz-pq3-left',true);
const F={diff:'All',status:'All',db:'All',tag:'All',text:''};
const save=()=>{store.set('sqlz-pq3-done',[...done]);store.set('sqlz-pq3-peek',[...peek]);store.set('sqlz-pq3-cur',cur.id);};

/* ---------- engine ---------- */
let SQL=null,BYTES={},ENG=null;
function engine(){
  if(ENG) return ENG;
  ENG=new Promise((res,rej)=>{let n=0;
    const go=()=>{const init=window.initSqlJs||(typeof initSqlJs==='function'?initSqlJs:null);
      if(init){init().then(S=>{SQL=S;DBS.forEach(k=>{const d=new S.Database();d.run(D.dbs[k].seed);BYTES[k]=d.export();d.close();});res();}).catch(rej);}
      else if(++n>120) rej(new Error('SQLite engine unavailable'));
      else setTimeout(go,250);};
    go();});
  ENG.catch(()=>{ENG=null;});
  return ENG;
}
function exec(db,sql){
  const d=new SQL.Database(BYTES[db]);const t0=performance.now();
  try{const r=d.exec(sql);return {sets:r.map(s=>({c:s.columns,v:s.values})),ms:performance.now()-t0};}
  catch(e){return {err:e.message||String(e),ms:performance.now()-t0};}
  finally{d.close();}
}
const EXP={};
function execChange(db,sql,check){
  const d=new SQL.Database(BYTES[db]);const t0=performance.now();const out={};
  try{const r=d.exec(sql);out.sets=r.map(s=>({c:s.columns,v:s.values}));}
  catch(e){out.err=e.message||String(e);}
  if(!out.err){try{const r=d.exec(check);const s=r[r.length-1];out.chk=s?{c:s.columns,v:s.values}:{c:[],v:[]};}catch(e){out.chkErr=e.message||String(e);}}
  out.ms=performance.now()-t0;d.close();return out;
}
function expected(q){
  if(!EXP[q.id]){
    if(q.check){const r=execChange(q.db,q.sol,q.check);EXP[q.id]=r.chk||{c:[],v:[]};}
    else{const r=exec(q.db,q.sol);EXP[q.id]=r.sets?r.sets[r.sets.length-1]||{c:[],v:[]}:{c:[],v:[]};}
  }
  return EXP[q.id];
}
const ORD={};
function ordered(q){
  if(q.id in ORD) return ORD[q.id];
  const t=(q.check||q.sol).replace(/--.*$/gm,'').replace(/'[^']*'/g,"''");let d=0,found=false;
  for(let i=0;i<t.length;i++){const c=t[i];if(c==='(')d++;else if(c===')')d--;else if(d===0&&/^order\s+by\b/i.test(t.slice(i,i+12))&&!/[a-z0-9_]/i.test(t[i-1]||' '))found=true;}
  return ORD[q.id]=found;
}
const norm=v=>v===null?'∅':typeof v==='number'?String(Math.round(v*100)/100):String(v);
function compare(got,exp,isOrdered){
  if(!got) return {ok:false,why:'Your query returned no rows to compare. The answer should return a result table.'};
  if(got.c.length!==exp.c.length) return {ok:false,why:`Expected ${exp.c.length} column${exp.c.length>1?'s':''}, your result has ${got.c.length}.`};
  if(got.v.length!==exp.v.length) return {ok:false,why:`Expected ${exp.v.length} row${exp.v.length===1?'':'s'}, your result has ${got.v.length}.`};
  const A=got.v.map(r=>r.map(norm).join('\u0001')),B=exp.v.map(r=>r.map(norm).join('\u0001'));
  if(!isOrdered){A.sort();B.sort();}
  if(A.every((x,i)=>x===B[i])) return {ok:true};
  if(isOrdered){const a2=[...A].sort(),b2=[...B].sort();if(a2.every((x,i)=>x===b2[i]))return {ok:false,why:'Right rows, wrong order — check your ORDER BY.'};}
  return {ok:false,why:'Same shape as the expected output, but some values differ.'};
}

/* ---------- tiny formatter: upper-case keywords, one clause per line ---------- */
const KW=new Set('select from where and or not null is in like between as order by group having limit offset distinct inner left right full outer cross join on using union all intersect except insert into values update set delete create table view index drop alter add case when then else end with recursive over partition asc desc exists cast rows range unbounded preceding following current row filter window nulls first last'.split(' '));
const BREAK=new Set(['from','where','group','having','order','limit','union','intersect','except','join','left','right','inner','full','cross']);
function formatSQL(src){
  const out=[];let i=0,depth=0;const n=src.length;
  while(i<n){const ch=src[i];
    if(ch==='-'&&src[i+1]==='-'){let j=src.indexOf('\n',i);if(j<0)j=n;out.push(src.slice(i,j));i=j;continue;}
    if(ch==="'"){let j=i+1;while(j<n&&src[j]!=="'")j++;out.push(src.slice(i,j+1));i=j+1;continue;}
    if(/[A-Za-z_]/.test(ch)){let j=i;while(j<n&&/[A-Za-z0-9_]/.test(src[j]))j++;const w=src.slice(i,j),lw=w.toLowerCase();
      let prev='';for(let k=out.length-1;k>=0;k--){if(out[k].trim()){prev=out[k].trim().toLowerCase();break;}}
      const joinPart=lw==='join'&&/^(left|right|inner|full|cross|outer)$/.test(prev), outerPart=lw==='outer';
      if(BREAK.has(lw)&&!joinPart&&!outerPart&&out.length){while(out.length&&/^\s+$/.test(out[out.length-1]))out.pop();out.push('\n'+'  '.repeat(depth));}
      out.push(KW.has(lw)?w.toUpperCase():w);i=j;continue;}
    if(ch==='(')depth++;if(ch===')')depth=Math.max(0,depth-1);
    out.push(ch);i++;}
  return out.join('').replace(/[ \t]+\n/g,'\n').replace(/^\s+/,'');
}

/* ---------- icons ---------- */
const I={
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  wand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 4V2M15 10V8M11 6h2M17 6h2M4 20l10-10"/></svg>',
  reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  db:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
  bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
  target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>'
};

/* ---------- build the view ---------- */
const root=document.createElement('div');root.id='viewPractice';
root.innerHTML=`
 <div class="pq-top" id="practice">
   <div class="pq-brand"><i>SQL</i><div><b>SQL Practice</b><span>${QS.length} questions · answers checked as you run</span></div></div>
   <label class="pq-dbsel">${I.db.replace('<svg','<svg width="15" height="15"')}<select id="pqDb" aria-label="Database">${DBS.map(k=>`<option value="${k}">${esc(D.dbs[k].label)} · ${QS.filter(q=>q.db===k).length} questions</option>`).join('')}</select></label>
   <button class="pq-btn" data-act="list">${I.list}<span class="lbl">All questions</span></button>
   <div class="pq-prog" id="pqProg"></div>
   <span class="pq-sp"></span>
   <button class="pq-btn ghost pq-paneT" data-act="left" aria-pressed="true">${I.db}<span class="lbl">Schema</span></button>
   <button class="pq-btn ghost" data-act="fmt" title="Format (Ctrl/Cmd + Shift + F)">${I.wand}<span class="lbl">Format</span></button>
   <button class="pq-btn ghost" data-act="reset" title="Clear the editor for this question">${I.reset}<span class="lbl">Reset</span></button>
   <button class="pq-btn run" data-act="run">${I.play}<span class="lbl">Run</span><kbd>Ctrl ↵</kbd></button>
 </div>
 <div class="pq-grid" id="pqGrid">
   <aside class="pq-left pq-pane" aria-label="Database schema">
     <div class="pq-ph">${I.db.replace('<svg','<svg width="16" height="16"')}Database<small id="pqDbName"></small></div>
     <div id="pqSchema"></div>
     <div class="pq-ph">${ICO.book.replace('<svg','<svg width="16" height="16"')}Learn</div>
     <div class="pq-learn" id="pqLearn"></div>
   </aside>
   <section class="pq-mid">
     <div class="pq-ed">
       <div class="pq-edbar"><span class="dots"><i></i><i></i><i></i></span><span class="fn" id="pqFile">answer.sql</span><span class="pq-kbd">Ctrl/⌘ + Enter run · Ctrl + Space suggest · Ctrl/⌘ + Shift + F format</span></div>
       <div class="pq-edwrap"><div class="pq-gut" id="pqGut">1</div><div class="pq-area"><pre id="pqHl" aria-hidden="true"></pre><textarea id="pqEd" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="SQL answer editor" placeholder="Write your query here…"></textarea></div></div>
     </div>
     <div class="pq-res" id="pqRes"><div class="pq-out"><div class="pq-empty"><b>Ready when you are</b>Write a query and press Run — it's checked against the expected output automatically.</div></div></div>
   </section>
   <aside class="pq-right pq-pane" aria-label="Question" id="pqQ"></aside>
 </div>
 <div class="pq-modal" id="pqModal" role="dialog" aria-modal="true" aria-labelledby="pqMT">
   <div class="pq-box">
     <div class="pq-mh"><div><h3 id="pqMT">All questions</h3><small id="pqMS"></small></div><button class="pq-btn ghost" data-act="close" aria-label="Close">${I.x}</button></div>
     <div class="pq-filters">
       <div class="pq-frow"><div class="pq-qs"><input id="pqSearch" type="search" placeholder="Search questions…" aria-label="Search questions"></div></div>
       <div class="pq-frow"><label>Difficulty</label>${['All',...DIFFS].map(d=>`<button class="pq-f" data-f="diff" data-v="${d}">${d}</button>`).join('')}</div>
       <div class="pq-frow"><label>Status</label>${['All','Solved','Unsolved'].map(d=>`<button class="pq-f" data-f="status" data-v="${d}">${d}</button>`).join('')}</div>
       <div class="pq-frow"><label>Database</label>${['All',...DBS].map(d=>`<button class="pq-f" data-f="db" data-v="${d}">${d==='All'?'All':esc(D.dbs[d].label)}</button>`).join('')}</div>
       <div class="pq-frow"><label>Topic</label>${['All',...[...new Set(QS.flatMap(q=>q.tags))].sort()].map(d=>`<button class="pq-f" data-f="tag" data-v="${esc(d)}">${esc(d)}</button>`).join('')}</div>
     </div>
     <div class="pq-list" id="pqList"></div>
   </div>
 </div>`;
($('#viewNotes')||$('.topbar')).insertAdjacentElement('afterend',root);

const ed=$('#pqEd'),hlEl=$('#pqHl'),gut=$('#pqGut'),grid=$('#pqGrid');

/* ---------- learn links (to the Notes tab) ---------- */
$('#pqLearn').innerHTML=(API.notes||[]).map(n=>`<a href="#${n.id}"><span>${n.id.slice(1)}</span>${esc(n.title)}</a>`).join('');

/* ---------- schema ---------- */
function paintSchema(db){
  const S=D.dbs[db];$('#pqDbName').textContent=S.label;
  $('#pqSchema').innerHTML=`<div class="pq-dbdesc">${esc(S.desc)}</div>`+Object.entries(S.schema).map(([t,cols],i)=>`
   <details class="pq-tbl"${i<2?' open':''}><summary>${esc(t)}<span>${S.counts?S.counts[t]+' rows':''}</span></summary>
     <div class="pq-cols">${cols.map(c=>`<div class="pq-col">${esc(c[0])}${c[2]?`<b class="${c[2]==='FK'?'fk':''}">${c[2]}</b>`:''}<em>${esc(c[1])}</em></div>`).join('')}</div>
     <button class="pq-mini" data-preview="${esc(t)}">Preview rows →</button></details>`).join('');
  $('#pqDb').value=db;
}

/* ---------- editor ---------- */
function paintEditor(){
  const v=ed.value;hlEl.innerHTML=hl(v)+(v.endsWith('\n')||!v?' ':'');
  const n=v.split('\n').length;gut.textContent=Array.from({length:n},(_,i)=>i+1).join('\n');
  gut.scrollTop=ed.scrollTop;hlEl.scrollTop=ed.scrollTop;hlEl.scrollLeft=ed.scrollLeft;
}
let saveT;
ed.addEventListener('input',()=>{paintEditor();clearTimeout(saveT);saveT=setTimeout(()=>{drafts[cur.id]=ed.value;store.set('sqlz-pq3-drafts',drafts);},300);});
ed.addEventListener('scroll',()=>{gut.scrollTop=ed.scrollTop;hlEl.scrollTop=ed.scrollTop;hlEl.scrollLeft=ed.scrollLeft;});
ed.addEventListener('keydown',e=>{
  const mod=e.ctrlKey||e.metaKey;
  if(mod&&e.key==='Enter'){e.preventDefault();run();}
  else if(mod&&e.shiftKey&&(e.key==='F'||e.key==='f')){e.preventDefault();doFormat();}
  else if(e.key==='Tab'&&!mod){e.preventDefault();const s=ed.selectionStart,en=ed.selectionEnd;ed.value=ed.value.slice(0,s)+'  '+ed.value.slice(en);ed.selectionStart=ed.selectionEnd=s+2;ed.dispatchEvent(new Event('input'));}
});
function setEditor(v){ed.value=v;paintEditor();}
function doFormat(){const sel=[ed.selectionStart,ed.selectionEnd];setEditor(formatSQL(ed.value));drafts[cur.id]=ed.value;store.set('sqlz-pq3-drafts',drafts);ed.focus();ed.selectionStart=ed.selectionEnd=Math.min(sel[1],ed.value.length);}

/* ---------- results ---------- */
const grid2=(c,v,max=200)=>{const rows=v.slice(0,max);const isNum=c.map((_,i)=>rows.length&&rows.every(r=>r[i]===null||typeof r[i]==='number'));
  return `<table class="grid"><thead><tr>${c.map((h,i)=>`<th class="${isNum[i]?'num':''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r,ri)=>`<tr style="--i:${Math.min(ri,30)}">${r.map((x,i)=>`<td class="${isNum[i]?'num':''}">${x===null?'<span class="nullv">NULL</span>':esc(fmt(x))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;};
function outTable(set,ms,label){
  if(!set) return `<div class="pq-out"><div class="pq-empty"><b>Done</b>The statement ran but returned no rows.</div></div>`;
  return `<div class="pq-out"><div class="cap"><b>${set.v.length} row${set.v.length===1?'':'s'}</b>${set.c.length} column${set.c.length===1?'':'s'}<span style="margin-left:auto">${esc(label||'')}${ms!=null?` · ${ms.toFixed(1)} ms`:''}</span></div><div class="scroll">${grid2(set.c,set.v)}</div></div>`;
}
function verdict(kind,title,sub,extra){
  const ic={ok:'✓',no:'!',err:'✕',info:'i'}[kind];
  return `<div class="pq-verdict ${kind}" role="status"><span class="ic">${ic}</span><div>${esc(title)}${sub?`<small>${esc(sub)}</small>`:''}</div>${extra||''}</div>`;
}
async function run(){
  const sql=(ed.value.slice(ed.selectionStart,ed.selectionEnd).trim()||ed.value).trim();
  const box=$('#pqRes');
  if(!sql.replace(/--.*$/gm,'').trim()){box.innerHTML=verdict('no','Nothing to run','Type a query in the editor first.');return;}
  if(!SQL){box.innerHTML=verdict('info','Loading the SQLite engine…','Your query runs as soon as it is ready.');try{await engine();}catch(e){box.innerHTML=verdict('err','The SQLite engine could not load here','Check your connection and reload the page.');return;}}
  if(cur.check){runChange(sql,box);return;}
  const r=exec(cur.db,sql);
  if(r.err){box.innerHTML=verdict('err','Query error',r.err)+`<div class="pq-out"><div class="pq-err">${esc(r.err)}</div></div>`;return;}
  const got=r.sets[r.sets.length-1];
  const res=compare(got,expected(cur),ordered(cur));
  if(res.ok){
    const first=solved();
    const nx=nextQ(1);
    box.innerHTML=verdict('ok',first?'Correct — question solved!':'Correct again!',`Matches the expected output${ordered(cur)?' in the right order':''}.`,nx?`<button class="pq-btn run" data-go="${nx.id}">Next question →</button>`:'')+outTable(got,r.ms,'your result');
  }else{
    box.innerHTML=verdict('no','Not quite yet',res.why+' Compare with the expected output in the question panel.')+outTable(got,r.ms,'your result');
  }
}
function solved(){const first=!done.has(cur.id);done.add(cur.id);save();paintProgress();paintQuestion();if(first&&say)say(`Solved question ${cur.id} ✓`);return first;}
function runChange(sql,box){
  const r=execChange(cur.db,sql,cur.check);
  if(r.err){box.innerHTML=verdict('err','Statement error',r.err)+`<div class="pq-out"><div class="pq-err">${esc(r.err)}</div></div>`;return;}
  const mine=r.sets&&r.sets.length?outTable(r.sets[r.sets.length-1],null,'output of your last statement'):'';
  if(r.chkErr){box.innerHTML=verdict('no','Not quite yet',`The check query could not run on your result (${r.chkErr}). Make sure tables and columns are named exactly as asked.`)+mine;return;}
  const res=compare(r.chk,expected(cur),ordered(cur));
  const chkTbl=outTable(r.chk,r.ms,'data check after your statements');
  if(res.ok){const first=solved();const nx=nextQ(1);
    box.innerHTML=verdict('ok',first?'Correct — the data is exactly right!':'Correct again!','The check query on the changed database matches the expected result.',nx?`<button class="pq-btn run" data-go="${nx.id}">Next question →</button>`:'')+chkTbl+mine;}
  else box.innerHTML=verdict('no','Not quite yet','After your statements the data is not as expected. '+res.why.replace('Your query returned','The check returned').replace('your result','the check'))+chkTbl+mine;
}
async function preview(t){
  if(!SQL){try{await engine();}catch(e){return;}}
  const r=exec(cur.db,`SELECT * FROM ${t} LIMIT 25;`);
  $('#pqRes').innerHTML=verdict('info',`Preview of ${t}`,'First 25 rows — this does not affect your answer.')+(r.err?`<div class="pq-out"><div class="pq-err">${esc(r.err)}</div></div>`:outTable(r.sets[0],r.ms,D.dbs[cur.db].label));
}

/* ---------- question panel ---------- */
const order=()=>QS;
function nextQ(step){const L=order(),i=L.indexOf(cur);return L[i+step]||null;}
function tablesUsed(q){return Object.keys(D.dbs[q.db].schema).filter(t=>new RegExp('\\b'+t+'\\b','i').test(q.sol));}
function paintQuestion(){
  const q=cur, notes=(API.notes||[]).find(n=>n.id===q.learn);
  $('#pqQ').innerHTML=`
   <div class="pq-ph">${I.target.replace('<svg','<svg width="16" height="16"')}Question<small>${q.id} / ${QS.length}</small></div>
   <div class="pq-q">
     <div class="pq-qmeta"><span class="pq-badge d-${q.diff}">${q.diff}</span><span class="pq-db">${esc(D.dbs[q.db].label)}</span>${q.check?'<span class="pq-chg">changes data</span>':''}<span class="pq-solved${done.has(q.id)?' on':''}">✓ Solved</span></div>
     <p class="pq-qtext">${esc(q.q)}</p>
     <div class="pq-tags">${q.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
     <div class="pq-actions"><button class="pq-btn" data-act="hint">${I.bulb}Hint</button><button class="pq-btn" data-act="sol">${I.eye}Solution</button></div>
     <div class="pq-reveal hint" id="pqHint"><b>Hint · </b>${esc(q.hint)}</div>
     <div class="pq-reveal sol" id="pqSol"><pre><code>${hl(q.sol)}</code></pre><div><button class="cb" data-act="copysol">Copy</button><button class="cb" data-act="usesol">Use in editor</button></div></div>
     <div class="pq-nav"><button class="pq-btn" data-act="prev"${nextQ(-1)?'':' disabled'}>← Prev</button><button class="pq-btn" data-act="rand" title="Random unsolved question" aria-label="Random unsolved question">${I.dice}</button><button class="pq-btn" data-act="next"${nextQ(1)?'':' disabled'}>Next →</button></div>
     ${notes?`<a class="pq-learnlink" href="#${notes.id}">${ICO.book.replace('<svg','<svg width="15" height="15"')} Learn: ${esc(notes.title)} →</a>`:''}
   </div>
   <div class="pq-sec"><h4>Tables used</h4><div class="pq-used">${tablesUsed(q).map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>
   ${q.check?`<div class="pq-sec"><h4>How it is checked</h4><p class="pq-note">Your statements run on a fresh copy of the database, then this query runs and its result must match:</p><pre class="pq-chkq"><code>${hl(q.check)}</code></pre></div>`:''}
   <div class="pq-sec"><h4>${q.check?'Expected data after your change':'Expected output'}</h4><div class="pq-expect" id="pqExp"><div class="pq-empty" style="padding:16px">Loading…</div></div></div>`;
  paintExpected();
}
async function paintExpected(){
  const q=cur;try{await engine();}catch(e){$('#pqExp').innerHTML='<div class="pq-empty" style="padding:16px">Needs the SQLite engine to load.</div>';return;}
  if(q!==cur) return;
  const e=expected(q);
  $('#pqExp').innerHTML=`<div class="scroll">${grid2(e.c,e.v)}</div><div class="pq-foot">${e.v.length} row${e.v.length===1?'':'s'} · ${ordered(q)?'row order matters':'any row order'} · column names may differ</div>`;
}
function load(q,opts={}){
  cur=q;save();paintSchema(q.db);paintQuestion();
  $('#pqFile').textContent=`q${String(q.id).padStart(2,'0')}_${q.diff.toLowerCase()}.sql`;
  setEditor(drafts[q.id]!=null?drafts[q.id]:`-- Q${q.id} · ${q.diff} · ${D.dbs[q.db].label}${q.check?' · changes data (each run starts from a fresh copy)':''}\n-- ${q.q}\n\n`);
  if(!opts.keepResult) $('#pqRes').innerHTML=`<div class="pq-out"><div class="pq-empty"><b>Question ${q.id}</b>Write your query and press Run — it's checked against the expected output.</div></div>`;
  if(opts.focus){ed.focus();ed.selectionStart=ed.selectionEnd=ed.value.length;}
}

/* ---------- progress ---------- */
function paintProgress(){
  $('#pqProg').innerHTML=DIFFS.map(d=>{const all=QS.filter(q=>q.diff===d),n=all.filter(q=>done.has(q.id)).length;return `<span class="pq-chip d-${d}"><i></i>${d}<b>${n}/${all.length}</b></span>`;}).join('');
}

/* ---------- question browser ---------- */
const modal=$('#pqModal');
function paintFilters(){$$('.pq-f',modal).forEach(b=>b.classList.toggle('on',F[b.dataset.f]===b.dataset.v));}
function paintList(){
  const t=F.text.toLowerCase();
  const L=QS.filter(q=>(F.diff==='All'||q.diff===F.diff)&&(F.db==='All'||q.db===F.db)&&(F.tag==='All'||q.tags.includes(F.tag))
    &&(F.status==='All'||(F.status==='Solved')===done.has(q.id))&&(!t||(q.q+' '+q.tags.join(' ')).toLowerCase().includes(t)));
  $('#pqMS').textContent=`${done.size} of ${QS.length} solved · showing ${L.length}`;
  $('#pqList').innerHTML=L.length?L.map(q=>`<button class="pq-item${q===cur?' cur':''}" data-q="${q.id}"><span class="no">${q.id}</span><span class="tx">${esc(q.q)}<small><span class="pq-badge d-${q.diff}">${q.diff}</span><span class="pq-db">${esc(D.dbs[q.db].label)}</span>${q.tags.map(x=>`<span class="pq-num">#${esc(x)}</span>`).join('')}</small></span><span class="st${done.has(q.id)?' ok':peek.has(q.id)?' peek':''}" title="${done.has(q.id)?'Solved':peek.has(q.id)?'Solution viewed':'Not solved yet'}">${done.has(q.id)?'✓':''}</span></button>`).join(''):'<div class="pq-none">No questions match these filters.</div>';
}
let lastFocus=null;
function openList(){lastFocus=document.activeElement;paintFilters();paintList();modal.classList.add('show');setTimeout(()=>$('#pqSearch').focus(),40);}
function closeList(){modal.classList.remove('show');if(lastFocus)lastFocus.focus();}
modal.addEventListener('click',e=>{
  if(e.target===modal||e.target.closest('[data-act=close]')){closeList();return;}
  const f=e.target.closest('.pq-f');if(f){F[f.dataset.f]=f.dataset.v;paintFilters();paintList();return;}
  const it=e.target.closest('.pq-item');if(it){load(QS.find(q=>q.id===+it.dataset.q),{focus:true});closeList();}
});
$('#pqSearch').addEventListener('input',e=>{F.text=e.target.value;paintList();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('show'))closeList();});

/* ---------- toolbar & panel actions ---------- */
function setLeft(v){showLeft=v;store.set('sqlz-pq3-left',v);grid.classList.toggle('no-left',!v);$('[data-act=left]',root).setAttribute('aria-pressed',String(v));}
root.addEventListener('click',e=>{
  const go=e.target.closest('[data-go]');if(go){load(QS.find(q=>q.id===+go.dataset.go),{focus:true});return;}
  const pv=e.target.closest('[data-preview]');if(pv){preview(pv.dataset.preview);return;}
  const b=e.target.closest('[data-act]');if(!b||b.closest('#pqModal'))return;
  const a=b.dataset.act;
  if(a==='run') run();
  else if(a==='fmt') doFormat();
  else if(a==='reset'){delete drafts[cur.id];store.set('sqlz-pq3-drafts',drafts);load(cur,{focus:true});}
  else if(a==='list') openList();
  else if(a==='left') setLeft(!showLeft);
  else if(a==='hint') $('#pqHint').classList.toggle('on');
  else if(a==='sol'){$('#pqSol').classList.toggle('on');peek.add(cur.id);save();}
  else if(a==='copysol'){navigator.clipboard&&navigator.clipboard.writeText(cur.sol).then(()=>say&&say('Solution copied'),()=>{});}
  else if(a==='usesol'){setEditor(cur.sol);drafts[cur.id]=cur.sol;store.set('sqlz-pq3-drafts',drafts);ed.focus();}
  else if(a==='prev'||a==='next'){const q=nextQ(a==='next'?1:-1);if(q)load(q);}
  else if(a==='rand'){const pool=QS.filter(q=>!done.has(q.id)&&q!==cur);const q=pool[Math.floor(Math.random()*pool.length)]||QS[Math.floor(Math.random()*QS.length)];load(q);}
});

$('#pqDb').addEventListener('change',e=>{const k=e.target.value;if(k!==cur.db)load(QS.find(q=>q.db===k&&!done.has(q.id))||QS.find(q=>q.db===k));});

/* ---------- autocomplete: columns, tables, keywords, functions ---------- */
(function autocomplete(){
  document.head.insertAdjacentHTML('beforeend',`<style id="pqAcCss">
  .pq-ac{position:absolute;z-index:6;min-width:250px;max-width:380px;max-height:262px;overflow:auto;padding:5px;border-radius:12px;border:1px solid var(--border2);background:var(--panel);box-shadow:0 22px 50px -18px rgba(20,30,80,.5);font:13px var(--mono);display:none;scrollbar-width:thin}
  .pq-ac.show{display:block;animation:pqAcIn .12s ease-out}
  @keyframes pqAcIn{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}
  .pq-ac-it{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;cursor:pointer;color:var(--text);white-space:nowrap}
  .pq-ac-it.on{background:rgba(18,180,218,.13)}
  .pq-ac-it b{font-weight:700;color:var(--cyan2)}
  .pq-ac-ic{flex:none;width:20px;height:18px;border-radius:5px;display:grid;place-items:center;font:700 10px var(--sans);color:#fff}
  .pq-ac-ic.col{background:#0EA5C6}.pq-ac-ic.tbl{background:#7C3AED}.pq-ac-ic.kw{background:#64748B}.pq-ac-ic.fn{background:#D97706}
  .pq-ac-d{margin-left:auto;padding-left:14px;font:500 11px var(--mono);color:var(--muted2);overflow:hidden;text-overflow:ellipsis}
  .pq-ac-foot{padding:5px 8px 2px;font:500 10.5px var(--sans);color:var(--muted2);border-top:1px solid var(--border);margin-top:4px}
  @media (prefers-reduced-motion:reduce){.pq-ac.show{animation:none}}
  </style>`);
  const area=ed.parentElement;
  const box=document.createElement('div');box.className='pq-ac';box.id='pqAc';box.setAttribute('role','listbox');box.setAttribute('aria-label','Suggestions');
  area.appendChild(box);
  ed.setAttribute('aria-autocomplete','list');ed.setAttribute('aria-controls','pqAc');
  const KWS=['SELECT','FROM','WHERE','AND','OR','NOT','IN','IS NULL','IS NOT NULL','LIKE','BETWEEN','AS','DISTINCT','GROUP BY','ORDER BY','HAVING','LIMIT','OFFSET','ASC','DESC',
    'JOIN','INNER JOIN','LEFT JOIN','RIGHT JOIN','FULL OUTER JOIN','CROSS JOIN','ON','USING','UNION','UNION ALL','INTERSECT','EXCEPT','EXISTS','NOT EXISTS','CASE','WHEN','THEN','ELSE','END',
    'WITH','WITH RECURSIVE','OVER','PARTITION BY','ROWS BETWEEN','UNBOUNDED PRECEDING','CURRENT ROW','UNBOUNDED FOLLOWING','WINDOW','NULLS FIRST','NULLS LAST',
    'INSERT INTO','VALUES','UPDATE','SET','DELETE FROM','CREATE TABLE','CREATE VIEW','CREATE INDEX','CREATE TRIGGER','ALTER TABLE','ADD COLUMN','RENAME COLUMN','DROP TABLE','DROP VIEW',
    'PRIMARY KEY','REFERENCES','NOT NULL','UNIQUE','CHECK','DEFAULT','ON CONFLICT','DO UPDATE SET','BEGIN','COMMIT','ROLLBACK','SAVEPOINT','ROLLBACK TO','INTEGER','TEXT','REAL','NULL'];
  const FNS={COUNT:'count rows',SUM:'total',AVG:'average',MIN:'smallest',MAX:'largest',ROUND:'round(x, d)',ABS:'absolute',CEIL:'round up',FLOOR:'round down',
    COALESCE:'first non-NULL',IFNULL:'default for NULL',NULLIF:'NULL if equal',IIF:'if / else',CAST:'CAST(x AS type)',TYPEOF:'value type',
    UPPER:'capitals',LOWER:'lower case',LENGTH:'text length',SUBSTR:'substr(s, start, len)',INSTR:'position of text',REPLACE:'replace text',TRIM:'trim spaces',LTRIM:'trim left',RTRIM:'trim right',
    PRINTF:'format text',GROUP_CONCAT:'join values',STRFTIME:"strftime('%Y', d)",DATE:"date(d, '+1 day')",JULIANDAY:'day number',
    ROW_NUMBER:'1,2,3 …',RANK:'1,1,3 …',DENSE_RANK:'1,1,2 …',NTILE:'n buckets',LAG:'previous row',LEAD:'next row',FIRST_VALUE:'first in frame',LAST_VALUE:'last in frame',NTH_VALUE:'nth in frame',
    PERCENT_RANK:'relative rank',CUME_DIST:'cumulative share'};
  const NOT_ALIAS=new Set('where join on left right inner outer full cross natural group order limit using union intersect except having window set values as select from'.split(' '));
  let items=[],act=0,ctx=null,open=false,busy=false;

  const schema=()=>D.dbs[cur.db].schema;
  function aliases(text){
    const m={},S=schema(),re=/\b(?:from|join|update|into)\s+([A-Za-z_]\w*)(?:\s+(?:as\s+)?([A-Za-z_]\w*))?/gi;let r;
    while((r=re.exec(text))){const t=Object.keys(S).find(k=>k.toLowerCase()===r[1].toLowerCase());if(!t)continue;m[t.toLowerCase()]=t;
      if(r[2]&&!NOT_ALIAS.has(r[2].toLowerCase()))m[r[2].toLowerCase()]=t;}
    return m;
  }
  function inStringOrComment(before){
    const line=before.slice(before.lastIndexOf('\n')+1);
    if(/--/.test(line.replace(/'[^']*'/g,'')))return true;
    return ((line.match(/'/g)||[]).length%2)===1;
  }
  function build(force){
    const pos=ed.selectionStart;if(pos!==ed.selectionEnd)return null;
    const before=ed.value.slice(0,pos);
    if(inStringOrComment(before))return null;
    const S=schema(),A=aliases(ed.value);
    const dot=before.match(/([A-Za-z_]\w*)\.(\w*)$/);
    if(dot){
      const t=A[dot[1].toLowerCase()];if(!t)return null;
      const pre=dot[2].toLowerCase();
      const list=S[t].filter(c=>c[0].toLowerCase().startsWith(pre)).map(c=>({label:c[0],kind:'col',detail:`${c[1]}${c[2]?' · '+c[2]:''}`}));
      return list.length?{start:pos-dot[2].length,pre:dot[2],list}:null;
    }
    const w=before.match(/([A-Za-z_]\w*)$/);const pre=w?w[1]:'';
    if(!pre&&!force)return null;
    const lp=pre.toLowerCase(),used=[...new Set(Object.values(A))];
    const seen=new Set(),list=[];
    const add=o=>{const k=o.kind+':'+o.label.toLowerCase();if(seen.has(k)||!o.label.toLowerCase().startsWith(lp))return;if(o.label.toLowerCase()===lp&&o.kind!=='fn')return;seen.add(k);list.push(o);};
    const colsOf=ts=>ts.forEach(t=>S[t].forEach(c=>add({label:c[0],kind:'col',detail:`${t} · ${c[1]}`})));
    const tableSpot=/\b(from|join|into|update|table|exists|on\s+conflict)\s+$/i.test(before.slice(0,before.length-pre.length));
    if(tableSpot){Object.keys(S).forEach(t=>add({label:t,kind:'tbl',detail:`${D.dbs[cur.db].counts&&D.dbs[cur.db].counts[t]!=null?D.dbs[cur.db].counts[t]+' rows':'table'}`}));
      return list.length?{start:pos-pre.length,pre,list}:null;}      // after FROM / JOIN / INTO … only tables make sense
    colsOf(used);                                                    // 1. columns of tables in the query
    if(!used.length&&lp) colsOf(Object.keys(S));                     // 2. no FROM yet → every column
    Object.keys(S).forEach(t=>add({label:t,kind:'tbl',detail:`${D.dbs[cur.db].counts&&D.dbs[cur.db].counts[t]!=null?D.dbs[cur.db].counts[t]+' rows':'table'}`}));
    KWS.forEach(k=>add({label:k,kind:'kw',detail:'keyword'}));
    Object.entries(FNS).forEach(([f,d])=>add({label:f,kind:'fn',detail:d}));
    if(lp) colsOf(Object.keys(S).filter(t=>!used.includes(t)));      // 3. other tables' columns last
    return list.length?{start:pos-pre.length,pre,list:list.slice(0,60)}:null;
  }
  const ICON={col:'C',tbl:'T',kw:'K',fn:'ƒ'};
  function render(){
    box.innerHTML=items.map((it,i)=>{const L=it.label,n=ctx.pre.length;
      return `<div class="pq-ac-it${i===act?' on':''}" role="option" id="pqAc${i}" aria-selected="${i===act}" data-i="${i}"><span class="pq-ac-ic ${it.kind}">${ICON[it.kind]}</span><span><b>${esc(L.slice(0,n))}</b>${esc(L.slice(n))}</span><span class="pq-ac-d">${esc(it.detail||'')}</span></div>`;}).join('')
      +`<div class="pq-ac-foot">↑↓ choose · Enter / Tab insert · Esc close · Ctrl+Space open</div>`;
    ed.setAttribute('aria-activedescendant','pqAc'+act);
    const on=box.querySelector('.on');if(on)on.scrollIntoView({block:'nearest'});
  }
  let cw=0;
  function charW(){const c=document.createElement('canvas').getContext('2d');const cs=getComputedStyle(ed);c.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;return c.measureText('MMMMMMMMMM').width/10;}
  function place(){
    const cs=getComputedStyle(ed);cw=cw||charW();
    const lh=parseFloat(cs.lineHeight)||22,pl=parseFloat(cs.paddingLeft),pt=parseFloat(cs.paddingTop);
    const before=ed.value.slice(0,ctx.start),row=before.split('\n').length-1,col=before.length-before.lastIndexOf('\n')-1;
    let x=pl+col*cw-ed.scrollLeft-8,y=pt+(row+1)*lh-ed.scrollTop+2;
    box.style.left='0px';box.style.top='0px';
    const bw=box.offsetWidth,bh=box.offsetHeight,aw=area.clientWidth,ah=area.clientHeight;
    x=Math.max(4,Math.min(x,aw-bw-4));
    if(y+bh>ah-4&&y-lh-bh-4>=0) y=y-lh-bh-4;
    box.style.left=x+'px';box.style.top=Math.max(2,y)+'px';
  }
  function show(force){
    ctx=build(force);if(!ctx){hide();return;}
    items=ctx.list;act=0;open=true;box.classList.add('show');render();place();
  }
  function hide(){open=false;box.classList.remove('show');ed.removeAttribute('aria-activedescendant');}
  function accept(i){
    const it=items[i];if(!it)return;
    let text=it.label,caretBack=0;
    if(it.kind==='fn'){text+='()';caretBack=1;}
    busy=true;
    ed.setRangeText(text,ctx.start,ed.selectionStart,'end');
    if(caretBack)ed.selectionStart=ed.selectionEnd=ed.selectionStart-caretBack;
    hide();ed.dispatchEvent(new Event('input'));busy=false;ed.focus();
  }
  ed.addEventListener('input',e=>{
    if(busy)return;
    const ch=ed.value[ed.selectionStart-1]||'';
    if(e.inputType&&e.inputType.startsWith('delete')){if(open)show(false);return;}
    if(/[\w.]/.test(ch))show(false);else hide();
  });
  ed.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.code==='Space'){e.preventDefault();e.stopImmediatePropagation();show(true);return;}
    if(!open)return;
    if(e.key==='ArrowDown'){e.preventDefault();e.stopImmediatePropagation();act=(act+1)%items.length;render();}
    else if(e.key==='ArrowUp'){e.preventDefault();e.stopImmediatePropagation();act=(act-1+items.length)%items.length;render();}
    else if((e.key==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)||e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();accept(act);}
    else if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();hide();}
    else if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='Home'||e.key==='End'||e.key==='PageUp'||e.key==='PageDown')hide();
  },true);
  box.addEventListener('mousedown',e=>{const it=e.target.closest('.pq-ac-it');e.preventDefault();if(it)accept(+it.dataset.i);});
  ed.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==ed)hide();},120));
  ed.addEventListener('click',hide);
  ed.addEventListener('scroll',()=>{if(open)place();});
  addEventListener('resize',()=>{cw=0;if(open)place();});
})();

/* ---------- register the tab ---------- */
paintProgress();setLeft(showLeft);load(cur,{});
API.addView({id:'practice',label:'SQL Practice',short:'Practice',crumb:'SQL Practice',el:root,
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 17l6-6-6-6"/><path d="M12 19h8"/></svg>',
  onShow(){engine().then(paintExpected).catch(()=>{});setTimeout(paintEditor,0);}});
engine().catch(()=>{});
})();
