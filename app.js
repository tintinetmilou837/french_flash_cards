'use strict';
const VER='v4 · 1 déc. 2026',KEY='frcards.v1',CACHE_KEY='fr.cards_cache',EX_STORE_KEY='fr.examples.v1',GR=['F','E','D','C','B','A'],IV=[.007,1,3,7,14,30],DAY=864e5;
const DRV_URL=''; // Optionnel : colle ici l'URL de ton Google Apps Script (laisse vide sur un dépôt public et renseigne-la dans Réglages)
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S=JSON.parse(localStorage.getItem(KEY)||'null')||{c:{},size:50,auto:true,rate:0.95,ex:{}};
if(!S.ex)S.ex={};
if(S.rate==null)S.rate=0.95;

// Stockage permanent et illimité des phrases d'exemple (séparé de S pour éviter toute limite)
// EX : exemples téléchargés ou importés sur l'appareil (clé = mot français normalisé)
// EXM : exemples édités manuellement par l'utilisateur (prioritaires sur tout)
// REPO_EX : exemples chargés depuis decks/examples.json sur GitHub
let EX={},EXM={},REPO_EX={};
try{const p=JSON.parse(localStorage.getItem(EX_STORE_KEY)||'null');if(p&&typeof p==='object'){EX=p.ex||{};EXM=p.exm||{}}}catch(e){}

let cards=[],tab='home',dd='',ddq='',tq='',sess=null,qs='',calM=null,chartN=7,loadErr='',lastSync=0;
let exBusy=new Set(),dlState={run:false,stop:false,done:0,total:0,found:0,msg:''},editModal=null;

/* ---------- Stockage persistant renforcé (localStorage + IndexedDB + Cache API) ---------- */
function idbOpen(){
  return new Promise(res=>{
    try{
      if(!window.indexedDB)return res(null);
      const rq=indexedDB.open('frcards_db',1);
      rq.onupgradeneeded=()=>{if(!rq.result.objectStoreNames.contains('kv'))rq.result.createObjectStore('kv')};
      rq.onsuccess=()=>res(rq.result);
      rq.onerror=()=>res(null);
    }catch(e){res(null)}
  });
}
async function idbGet(k){
  const db=await idbOpen();if(!db)return null;
  return new Promise(res=>{
    try{
      const rq=db.transaction('kv','readonly').objectStore('kv').get(k);
      rq.onsuccess=()=>res(rq.result??null);
      rq.onerror=()=>res(null);
    }catch(e){res(null)}
  });
}
async function idbSet(k,v){
  const db=await idbOpen();if(!db)return;
  return new Promise(res=>{
    try{
      const tx=db.transaction('kv','readwrite');
      tx.objectStore('kv').put(v,k);
      tx.oncomplete=()=>res();
      tx.onerror=()=>res();
    }catch(e){res()}
  });
}
const dk=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const save=()=>{
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  idbSet('state',S);
};
function saveExamples(){
  const pack={ex:EX,exm:EXM};
  idbSet('examples_store',pack); // sans limite de taille
  try{localStorage.setItem(EX_STORE_KEY,JSON.stringify(pack))}catch(e){}
}
function saveCardsCache(list,ts){
  const pack={cards:list,ts:ts||Date.now()};
  lastSync=pack.ts;
  try{localStorage.setItem(CACHE_KEY,JSON.stringify(pack))}catch(e){}
  idbSet('cards_cache',pack);
}
function readCardsCacheSync(){
  try{
    const p=JSON.parse(localStorage.getItem(CACHE_KEY)||'null');
    if(p&&Array.isArray(p.cards)&&p.cards.length)return p;
  }catch(e){}
  return null;
}
function setCards(list){cards=list.map((c,i)=>({...c,i}))}
const stt=c=>S.c[c.id]||{l:null,due:0,n:0,tags:[]};
const ens=c=>S.c[c.id]||(S.c[c.id]={l:null,due:0,n:0,tags:[]});
const gl=c=>{const l=stt(c).l;return l==null?'N':GR[l]};
const tg=c=>[...new Set([...c.tags,...(stt(c).tags||[])])];
const pl=(n,w)=>n+' '+w+(n>1?'s':'');
const collate=(x,y)=>x.localeCompare(y,'fr',{numeric:true});
const decksL=()=>[...new Set(cards.map(c=>c.deck))].sort(collate);
const act=()=>{const d=decksL();return (S.fd||[]).filter(x=>d.includes(x))};
const tagsAll=()=>{const a=act();return [...new Set(cards.filter(c=>!a.length||a.includes(c.deck)).flatMap(tg))].sort(collate)};
const actT=()=>{const t=tagsAll();return (S.ft||[]).filter(x=>t.includes(x))};
const visBase=()=>{const a=act(),t=actT();return cards.filter(c=>(!a.length||a.includes(c.deck))&&(!t.length||tg(c).some(x=>t.includes(x))))};
const vis=()=>{const l=S.fl||[],b=visBase();return l.length?b.filter(c=>l.includes(gl(c))):b};

/* ---------- Menus déroulants (decks / tags) ---------- */
function rr(){const l=$('#ddl'),s=l?l.scrollTop:0,v=$('#view').scrollTop;render();const n=$('#ddl');if(n)n.scrollTop=s;$('#view').scrollTop=v}
function ddSet(k){dd=dd===k?'':k;ddq='';render()}
function ddItems(){
  const d=dd==='d',list=d?decksL():tagsAll(),cnt={},q=ddq.trim().toLowerCase(),a=act();
  (d?cards:cards.filter(c=>!a.length||a.includes(c.deck))).forEach(c=>(d?[c.deck]:tg(c)).forEach(x=>cnt[x]=(cnt[x]||0)+1));
  return list.map((v,i)=>[v,i,cnt[v]||0]).filter(x=>!q||x[0].toLowerCase().includes(q));
}
function ddList(){
  const sel=dd==='d'?act():actT(),it=ddItems();
  return it.map(([v,i,n])=>`<label class=ck><input type=checkbox ${sel.includes(v)?'checked':''} onchange="ddToggle(${i})"><span>${esc(v)}</span><small>${n}</small></label>`).join('')||'<p class=mu style="padding:8px">Aucun résultat</p>';
}
function ddFill(){$('#ddl').innerHTML=ddList()}
function ddToggle(i){const d=dd==='d',v=(d?decksL():tagsAll())[i],a=d?act():actT(),j=a.indexOf(v);j<0?a.push(v):a.splice(j,1);S[d?'fd':'ft']=a;save();rr()}
function ddAll(on){const d=dd==='d',cur=d?act():actT();S[d?'fd':'ft']=on?[...new Set([...cur,...ddItems().map(x=>x[0])])]:[];save();rr()}
function fsel(){
  const a=act(),t=actT(),hasTags=tagsAll().length>0;
  const sm=(l,all,n)=>l.length?(l.length===1?esc(l[0]):l.length+' '+n):all;
  const btn=(k,txt)=>`<button class="ddb${dd===k?' op':''}" onclick="ddSet('${k}')"><span>${txt}</span><i>${dd===k?'▲':'▼'}</i></button>`;
  return `<h3>Filtres</h3><div class=row>${btn('d',sm(a,'Tous les decks','decks'))}${hasTags?btn('t',sm(t,'Tous les tags','tags')):''}</div>`
    +(dd?`<div class=ddp><input type=search placeholder="Rechercher…" value="${esc(ddq)}" oninput="ddq=this.value;ddFill()"><div class=dda><button onclick="ddAll(1)">Tout cocher</button><button onclick="ddAll(0)">Tout décocher</button></div><div id=ddl>${ddList()}</div></div>`:'');
}
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const nl=(l,r)=>r===0?0:l==null?[0,1,2,4][r]:Math.max(0,Math.min(5,l+[0,-1,1,2][r]));

/* ---------- CSV ---------- */
function parseCSV(t){
  t=t.replace(/^\uFEFF/,'');
  const first=t.split('\n')[0],d=[',',';','\t'].sort((a,b)=>first.split(b).length-first.split(a).length)[0];
  const rows=[];let r=[],f='',q=false;
  for(let i=0;i<t.length;i++){const ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}
    else if(ch==='"')q=true;
    else if(ch===d){r.push(f);f=''}
    else if(ch==='\n'){r.push(f);rows.push(r);r=[];f=''}
    else if(ch!=='\r')f+=ch;
  }
  if(f||r.length){r.push(f);rows.push(r)}
  return rows.filter(r=>r.some(x=>x.trim()));
}
const H={
  french:/^(fran[cç]ais|french|fr|mot|mots|word|expression|vocabulaire|vocab|法文|法語|法语)$|fran[cç]ais|french|\(fr\)|法文|法語|法语/i,
  chinese:/^(chinois|chinese|zh|hanzi|中文|正體中文|繁體中文|漢語|汉语)$|chinois|chinese|\(zh[-_]?tw\)|\(zh\)|中文|繁體|正體/i,
  english:/^(anglais|english|en|meaning|d[eé]finition|英文|英語|英语)$|anglais|english|\(en\)|英文|英語|英语/i,
  example:/^(exemple|example|exemples|examples|phrase|sentence|usage|contexte|cas\s*d['’]utilisation|例句|用法|ex\.?)$/i,
  tags:/^(tags?|lesson|le[cç]on|unit|category|cat[eé]gorie|[eé]tiquettes?)$/i
};
function toCards(rows,deck){
  const h=rows[0].map(x=>String(x??'').trim().toLowerCase()),ix={};let hasH=false;
  for(const k in H){const i=h.findIndex(x=>H[k].test(x));if(i>=0){ix[k]=i;hasH=true}}
  if(!hasH)Object.assign(ix,{french:0,chinese:1,english:2,example:3});
  if(ix.french==null)ix.french=0;
  const seen={};
  return (hasH?rows.slice(1):rows).map(r=>{
    const g=k=>ix[k]==null?'':String(r[ix[k]]??'').trim();
    const fr=g('french'),k0=deck+'/'+fr,n=seen[k0]=(seen[k0]||0)+1;
    const rawTags=g('tags');
    return {
      id:n>1?k0+'#'+n:k0,
      deck,
      french:fr,
      english:g('english'),
      chinese:g('chinese'),
      example:g('example'),
      tags:rawTags?rawTags.split(/[;|]/).map(x=>x.trim()).filter(Boolean):[]
    };
  }).filter(c=>c.french);
}

/* ---------- Phrases d'exemple durables (Manuel → Sheet → decks/examples.json → Cache Tatoeba) ---------- */
const exKey=s=>String(s??'').trim().toLowerCase().replace(/[’\x60]/g,"'").replace(/\s+/g,' ');
function normExVal(v){
  if(!v)return null;
  if(typeof v==='string'){const t=v.trim();return t?{fr:t,en:''}:null}
  if(typeof v==='object'){
    const fr=String(v.fr||v.french||v.text||v.sentence||'').trim();
    const en=String(v.en||v.english||v.tr||'').trim();
    return fr?{fr,en}:null;
  }
  return null;
}
function getExample(c){
  if(!c)return null;
  const k=exKey(c.french);
  const m=normExVal(EXM[k]);if(m)return {...m,src:'manual'};
  if(c.example&&c.example.trim())return {fr:c.example.trim(),en:'',src:'sheet'};
  const r=normExVal(REPO_EX[k]);if(r)return {...r,src:'repo'};
  const d=normExVal(EX[k]);if(d)return {...d,src:'cache'};
  const old=normExVal(S.ex&&S.ex[c.id]);if(old)return {...old,src:'cache'};
  return null;
}

/* ---------- Recherche Tatoeba en français (articles, réfléchis, structures multi-mots, conjugaisons) ---------- */
const FR_STOP=new Set(['le','la','les','un','une','des','du','de','d','au','aux','à','a','en','dans','sur','sous','pour','par','avec','sans','vers','chez','entre','contre','se','s','ce','cette','ces','mon','ma','mes','ton','ta','tes','son','sa','ses','notre','votre','leur','être','avoir','faire','qqn','qch','quelqu','quelque','chose','et','ou','ne','pas','plus','que','qui','qu']);
function stripAcc(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function cleanFrenchExpr(raw){
  let s=String(raw||'').replace(/[’\x60]/g,"'").replace(/\([^)]*\)/g,' ').replace(/\[[^\]]*\]/g,' ');
  s=s.split(/[\/;]/)[0]; // prend la forme principale si plusieurs variantes séparées par / ou ;
  s=s.replace(/\b(qqn|qch|qqch|quelqu'un|quelque chose)\b/gi,' ');
  s=s.replace(/(\.{2,}|…|~|—|–)/g,' ').replace(/\s+/g,' ').trim();
  return s;
}
function buildQueries(raw){
  const clean=cleanFrenchExpr(raw);
  if(!clean)return [];
  const out=[],add=q=>{const t=q.trim();if(t&&!out.includes(t))out.push(t)};
  const words=clean.split(/\s+/);

  // 1. Expression complète (exacte entre guillemets si plusieurs mots)
  add(words.length>1?`"${clean}"`:clean);

  // 2. Sans article / pronom réfléchi / préposition initiale
  const noLead=clean
    .replace(/^(le |la |l'|les |un |une |des |du |de la |de l'|d'|au |aux |à la |à l'|à |se |s'|ne )/i,'')
    .trim();
  if(noLead&&noLead!==clean){
    const nw=noLead.split(/\s+/);
    add(nw.length>1?`"${noLead}"`:noLead);
  }

  // 3. Préposition + article au début (ex: "sur un site d'achat en ligne" -> "site d'achat en ligne" -> "achat en ligne")
  const noPrep=clean
    .replace(/^(sur |dans |en |avec |sans |pour |par |vers |chez |contre |entre |sous |devant |derrière |avant |après |pendant |depuis )+(un |une |des |le |la |l'|les |du |de la |de l'|mon |ma |son |sa )?/i,'')
    .trim();
  if(noPrep&&noPrep!==clean&&noPrep!==noLead){
    const pw=noPrep.split(/\s+/);
    add(pw.length>1?`"${noPrep}"`:noPrep);
    // Aussi sans guillemets pour tolérer des variantes de prépositions/conjugaisons
    if(pw.length>1)add(noPrep);
  }

  // 4. Pour les expressions longues (4+ mots) ou structures multi-parties : mots-clés significatifs
  const tokens=clean.replace(/['’]/g,' ').split(/[^a-zA-ZÀ-ÿœæŒÆ-]+/).filter(w=>w.length>=2);
  const sig=tokens.filter(w=>!FR_STOP.has(w.toLowerCase()));
  if(words.length>1&&sig.length>=2){
    add(sig.slice(0,3).join(' '));
    // Sous-expression de fin (ex: "site d'achat en ligne" -> "achat en ligne")
    const tail=noPrep.replace(/^[^']+'\s*/,'').trim();
    if(tail&&tail.split(/\s+/).length>=2&&tail!==noPrep)add(`"${tail}"`);
  }
  // 5. Fallback ultime sur le mot principal le plus long si rien d'autre ne marche
  if(sig.length===1&&sig[0].toLowerCase()!==noLead.toLowerCase())add(sig[0]);

  return out.slice(0,5);
}
function matchTokens(raw){
  const clean=cleanFrenchExpr(raw);
  const tokens=clean.replace(/['’]/g,' ').split(/[^a-zA-ZÀ-ÿœæŒÆ-]+/).map(w=>w.toLowerCase()).filter(w=>w.length>=2);
  const sig=tokens.filter(w=>!FR_STOP.has(w));
  return sig.length?sig:tokens;
}
function sentenceMatches(sent,raw,tokens){
  const sLow=sent.toLowerCase().replace(/[’\x60]/g,"'");
  const sPlain=stripAcc(sLow);
  const clean=cleanFrenchExpr(raw).toLowerCase();
  if(clean&&sLow.includes(clean))return 2; // correspondance exacte
  if(!tokens.length)return 0;
  let hit=0;
  for(const tk of tokens){
    const p=stripAcc(tk);
    // Tolère conjugaisons/pluriels (radical >= 4 lettres pour verbes/noms)
    let stem=p;
    if(p.length>=5&&/(er|ir|re|oir)$/.test(p))stem=p.slice(0,-2);
    else if(p.length>=6&&/ment$/.test(p))stem=p.slice(0,-4);
    else if(p.length>=5&&/s$/.test(p))stem=p.slice(0,-1);
    const rx=new RegExp('(^|[^a-z])'+stem.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i');
    if(rx.test(sPlain))hit++;
  }
  const need=tokens.length<=2?tokens.length:Math.ceil(tokens.length*0.65);
  return hit>=need?1:0;
}
function extractTransEn(item){
  const tr=item.translations;
  if(!Array.isArray(tr))return '';
  const flat=tr.flat ? tr.flat(2) : [].concat(...tr);
  const en=flat.find(t=>t&&(t.lang==='eng'||t.lang==='en')&&t.text);
  return en?String(en.text).trim():'';
}
async function queryTatoebaApi(q){
  const urls=[
    `https://api.tatoeba.org/unstable/sentences?lang=fra&q=${encodeURIComponent(q)}&sort=relevance&limit=20`,
    `https://tatoeba.org/en/api_v0/search?from=fra&query=${encodeURIComponent(q)}&sort=relevance`
  ];
  let lastErr=null;
  for(const url of urls){
    try{
      const r=await fetch(url,{headers:{Accept:'application/json'}});
      if(!r.ok)throw new Error('HTTP '+r.status);
      const j=await r.json();
      const arr=Array.isArray(j.data)?j.data:(Array.isArray(j.results)?j.results:null);
      if(arr)return arr;
    }catch(e){lastErr=e}
  }
  throw lastErr||new Error('Tatoeba indisponible');
}
async function fetchTatoebaExample(c){
  const queries=buildQueries(c.french);
  const tokens=matchTokens(c.french);
  let best=null,netOk=false;

  for(let qi=0;qi<queries.length;qi++){
    let items=[];
    try{
      items=await queryTatoebaApi(queries[qi]);
      netOk=true;
    }catch(e){
      if(!netOk&&qi===queries.length-1)throw e;
      continue;
    }
    for(const it of items){
      if(!it||it.lang!=='fra'||!it.text)continue;
      const txt=String(it.text).trim();
      if(txt.length<12||txt.length>150)continue;
      const m=sentenceMatches(txt,c.french,tokens);
      if(!m)continue;
      const en=extractTransEn(it);
      let score=(m===2?60:30)-qi*8;
      if(txt.length>=24&&txt.length<=92)score+=22;
      else if(txt.length<=120)score+=10;
      if(/[.!?]$/.test(txt))score+=6;
      if(en)score+=12;
      if(!best||score>best.score)best={fr:txt,en,score};
    }
    if(best&&best.score>=75)break;
  }
  return best?{fr:best.fr,en:best.en}:null;
}

/* ---------- Fallback Gemini optionnel (uniquement si l'utilisateur a renseigné une clé dans Option avancée) ---------- */
async function fetchGeminiExample(c){
  const key=(S.gkey||'').trim();
  if(!key)return null;
  const ctx=[c.english?`anglais : ${c.english}`:'',c.chinese?`chinois : ${c.chinese}`:''].filter(Boolean).join(' ; ');
  const prompt=`Tu es professeur de français natif. Écris UNE seule phrase d'exemple courte (8 à 15 mots), naturelle et du quotidien intégrant grammaticalement « ${c.french} »${ctx?` (${ctx})`:''} dans une vraie situation (conjugue ou accorde si nécessaire), suivie de sa traduction anglaise courte.\nRetourne UNIQUEMENT un objet JSON : {"fr":"...","en":"..."}`;
  const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.7,maxOutputTokens:160,responseMimeType:'application/json'}})
  });
  if(!res.ok)return null;
  const j=await res.json();
  const raw=(j?.candidates?.[0]?.content?.parts?.[0]?.text||'').trim();
  try{
    const o=JSON.parse(raw);
    const fr=String(o.fr||'').trim(),en=String(o.en||'').trim();
    return fr?{fr,en}:null;
  }catch(e){return null}
}

async function fetchExampleForCard(c){
  const k=exKey(c.french);
  if(!k)return null;
  let found=null;
  try{
    found=await fetchTatoebaExample(c);
  }catch(e){
    // Hors ligne ou erreur réseau : ne JAMAIS mettre d'échec en cache
    return null;
  }
  if(!found&&(S.gkey||'').trim()){
    try{found=await fetchGeminiExample(c)}catch(e){}
  }
  if(found&&found.fr){
    EX[k]={fr:found.fr,en:found.en||''};
    saveExamples();
    return EX[k];
  }
  return null;
}

async function lookupOnFlip(c){
  if(!c||getExample(c)||!navigator.onLine)return;
  const k=exKey(c.french);
  if(!k||exBusy.has(k))return;
  exBusy.add(k);
  try{
    const found=await fetchExampleForCard(c);
    if(found&&sess&&sess.flip&&sess.q[0]&&exKey(sess.q[0].french)===k)review();
  }finally{
    exBusy.delete(k);
  }
}

/* ---------- Téléchargement en une passe + Export/Import examples.json ---------- */
function missingExampleCards(){
  const seen=new Set(),out=[];
  for(const c of cards){
    const k=exKey(c.french);
    if(!k||seen.has(k)||getExample(c))continue;
    seen.add(k);out.push(c);
  }
  return out;
}
async function downloadAllExamples(){
  if(dlState.run)return;
  const todo=missingExampleCards();
  if(!todo.length){dlState.msg='Toutes tes cartes ont déjà une phrase d\'exemple.';setV();return}
  dlState={run:true,stop:false,done:0,total:todo.length,found:0,msg:''};
  setV();
  let netFail=0;
  for(const c of todo){
    if(dlState.stop)break;
    try{
      const r=await fetchExampleForCard(c);
      if(r){dlState.found++;netFail=0}
    }catch(e){
      netFail++;
      if(netFail>=5){dlState.msg='Connexion interrompue — reprends plus tard, ce qui est trouvé est déjà sauvegardé.';break}
    }
    dlState.done++;
    if(tab==='settings'&&!sess&&!Q&&!M)setV();
    await new Promise(r=>setTimeout(r,220));
  }
  const stopped=dlState.stop;
  dlState.run=false;dlState.stop=false;
  if(!dlState.msg){
    dlState.msg=(stopped?'Arrêté : ':'Terminé : ')+`${dlState.found} exemple${dlState.found>1?'s':''} trouvé${dlState.found>1?'s':''} sur ${dlState.done} mot${dlState.done>1?'s':''}, enregistré${dlState.found>1?'s':''} hors ligne.`;
  }
  if(tab==='settings'&&!sess&&!Q&&!M)setV();
}
function stopDownloadExamples(){if(dlState.run)dlState.stop=true}

function buildExportExamples(){
  const out={};
  // Inclut REPO_EX, EX, exemples du Sheet, et EXM (les éditions manuelles gagnent)
  const put=(k,v)=>{const n=normExVal(v);if(k&&n)out[k]=n.en?{fr:n.fr,en:n.en}:{fr:n.fr}};
  Object.entries(REPO_EX).forEach(([k,v])=>put(k,v));
  Object.entries(EX).forEach(([k,v])=>put(k,v));
  cards.forEach(c=>{if(c.example&&c.example.trim())put(exKey(c.french),{fr:c.example.trim(),en:''})});
  Object.entries(EXM).forEach(([k,v])=>put(k,v));
  const sorted={};
  Object.keys(out).sort(collate).forEach(k=>sorted[k]=out[k]);
  return sorted;
}
function exportExamplesJson(){
  const data=buildExportExamples();
  const n=Object.keys(data).length;
  if(!n){alert('Aucun exemple à exporter pour l\'instant.');return}
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  a.download='examples.json';
  a.click();
}
async function importExamplesJson(f){
  if(!f)return;
  try{
    const o=JSON.parse(await f.text());
    if(!o||typeof o!=='object'||Array.isArray(o))throw 0;
    let n=0;
    for(const [k,v] of Object.entries(o)){
      const nk=exKey(k),nv=normExVal(v);
      if(nk&&nv){EX[nk]=nv;n++}
    }
    saveExamples();
    dlState.msg=`${n} exemple${n>1?'s':''} importé${n>1?'s':''} et sauvegardé${n>1?'s':''} hors ligne.`;
    render();
  }catch(e){alert('Fichier examples.json invalide')}
}
async function loadRepoExamples(){
  let data=null;
  try{
    const r=await fetch('decks/examples.json',{cache:'no-cache'});
    if(r.ok)data=await r.json();
  }catch(e){}
  if(data&&typeof data==='object'&&!Array.isArray(data)){
    const clean={};
    for(const [k,v] of Object.entries(data)){
      const nk=exKey(k),nv=normExVal(v);
      if(nk&&nv)clean[nk]=nv;
    }
    REPO_EX=clean;
    idbSet('repo_examples',REPO_EX);
  }else{
    const cached=await idbGet('repo_examples');
    if(cached&&typeof cached==='object')REPO_EX=cached;
  }
}

/* ---------- Édition manuelle d'un exemple (✎) ---------- */
function openExEdit(i){
  const c=cards[i];if(!c)return;
  const cur=getExample(c);
  editModal={i,c,fr:cur?cur.fr:'',en:cur?cur.en:'',hasCustom:!!(EXM[exKey(c.french)]||EX[exKey(c.french)])};
  renderModal();
}
function closeExEdit(){editModal=null;const m=$('#ex-modal');if(m)m.remove()}
function saveExEdit(){
  if(!editModal)return;
  const k=exKey(editModal.c.french);
  const fr=($('#ex-fr')?.value||'').trim();
  const en=($('#ex-en')?.value||'').trim();
  if(fr){
    EXM[k]={fr,en};
  }else{
    delete EXM[k];
    delete EX[k];
  }
  saveExamples();
  closeExEdit();
  render();
}
function delExEdit(){
  if(!editModal)return;
  const k=exKey(editModal.c.french);
  delete EXM[k];
  delete EX[k];
  saveExamples();
  closeExEdit();
  render();
}
function renderModal(){
  const old=$('#ex-modal');if(old)old.remove();
  if(!editModal)return;
  const d=document.createElement('div');
  d.id='ex-modal';d.className='mbg';
  d.onclick=e=>{if(e.target===d)closeExEdit()};
  d.innerHTML=`<div class=mdl>
    <h2>✎ ${esc(editModal.c.french)}</h2>
    <label>Phrase d'exemple en français
      <textarea id=ex-fr placeholder="Écris ou corrige la phrase en français…">${esc(editModal.fr)}</textarea>
    </label>
    <label>Traduction anglaise (optionnel)
      <input type=text id=ex-en placeholder="Traduction anglaise de l'exemple…" value="${esc(editModal.en)}">
    </label>
    <div class=mdl-act>
      ${editModal.hasCustom?`<button class=del onclick="delExEdit()" title="Supprimer l'exemple enregistré">🗑</button>`:''}
      <button onclick="closeExEdit()">Annuler</button>
      <button class=pri onclick="saveExEdit()">Enregistrer</button>
    </div>
  </div>`;
  document.body.appendChild(d);
  $('#ex-fr')?.focus();
}

/* ---------- Chargement des decks (Cache instantané + synchro Google Drive & GitHub) ---------- */
const drvUrl=()=>((S.drv??DRV_URL)||'').trim();
const driveCacheKey=()=>new URL('_drive_decks.json',location.href).href;
async function fetchDriveJson(u){
  const sep=u.includes('?')?'&':'?';
  let lastE=null;
  for(let attempt=0;attempt<2;attempt++){
    try{
      const r=await fetch(u+sep+'t='+Date.now(),{redirect:'follow',cache:'no-store'});
      if(!r.ok)throw new Error('HTTP '+r.status);
      const data=await r.json();
      if(data&&data.error)throw new Error(data.error);
      if(!data||!Array.isArray(data.decks))throw new Error('Format JSON invalide');
      return data;
    }catch(e){
      lastE=e;
      if(attempt===0)await new Promise(r=>setTimeout(r,1200));
    }
  }
  throw lastE||new Error('Réseau indisponible');
}
async function readDriveCache(){
  try{const d=await idbGet('drv_cache');if(d&&Array.isArray(d.decks))return d}catch(e){}
  try{const c=await caches.open('frcards-data'),m=await c.match(driveCacheKey());if(m)return await m.json()}catch(e){}
  try{const d=JSON.parse(localStorage.getItem('fr.drv_cache')||'null');if(d&&Array.isArray(d.decks))return d}catch(e){}
  return null;
}
async function writeDriveCache(data){
  try{await idbSet('drv_cache',data)}catch(e){}
  try{const c=await caches.open('frcards-data');await c.put(driveCacheKey(),new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}}))}catch(e){}
  try{localStorage.setItem('fr.drv_cache',JSON.stringify(data))}catch(e){}
}
async function loadDrive(u){
  let data=null,fromNet=false;
  try{
    data=await fetchDriveJson(u);
    fromNet=true;
    await writeDriveCache(data);
  }catch(e){
    loadErr='Google Drive inaccessible ('+(e.message||'hors ligne')+') — copie hors ligne utilisée si disponible.';
    data=await readDriveCache();
  }
  if(!data||!Array.isArray(data.decks))return {cards:[],fromNet};
  const list=data.decks.flatMap(d=>{
    const rows=Array.isArray(d.rows)?d.rows:(d.csv?parseCSV(d.csv):[]);
    return rows.length?toCards(rows,d.name||'Google Sheet'):[];
  });
  return {cards:list,fromNet};
}
async function deckList(){
  let l=null;
  const m=location.hostname.match(/^(.+)\.github\.io$/),p=location.pathname.split('/')[1],repo=p&&!p.includes('.')?p:location.hostname;
  try{if(m){const r=await fetch(`https://api.github.com/repos/${m[1]}/${repo}/contents/decks`);if(r.ok)l=(await r.json()).map(x=>x.name)}}catch(e){}
  if(!l)try{const r=await fetch('decks/index.json',{cache:'no-cache'});if(r.ok)l=await r.json()}catch(e){}
  if(l)try{localStorage.setItem('fr.decks',JSON.stringify(l))}catch(e){}
  else l=JSON.parse(localStorage.getItem('fr.decks')||'[]');
  return l.filter(n=>/\.csv$/i.test(n));
}
async function loadGithub(){
  const names=await deckList();
  const res=await Promise.all(names.map(async n=>{try{
    const r=await fetch('decks/'+encodeURIComponent(n),{cache:'no-cache'});if(!r.ok)return[];
    const rows=parseCSV(await r.text());return rows.length?toCards(rows,n.replace(/\.csv$/i,'')):[];
  }catch(e){return[]}}));
  return res.flat();
}
async function load(keepOnEmpty){
  loadErr='';
  const u=drvUrl();
  const [gh,drRes]=await Promise.all([loadGithub(),u?loadDrive(u):Promise.resolve({cards:[],fromNet:true}),loadRepoExamples()]);
  const combined=[...gh,...drRes.cards];
  if(combined.length>0||!keepOnEmpty||!cards.length){
    setCards(combined);
    if(combined.length>0)saveCardsCache(cards,Date.now());
  }
}

/* ---------- Audio (voix française de l'appareil) ---------- */
function speakText(txt){
  const s=window.speechSynthesis;if(!s||!txt)return;
  s.cancel();
  const u=new SpeechSynthesisUtterance(txt);
  u.lang='fr-FR';
  u.rate=S.rate||0.95;
  const vs=s.getVoices();
  const v=vs.find(v=>/^fr[-_]FR$/i.test(v.lang)&&/amelie|thomas|audrey|aurelie|google|siri|enhanced|premium/i.test(v.name))
    ||vs.find(v=>/^fr[-_]FR$/i.test(v.lang))
    ||vs.find(v=>/^fr/i.test(v.lang));
  if(v)u.voice=v;
  s.speak(u);
}
function speak(i,ev){if(ev)ev.stopPropagation();if(cards[i])speakText(cards[i].french)}
function speakEx(i,ev){if(ev)ev.stopPropagation();const ex=cards[i]&&getExample(cards[i]);if(ex)speakText(ex.fr)}

/* ---------- Tags personnalisés ---------- */
function tagIdx(i){
  const c=cards[i],s=ens(c);
  const v=prompt('Tags ajoutés (séparés par des virgules)\nTags du fichier : '+(c.tags.join(', ')||'aucun'),(s.tags||[]).join(', '));
  if(v===null)return;
  s.tags=[...new Set(v.split(/[,;]/).map(x=>x.trim()).filter(Boolean))];save();render();
}

/* ---------- Session Flashcards ---------- */
function pick(n){
  const v=vis(),now=Date.now();
  const due=v.filter(c=>{const s=stt(c);return s.l!=null&&s.due<=now}).sort((a,b)=>stt(a).l-stt(b).l||stt(a).due-stt(b).due);
  const nw=shuf(v.filter(c=>stt(c).l==null));
  const rest=v.filter(c=>{const s=stt(c);return s.l!=null&&s.due>now}).sort((a,b)=>stt(a).due-stt(b).due);
  const all=[...due,...nw,...rest];return shuf(n?all.slice(0,n):all);
}
function start(){
  const m=S.sm||'std',q=pick(m==='win'?(S.wz||0):S.size);if(!q.length)return;dd='';
  sess={q,total:q.length,done:0,fail:0,flip:false,rq:new Set(),t0:Date.now(),mode:m};
  render();
}
function quit(){sess=null;render()}
function flip(){
  sess.flip=true;
  const c=sess.q[0];
  if(S.auto)speak(cards.indexOf(c));
  lookupOnFlip(c);
  review(1);
}
function rate(r){
  const c=sess.q.shift(),s=ens(c);
  s.l=nl(s.l,r);s.due=Date.now()+IV[s.l]*DAY;s.n++;
  const now=Date.now(),h=S.h||(S.h={}),e=h[dk(now)]||(h[dk(now)]={n:0,a:[0,0,0,0],ms:0});
  e.n++;e.a[r]++;e.ms+=Math.min(now-sess.t0,6e4);sess.t0=now;save();
  if(sess.mode==='win'){
    if(r===0){sess.fail++;sess.q.splice(Math.min(sess.q.length,4+(Math.random()*3|0)),0,c)}else sess.done++;
  }else{
    sess.done++;if(r===0&&!sess.rq.has(c.id)){sess.rq.add(c.id);sess.q.push(c);sess.total++}
  }
  sess.flip=false;render();
}

/* ---------- Rendu & Vues ---------- */
function setLock(on){document.body.classList.toggle('in-session',!!on)}
function render(){
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
  $('nav').style.display=sess||Q||M?'none':'';
  if(sess)review();
  else if(Q)quizV();
  else if(M)memoV();
  else{setLock(false);({home:homeV,cards:listV,stats:statsV,settings:setV})[tab]()}
}
function fz(txt,maxPx,compact){
  const n=(txt||'').length;
  const px=n<=10?maxPx:n<=18?Math.round(maxPx*.82):n<=28?Math.round(maxPx*.68):Math.round(maxPx*.56);
  return `font-size:clamp(${compact?18:22}px,${compact?'5.5vw':'7.5vw'},${px}px)`;
}
function review(anim){
  if(!sess.q.length)return endV();
  setLock(true);
  const c=sess.q[0],i=cards.indexOf(c),g=gl(c),p=sess.done/sess.total*100;
  const top=`<div class=top><button class=x onclick="quit()">✕</button><div class=bar><i style="width:${p}%"></i></div><span>${sess.done}/${sess.total}${sess.mode==='win'&&sess.fail?' · '+sess.fail+' ✗':''}</span></div>`;
  const ex=getExample(c);
  const exHtml=ex
    ?`<div class=ex-box>
      <div class=ex-hd>
        <span>Exemple</span>
        <div class=ex-act>
          <button class=ex-mini onclick="openExEdit(${i})" title="Modifier l'exemple">✎</button>
          <button class=ex-mini onclick="speakEx(${i})" title="Écouter l'exemple">🔊</button>
        </div>
      </div>
      <div class=ex-txt>${esc(ex.fr)}</div>
      ${ex.en?`<div class=ex-en>${esc(ex.en)}</div>`:''}
    </div>`
    :'';
  const back=`<div class="card bk ${anim?'in':''}">
    <div class=bk-scroll>
      <div class=bk-inner>
        <div class=bk-head>
          <div class=big style="${fz(c.french,30,true)}">${esc(c.french)}</div>
          <button class=spk onclick="speak(${i})" title="Écouter le mot en français">🔊</button>
        </div>
        <div class=tr-box>
          ${c.english?`<div class=tr-line><span class=tr-tag>EN</span><span class=tr-en>${esc(c.english)}</span></div>`:''}
          ${c.chinese?`<div class=tr-line><span class=tr-tag>中文</span><span class=tr-zh>${esc(c.chinese)}</span></div>`:''}
        </div>
        ${exHtml}
      </div>
    </div>
    <div class=chips>
      <span class="badge g${g}">${g==='N'?'Nouveau':g}</span>
      <span class=chip>${esc(c.deck)}</span>
      ${tg(c).map(t=>`<span class=chip>${esc(t)}</span>`).join('')}
      <span class=chip onclick="tagIdx(${i})">🏷 tag</span>
      ${!ex?`<span class=chip onclick="openExEdit(${i})">✎ exemple</span>`:''}
    </div>
  </div>
  <div class=rate>${['Oublié','Difficile','Bien','Facile'].map((t,r)=>`<button style="background:var(--g${'FDBA'[r]})" onclick="rate(${r})">${t}<small>→ ${GR[nl(stt(c).l,r)]}</small></button>`).join('')}</div>`;
  const front=`<div class=card onclick="flip()"><div class=big style="${fz(c.french,48,false)}">${esc(c.french)}</div><p class=mu style="margin-top:8px">Touche pour retourner</p></div><div class=rate style="visibility:hidden"><button>x<small>x</small></button></div>`;
  $('#view').innerHTML=`<div class=rv>${top}${sess.flip?back:front}</div>`;
}
function endV(){
  setLock(false);
  $('#view').innerHTML=`<div class=rv style="justify-content:center;text-align:center"><h1>Bravo !</h1><p class=mu>${sess.mode==='win'?pl(sess.total,'carte')+' réussie'+(sess.total>1?'s':'')+(sess.fail?' · '+pl(sess.fail,'échec')+' en chemin':' du premier coup'):pl(sess.done,'réponse')}</p><button class=go onclick="quit()">Retour</button></div>`;
}

const MD=[['std','Standard'],['win','Réussite'],['quiz','Quiz'],['aud','Audio'],['memo','Mémo']];
const MDT={
  std:"Un nombre fixe de cartes. Chaque réponse fait avancer le compteur ; une carte « Oublié » revient une fois en fin de session.",
  win:"Toutes les cartes du filtre. Une carte « Oublié » revient jusqu'à ce que tu la réussisses : le compteur n'avance que sur les réussites.",
  quiz:"Le mot en français s'affiche : choisis la bonne traduction (anglais / chinois) parmi 4 propositions.",
  aud:"Écoute le mot en français (caché), puis choisis le bon mot parmi 4 propositions.",
  memo:"16 tuiles par planche : associe 8 mots français à leur traduction."
};
const sgb=(k,o,d,fn)=>`<div class=seg>${o.map(([v,t])=>`<button class="${(S[k]??d)===v?'on':''}" onclick="S.${k}=${v};save();${fn}()">${t}</button>`).join('')}</div>`;
function lsel(){
  const n={N:0,A:0,B:0,C:0,D:0,E:0,F:0},sel=S.fl||[];visBase().forEach(c=>n[gl(c)]++);
  return `<div class=tiles>${['N','A','B','C','D','E','F'].map(k=>`<div class="tile g${k}${sel.includes(k)?' sel':''}" onclick="tlv('${k}')"><b>${n[k]}</b><span>${k==='N'?'Nouveau':k}</span></div>`).join('')}</div><p class=mu style="margin:8px 2px 0">${sel.length?'Niveaux choisis : '+sel.map(k=>k==='N'?'Nouveau':k).join(', ')+' · touche un niveau pour le retirer':'Touche un ou plusieurs niveaux pour filtrer (rien = tous)'}</p>`;
}
function tlv(k){const a=S.fl||[],i=a.indexOf(k);i<0?a.push(k):a.splice(i,1);S.fl=a;save();render()}

function homeV(){
  if(S.rm==='t')return tableV();
  const v=vis(),now=Date.now(),sm=S.sm||'std',due=v.filter(c=>{const s=stt(c);return s.l!=null&&s.due<=now}).length;
  const qz=sm==='quiz'||sm==='aud',mm=sm==='memo';
  const nq=sm==='quiz'?v.filter(hasTr).length:v.length;
  const nm=mm?v.filter(hasTr).length:0,mb=mm?memoBoards(v,S.mb??1):[],mt=mb.reduce((s,b)=>s+b.length*2,0);
  const cnt=mm?mb.length:qz?(nq>=2?Math.min(S.qn||20,nq):0):sm==='win'?(S.wz?Math.min(S.wz,v.length):v.length):Math.min(S.size,v.length);
  const sz=mm
    ?`<h3>Nombre de planches</h3>${sgb('mb',[[1,'1'],[2,'2'],[3,'3'],[0,'Toutes']],1,'homeV')}`
    :`<h3>${qz?'Nombre de questions':sm==='win'?'Nombre de cartes':'Cartes par session'}</h3>`
      +(qz?sgb('qn',[[10,'10'],[20,'20'],[30,'30']],20,'homeV'):sm==='win'?sgb('wz',[[0,'Toutes'],[20,'20'],[50,'50'],[100,'100']],0,'homeV'):sgb('size',[[20,'20'],[50,'50'],[80,'80'],[100,'100']],50,'homeV'));
  const goLbl=mm?(mb.length?`${pl(mb.length,'planche')} · ${mt} tuiles`:'0 planche'):pl(cnt,qz?'question':'carte');
  $('#view').innerHTML=`<h1>Cartes Français</h1>${rmSeg()}`+(!cards.length
    ?`<p class=mu>Aucune carte chargée. Ajoute un fichier .csv dans decks/ ou configure ton lien Google Apps Script dans Réglages, puis recharge.</p>${loadErr?`<p class=err>${esc(loadErr)}</p>`:''}`
    :`${lsel()}
    <p class=mu style="margin:6px 2px 0">${due} à revoir aujourd'hui · ${pl(v.length,'carte')}${mm?' · '+nm+' avec traduction':''}</p>
    ${fsel()}
    <h3>Mode</h3><div class="seg s5">${MD.map(([k,t])=>`<button class="${sm===k?'on':''}" onclick="S.sm='${k}';save();homeV()">${t}</button>`).join('')}</div>
    <p class=mu style="margin:8px 2px 0">${MDT[sm]}</p>
    ${sz}
    <button class=go ${cnt===0?'disabled':''} onclick="go()">Commencer (${goLbl})</button>`);
}

/* ---------- Onglet Cartes ---------- */
function listV(){
  $('#view').innerHTML=`<h1>Cartes</h1><input type=search id=qs placeholder="Rechercher un mot, traduction, exemple ou deck" value="${esc(qs)}" oninput="qs=this.value;fillList()"><div id=ls style="margin-top:12px"></div>`;
  fillList();
}
function fillList(){
  const t=qs.trim().toLowerCase(),v=cards.filter(c=>{
    if(!t)return true;
    const ex=getExample(c);
    return [c.french,c.english,c.chinese,ex?ex.fr:'',ex?ex.en:'',c.deck,...tg(c)].join(' ').toLowerCase().includes(t);
  });
  $('#ls').innerHTML=v.slice(0,300).map(c=>{const i=cards.indexOf(c),g=gl(c),tgs=tg(c);
    return `<div class=it onclick="tagIdx(${i})">
      <span class=h>${esc(c.french)}</span>
      <div class=m>
        ${c.english?`<div class=em>${esc(c.english)}</div>`:''}
        ${c.chinese?`<div class=zh>${esc(c.chinese)}</div>`:''}
        <small>${esc(c.deck)}${tgs.length?' · '+tgs.map(esc).join(', '):''}</small>
      </div>
      <button class=spkb onclick="speak(${i},event)" title="Écouter">🔊</button>
      <span class="badge g${g}">${g}</span>
    </div>`}).join('')
    +(v.length>300?`<p class=mu>${v.length-300} cartes de plus : affine la recherche.</p>`:'')||'<p class=mu>Aucun résultat</p>';
}

/* ---------- Onglet Réglages ---------- */
function fmtSync(ts){
  if(!ts)return '';
  const d=new Date(ts);
  return ' · synchro '+d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+' à '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
}
function setV(){
  const d={};cards.forEach(c=>d[c.deck]=(d[c.deck]||0)+1);
  const u=drvUrl(),gk=(S.gkey||'').trim();
  const totalUniq=new Set(cards.map(c=>exKey(c.french))).size;
  const missing=missingExampleCards().length;
  const have=Math.max(0,totalUniq-missing);
  const repoCount=Object.keys(REPO_EX).length;
  const dlBlock=dlState.run
    ?`<div class=dl-box>
        <div class=dl-row><span>Téléchargement en cours…</span><span>${dlState.done}/${dlState.total} · ${dlState.found} trouvé${dlState.found>1?'s':''}</span></div>
        <div class=bar><i style="width:${dlState.total?Math.round(dlState.done/dlState.total*100):0}%"></i></div>
      </div>
      <button class="btn stop" onclick="stopDownloadExamples()">⏹ Arrêter</button>`
    :`<button class=btn ${missing===0?'disabled':''} onclick="downloadAllExamples()">⬇ Télécharger les exemples hors ligne${missing?` (${missing} manquant${missing>1?'s':''})`:' (tout est complet)'}</button>`;

  $('#view').innerHTML=`<h1>Réglages</h1>
  <label class="btn set-row"><span>Audio au retournement</span><input type=checkbox ${S.auto?'checked':''} onchange="S.auto=this.checked;save()"></label>
  <h3>Vitesse de la voix française</h3>
  ${sgb('rate',[[0.75,'Lente'],[0.95,'Normale'],[1.1,'Rapide']],0.95,'setV')}
  <h3>Source des decks · ${u?'GitHub + Google Drive':'GitHub (decks/)'}</h3>
  <input type=url id=drvu placeholder="URL Google Apps Script (.../exec?key=...)" value="${esc(u)}" autocomplete="off" spellcheck="false">
  <button class=btn style="margin-top:8px" onclick="saveDrv()">Enregistrer la source et recharger</button>
  ${loadErr?`<p class=err>${esc(loadErr)}</p>`:''}
  <h3>Phrases d'exemple hors ligne</h3>
  <p class=mu>${have}/${totalUniq} mot${totalUniq>1?'s':''} avec exemple${repoCount?` · ${repoCount} dans decks/examples.json`:''}. Stockage permanent illimité sur l'appareil (source Tatoeba gratuite).</p>
  ${dlBlock}
  ${dlState.msg?`<p class=mu style="margin:6px 2px">${esc(dlState.msg)}</p>`:''}
  <button class=btn onclick="exportExamplesJson()">Exporter examples.json (pour GitHub)</button>
  <label class=btn>Importer examples.json<input type=file accept=".json,application/json" hidden onchange="importExamplesJson(this.files[0])"></label>
  <details class=adv>
    <summary>Option avancée (IA Gemini)</summary>
    <div class=adv-body>
      <p class=mu>Optionnel : si tu renseignes une clé API Gemini (stockée uniquement sur cet appareil), elle sert de secours pendant le téléchargement uniquement pour les expressions introuvables sur Tatoeba.</p>
      <input type=password id=gkey placeholder="Clé API Gemini (optionnel)" value="${esc(gk)}" autocomplete="off" spellcheck="false">
      <button class=btn style="margin-top:8px" onclick="saveKey()">Enregistrer la clé API</button>
    </div>
  </details>
  <h3>Decks · ${cards.length} cartes${fmtSync(lastSync)}</h3>
  ${Object.entries(d).sort((a,b)=>collate(a[0],b[0])).map(([k,n])=>`<div class=it style="cursor:default"><div class=m>${esc(k)}</div><span class=mu>${n}</span></div>`).join('')||'<p class=mu>Aucun deck</p>'}
  <button class=btn onclick="reload()">↻ Recharger les decks</button>
  <h3>Sauvegarde de la progression</h3>
  <button class=btn onclick="exp()">Exporter (fichier JSON)</button>
  <label class=btn>Importer une sauvegarde<input type=file accept=".json,application/json" hidden onchange="imp(this.files[0])"></label>
  <h3>Application</h3>
  <button class=btn onclick="upd()">Forcer la mise à jour de l'application</button>
  <p class=mu style="text-align:center;margin-top:10px">Version ${VER}</p>`;
}
async function saveDrv(){
  S.drv=($('#drvu').value||'').trim();
  save();
  try{localStorage.removeItem('fr.drv_cache');localStorage.removeItem(CACHE_KEY)}catch(e){}
  await idbSet('drv_cache',null);
  await reload();
}
function saveKey(){S.gkey=($('#gkey').value||'').trim();save();alert(S.gkey?'Clé API enregistrée sur cet appareil.':'Clé API retirée.');setV()}
async function upd(){try{const r=await navigator.serviceWorker.getRegistrations();await Promise.all(r.map(x=>x.unregister()));const k=await caches.keys();await Promise.all(k.filter(x=>x!=='frcards-data').map(x=>caches.delete(x)))}catch(e){}location.reload()}
async function reload(){$('#view').innerHTML='<p class=mu>Chargement…</p>';await load(true);render()}
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='frcards-progress-'+new Date().toISOString().slice(0,10)+'.json';a.click()}
async function imp(f){if(!f)return;try{const o=JSON.parse(await f.text());if(!o.c)throw 0;S={size:50,auto:true,rate:0.95,ex:{},...o};save();render();alert('Sauvegarde importée')}catch(e){alert('Fichier invalide')}}

/* ---------- Historique (Flashcards uniquement) ---------- */
function calGo(n){let m=calM.m+n,y=calM.y;if(m<0){m=11;y--}if(m>11){m=0;y++}calM={y,m};statsV()}
function statsV(){
  const sc=$('#view').scrollTop,h=S.h||{},keys=Object.keys(h).sort(),now=new Date();
  const dn=d=>(h[dk(d)]||{}).n||0,sum=n=>{let t=0;for(let i=0;i<n;i++)t+=dn(addD(now,-i));return t};
  const kd=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
  const fd=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
  const tot=keys.reduce((s,k)=>s+h[k].n,0),q=[0,0,0,0];
  keys.forEach(k=>h[k].a.forEach((v,i)=>q[i]+=v));
  const ms=keys.reduce((s,k)=>s+h[k].ms,0),avg=keys.length?ms/keys.length/6e4:0;
  let cur=0,d=new Date(now);if(!dn(d))d=addD(d,-1);while(dn(d)){cur++;d=addD(d,-1)}
  let best=0,run=0,prev=null;
  keys.forEach(k=>{if(!h[k].n)return;const dt=kd(k);run=prev&&dk(addD(prev,1))===k?run+1:1;prev=dt;if(run>best)best=run});
  const bk=keys.reduce((b,k)=>!b||h[k].n>h[b].n?k:b,null);
  const bars=[];for(let i=chartN-1;i>=0;i--){const dt=addD(now,-i);bars.push([dt,dn(dt)])}
  const mx=Math.max(1,...bars.map(b=>b[1]));
  if(!calM)calM={y:now.getFullYear(),m:now.getMonth()};
  const off=(new Date(calM.y,calM.m,1).getDay()+6)%7,nd=new Date(calM.y,calM.m+1,0).getDate();
  const atNow=calM.y===now.getFullYear()&&calM.m===now.getMonth();
  let cells='';for(let i=0;i<off;i++)cells+='<div></div>';
  for(let i=1;i<=nd;i++){
    const k=dk(new Date(calM.y,calM.m,i)),n=(h[k]||{}).n||0,goal=n>=100,lv=!n?0:goal?4:Math.max(1,Math.ceil(n/25));
    cells+=`<div class="d l${lv}${k===dk(now)?' td':''}"${lv?` style="background:color-mix(in srgb,${goal?'var(--gA)':'var(--gF)'} ${goal?85:lv*22}%,var(--cd))"`:''}>${i}${n?`<small>${n}</small>`:''}</div>`;
  }
  const qc=['--gF','--gD','--gB','--gA'],ql=['Oublié','Difficile','Bien','Facile'];
  const ok=tot-q[0],fm=m=>m<1?Math.round(m*60)+' s':Math.round(m)+' min';
  $('#view').innerHTML=`<h1>Historique</h1>
  <div class=grid2>
    <div class="st w"><span>Cartes révisées</span><b>${tot}</b></div>
    <div class=st><span>Série en cours</span><b>${cur} j</b><small>record : ${best} j</small></div>
    <div class=st><span>Meilleur jour</span><b>${bk?h[bk].n:0}</b><small>${bk?fd(kd(bk)):'–'}</small></div>
    <div class=st><span>7 derniers jours</span><b>${sum(7)}</b></div>
    <div class=st><span>30 derniers jours</span><b>${sum(30)}</b></div>
  </div>
  <div class=pn><div class=hd><span>Cartes par jour</span><div class="seg s">${[7,30].map(x=>`<button class="${chartN===x?'on':''}" onclick="chartN=${x};statsV()">${x} j</button>`).join('')}</div></div>
    <div class=chart>${bars.map(([dt,n],i)=>`<div class=col><i${i===bars.length-1?' class=t':''} style="height:${n/mx*100}%"></i></div>`).join('')}</div>
    <div class=ax><span>${fd(bars[0][0])}</span><span>max ${mx}</span><span>aujourd'hui</span></div></div>
  <div class=pn><div class=hd><button class=nav2 onclick="calGo(-1)">‹</button><span style="text-transform:capitalize">${new Date(calM.y,calM.m,1).toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</span><button class=nav2 style="${atNow?'visibility:hidden':''}" onclick="calGo(1)">›</button></div>
    <div class=cal>${['L','M','M','J','V','S','D'].map(x=>`<div class=wd>${x}</div>`).join('')}${cells}</div><p class=mu style="margin:10px 0 0">🔴 de 1 à 99 cartes · 🟢 100 cartes ou plus (objectif du jour)</p></div>
  <div class=grid2>
    <div class=st><span>Temps moyen par jour</span><b>${keys.length?fm(avg):'–'}</b><small>${keys.length} jour${keys.length>1?'s':''} révisé${keys.length>1?'s':''}</small></div>
    <div class=st><span>Taux de réussite</span><b>${tot?Math.round(ok/tot*100)+' %':'–'}</b><small>réponses hors « Oublié »</small></div>
  </div>
  <div class=pn><div class=hd><span>Qualité des réponses</span></div>
    <div class=qb>${tot?q.map((v,i)=>`<i style="width:${v/tot*100}%;background:var(${qc[i]})"></i>`).join(''):''}</div>
    <div class=ql>${ql.map((t,i)=>`<div><i style="background:var(${qc[i]})"></i>${t} · ${q[i]}${tot?` (${Math.round(q[i]/tot*100)} %)`:''}</div>`).join('')}</div></div>
  ${tot?'':'<p class=mu>L\'historique se remplit à chaque carte révisée.</p>'}`;
  $('#view').scrollTop=sc;
}

/* ---------- Mode Tableau ---------- */
function rmSeg(){return `<div class=seg style="margin-bottom:14px">${[['f','Flashcards'],['t','Tableau']].map(([k,t])=>`<button class="${(S.rm||'f')===k?'on':''}" onclick="S.rm='${k}';save();dd='';render()">${t}</button>`).join('')}</div>`}
function tableV(){
  $('#view').innerHTML=`<h1>Cartes Français</h1>${rmSeg()}${cards.length?fsel()+lsel():''}`+(!cards.length?'<p class=mu>Aucune carte chargée.</p>':
  `<input type=search placeholder="Rechercher dans le tableau" value="${esc(tq)}" oninput="tq=this.value;tFill()" style="margin-top:12px"><p class=mu id=tn style="margin:10px 2px"></p>
  <div class=tw><div class="tr th"><span>Français</span><span>Anglais</span><span>Chinois</span><span>Exemple</span></div><div id=tbd></div></div>`);
  if(cards.length)tFill();
}
function tFill(){
  const t=tq.trim().toLowerCase(),r=vis().filter(c=>{
    if(!t)return true;
    const ex=getExample(c);
    return [c.french,c.english,c.chinese,ex?ex.fr:'',ex?ex.en:'',c.deck,...tg(c)].join(' ').toLowerCase().includes(t);
  });
  $('#tn').textContent=pl(r.length,'carte')+' · touche un mot en français pour l\'entendre';
  $('#tbd').innerHTML=r.map(c=>{const ex=getExample(c);return `<div class=tr><b class=h onclick="speak(${c.i})">${esc(c.french)}</b><span class=e>${esc(c.english)}</span><span class=z>${esc(c.chinese)}</span><span class=ex>${ex?esc(ex.fr):'—'}</span></div>`}).join('');
}

/* ---------- Quiz & Mode Audio ---------- */
const hasTr=c=>!!((c.english&&c.english.trim())||(c.chinese&&c.chinese.trim()));
const trPair=c=>[c.english,c.chinese].filter(Boolean).join(' · ');
let Q=null;
const go=()=>{const m=S.sm||'std';m==='memo'?startM():m==='quiz'||m==='aud'?startQ(m==='aud'):start()};
function startQ(aud){
  const pool=aud?vis():vis().filter(hasTr);
  const fullPool=aud?cards:cards.filter(hasTr);
  if(pool.length<2||fullPool.length<2)return;
  const it=shuf(pool.slice()).slice(0,S.qn||20).map(c=>{
    const key=aud?c.french.toLowerCase():trPair(c).toLowerCase();
    const dist=[],used=new Set([key]);
    for(const o of shuf(fullPool.slice())){
      const ok=aud?o.french.toLowerCase():trPair(o).toLowerCase();
      if(!used.has(ok)){used.add(ok);dist.push(o);if(dist.length===3)break}
    }
    return {c,opts:shuf([c,...dist])};
  });
  if(!it.length)return;dd='';
  Q={it,i:0,ok:0,res:[],aud,sel:null};render();
  if(aud)speak(it[0].c.i);
}
function quizV(){
  if(Q.i>=Q.it.length)return qEnd();
  setLock(true);
  const x=Q.it[Q.i],a=Q.sel!=null,n=Q.it.length,ex=getExample(x.c);
  const head=Q.aud&&!a
    ?`<button class=spk style="width:80px;height:80px;font-size:36px" onclick="speak(${x.c.i})">🔊</button><p class=mu style="margin-top:8px">Écoute le mot en français, puis choisis la bonne réponse</p>`
    :`<div class=big style="${fz(x.c.french,34,true)}">${esc(x.c.french)}</div>`
      +(a?`<div class=mu style="font-size:14.5px;color:var(--tx)">${esc(trPair(x.c))}</div>${ex?`<div class=mu style="font-style:italic;max-width:460px;font-size:13px">${esc(ex.fr)}</div>`:''}`
        :'<p class=mu style="margin-top:4px">Choisis la bonne traduction</p>');
  const optHtml=(o,k)=>{
    const cls='opt'+(a?(o.id===x.c.id?' ok':k===Q.sel?' ko':' dim'):'');
    const lbl=Q.aud
      ?`<span>${esc(o.french)}</span>${a?`<small>${esc(trPair(o))}</small>`:''}`
      :`<span>${esc(o.english||o.chinese)}</span>${o.english&&o.chinese?`<small>${esc(o.chinese)}</small>`:''}`;
    return `<button class="${cls}"${a?' disabled':''} onclick="qPick(${k})">${lbl}</button>`;
  };
  $('#view').innerHTML=`<div class=rv><div class=top><button class=x onclick="qQuit()">✕</button><div class=bar><i style="width:${(Q.i+(a?1:0))/n*100}%"></i></div><span>${Q.i+(a?1:0)}/${n} · ${Q.ok} ✓</span></div>
  <div class=qa>${head}</div>
  <div class=opts>${x.opts.map(optHtml).join('')}</div>
  ${a?`<div class=wbtn><button onclick="speak(${x.c.i})">🔊 Réécouter</button><button style="background:var(--ac);color:#fff" onclick="qNext()">${Q.i+1<n?'Suivant':'Terminer'}</button></div>`:''}</div>`;
}
function qPick(k){
  if(Q.sel!=null)return;const x=Q.it[Q.i];Q.sel=k;
  const ok=x.opts[k].id===x.c.id;if(ok)Q.ok++;
  Q.res.push({c:x.c,ok});
  quizV();if(!Q.aud&&S.auto)speak(x.c.i);
}
function qNext(){Q.i++;Q.sel=null;quizV();if(Q.aud&&Q.i<Q.it.length)speak(Q.it[Q.i].c.i)}
function qQuit(){Q=null;render()}
function qEnd(){
  setLock(false);
  const bad=Q.res.filter(r=>!r.ok);
  $('#view').innerHTML=`<div style="text-align:center"><h1 style="margin-top:24px">${Q.ok}/${Q.it.length}</h1><p class=mu>${Math.round(Q.ok/Q.it.length*100)} % de bonnes réponses · ${Q.aud?'Audio':'Quiz'}</p></div>
  ${bad.length?`<h3>À revoir</h3>${bad.map(r=>`<div class=it onclick="speak(${r.c.i})"><span class=h>${esc(r.c.french)}</span><div class=m><div class=em>${esc(r.c.english)}</div><div class=zh>${esc(r.c.chinese)}</div></div><span>🔊</span></div>`).join('')}`:'<p class=mu style="text-align:center">Aucune erreur 🎉</p>'}
  <button class=go onclick="qQuit()">Retour</button>`;
}

/* ---------- Mode Mémo (16 tuiles par planche : 8 paires français ↔ traduction) ---------- */
function memoBoards(list,maxB,rnd){
  const src=list.filter(hasTr),rem=rnd?shuf(src.slice()):src.slice(),boards=[];
  while(rem.length>=2&&(!maxB||boards.length<maxB)){
    const b=[],sf=new Set(),st=new Set(),next=[];
    for(const c of rem){
      const fk=c.french.trim().toLowerCase(),tk=trPair(c).toLowerCase();
      if(b.length<8&&!sf.has(fk)&&!st.has(tk)){b.push(c);sf.add(fk);st.add(tk)}
      else next.push(c);
    }
    if(b.length<2)break;
    boards.push(b);rem.length=0;rem.push(...next);
  }
  return boards;
}
let M=null;
function mClear(){if(M&&M.tm){clearTimeout(M.tm);M.tm=null}}
function mMakeTiles(b){return shuf(b.flatMap(c=>[{id:c.id,c,k:'fr',done:false},{id:c.id,c,k:'tr',done:false}]))}
function startM(){
  const boards=memoBoards(vis(),S.mb??1,true);
  if(!boards.length)return;
  dd='';mClear();
  M={boards,bi:0,tiles:mMakeTiles(boards[0]),open:[],bad:[],tm:null,moves:0,err:0,last:null,miss:{},t0:Date.now(),dur:0,end:false};
  render();
}
function mQuit(){mClear();M=null;render()}
function mNextBoard(){
  if(!M)return;
  mClear();M.bi++;M.tiles=mMakeTiles(M.boards[M.bi]);M.open=[];M.bad=[];M.last=null;memoV();
}
function mTap(idx){
  if(!M||M.end)return;
  const t=M.tiles[idx];
  if(!t||t.done)return;
  if(M.tm){clearTimeout(M.tm);M.tm=null;M.bad=[];M.open=[]}
  if(M.open.length===1){
    if(M.open[0]===idx){M.open=[];memoV();return}
    if(M.tiles[M.open[0]].k===t.k){M.open=[idx];memoV();return}
  }
  M.open.push(idx);
  if(M.open.length<2){memoV();return}
  const [i1,i2]=M.open,a=M.tiles[i1],b=M.tiles[i2];
  M.moves++;
  if(a.id===b.id&&a.k!==b.k){
    a.done=b.done=true;M.open=[];M.last=a.c;
    if(S.auto)speak(a.c.i);
    if(M.tiles.every(x=>x.done)&&M.bi+1>=M.boards.length)M.dur=Date.now()-M.t0;
    memoV();
  }else{
    M.err++;
    M.miss[a.id]=(M.miss[a.id]||0)+1;
    if(b.id!==a.id)M.miss[b.id]=(M.miss[b.id]||0)+1;
    M.bad=[i1,i2];memoV();
    M.tm=setTimeout(()=>{if(!M)return;M.tm=null;M.bad=[];M.open=[];memoV()},550);
  }
}
function mTileFz(txt){const n=txt.length;return n<=10?'m1':n<=22?'m2':'m3'}
function memoV(){
  if(M.end)return mEnd();
  setLock(true);
  const totP=M.boards.reduce((s,b)=>s+b.length,0);
  const prevP=M.boards.slice(0,M.bi).reduce((s,b)=>s+b.length,0);
  const bP=M.boards[M.bi].length,bD=M.tiles.filter(t=>t.done).length/2,allDone=bD===bP;
  const pct=(prevP+bD)/totP*100,n=M.tiles.length,cols=n<=4?2:n<=6?3:4,rows=Math.ceil(n/cols);
  const info=M.boards.length>1?`Planche ${M.bi+1}/${M.boards.length} · ${bD}/${bP}`:`${bD}/${bP} paires${M.err?' · '+M.err+' ✗':''}`;
  const tiles=M.tiles.map((t,idx)=>{
    const open=M.open.includes(idx),bad=M.bad.includes(idx);
    const txt=t.k==='fr'?t.c.french:trPair(t.c);
    const cls=['mt',t.k,t.done?'ok':'',open&&!bad?'sel':'',bad?'ko':'',mTileFz(txt)].filter(Boolean).join(' ');
    return `<button class="${cls}"${t.done?' disabled':''} onclick="mTap(${idx})"><span>${esc(txt)}</span></button>`;
  }).join('');
  const lastEx=M.last?getExample(M.last):null;
  const fb=M.last
    ?`<div class=mfb onclick="speak(${M.last.i})"><b class=h>${esc(M.last.french)}</b><div class=m>${esc(trPair(M.last))}${lastEx?`<small>${esc(lastEx.fr)}</small>`:''}</div><span>🔊</span></div>`
    :`<div class="mfb empty"><span class=mu>Associe chaque mot français à sa traduction</span></div>`;
  const nextBtn=allDone
    ?(M.bi+1<M.boards.length
      ?`<button class=go style="margin-top:4px" onclick="mNextBoard()">Planche suivante (${M.bi+2}/${M.boards.length}) →</button>`
      :`<button class=go style="margin-top:4px" onclick="M.end=true;memoV()">Voir le résumé</button>`)
    :'';
  $('#view').innerHTML=`<div class=rv><div class=top><button class=x onclick="mQuit()">✕</button><div class=bar><i style="width:${pct}%"></i></div><span>${info}</span></div>
  <div class=mgrid style="--mc:${cols};--mr:${rows}">${tiles}</div>${fb}${nextBtn}</div>`;
}
function mEnd(){
  setLock(false);
  const all=M.boards.flat(),pairs=all.length,sec=Math.max(1,Math.round((M.dur||Date.now()-M.t0)/1000));
  const tm=sec>=60?Math.floor(sec/60)+' min '+String(sec%60).padStart(2,'0')+' s':sec+' s';
  const bad=all.filter(c=>M.miss[c.id]).sort((a,b)=>M.miss[b.id]-M.miss[a.id]);
  const ok=all.filter(c=>!M.miss[c.id]);
  const row=c=>`<div class=it onclick="speak(${c.i})"><span class=h>${esc(c.french)}</span><div class=m><div class=em>${esc(c.english)}</div><div class=zh>${esc(c.chinese)}</div></div><span>🔊</span></div>`;
  $('#view').innerHTML=`<div style="text-align:center"><h1 style="margin-top:24px">Bravo !</h1>
  <p class=mu>${pl(pairs,'paire')} · ${pl(M.moves,'essai')}${M.err?' · '+pl(M.err,'erreur'):' · sans erreur 🎉'} · ${tm}</p></div>
  ${bad.length?`<h3>À revoir (${bad.length})</h3>${bad.map(row).join('')}`:''}
  ${ok.length?`<h3>${bad.length?'Autres paires':'Toutes les paires'} (${ok.length})</h3>${ok.map(row).join('')}`:''}
  <div class=wbtn style="margin-top:16px"><button onclick="mQuit()">Retour</button><button style="background:var(--ac);color:#fff" onclick="startM()">Rejouer</button></div>`;
}

/* ---------- Démarrage instantané + synchronisation silencieuse ---------- */
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;sess=null;Q=null;mClear();M=null;dd='';closeExEdit();render()});

(async function boot(){
  const syncCache=readCardsCacheSync();
  if(syncCache){
    setCards(syncCache.cards);
    lastSync=syncCache.ts||0;
    render();
  }else{
    $('#view').innerHTML='<p class=mu>Chargement…</p>';
  }

  const [idbState,idbCards,idbEx,idbRepoEx]=await Promise.all([
    idbGet('state'),idbGet('cards_cache'),idbGet('examples_store'),idbGet('repo_examples')
  ]);
  if(idbState&&!S.drv&&idbState.drv){
    S={...idbState,...S,drv:idbState.drv,c:Object.keys(S.c||{}).length?S.c:(idbState.c||{})};
    try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  }
  if(idbEx&&typeof idbEx==='object'){
    EX={...(idbEx.ex||{}),...EX};
    EXM={...(idbEx.exm||{}),...EXM};
  }
  if(idbRepoEx&&typeof idbRepoEx==='object')REPO_EX=idbRepoEx;

  if(!cards.length&&idbCards&&Array.isArray(idbCards.cards)&&idbCards.cards.length){
    setCards(idbCards.cards);
    lastSync=idbCards.ts||0;
    try{localStorage.setItem(CACHE_KEY,JSON.stringify(idbCards))}catch(e){}
    render();
  }

  const prevSig=cards.map(c=>c.id+'|'+c.english+'|'+c.chinese+'|'+c.example).join('\n');
  const prevRepoN=Object.keys(REPO_EX).length;
  await load(true);
  const nextSig=cards.map(c=>c.id+'|'+c.english+'|'+c.chinese+'|'+c.example).join('\n');
  if(!sess&&!Q&&!M&&(nextSig!==prevSig||Object.keys(REPO_EX).length!==prevRepoN||!syncCache))render();
})();

window.speechSynthesis?.getVoices();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
