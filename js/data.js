/* data.js — loads data/projects.json + the devlog manifest, exposes helpers on globals (D, L, PAL…) */
const D={projects:[],sorted:[],posts:[]};
const L=(o,l)=>!o?'':typeof o==='string'?o:(o[l]||o.en||o.es||'');
const yearOf=p=>p.releaseDate?p.releaseDate.slice(0,4):(p.year||'');
const isStudio=p=>p.studio==='ppc',isJam=p=>(p.tags||[]).some(x=>/jam/i.test(x));
const inCat=(p,f)=>f==='all'||(f==='studio'?isStudio(p):f==='jam'?isJam(p):!isStudio(p));
const PAL=[{a:C.bl,c:[C.or,C.ink,C.pa],f:C.pa},{a:C.pa,c:[C.bl,C.or,C.ink],f:C.ink},{a:C.bl,c:[C.pa,C.ink,C.or],f:C.pa},{a:C.pa,c:[C.or,C.bl,C.ink],f:C.ink}];
function fmtDate(p,l){if(!p.releaseDate)return p.year?String(p.year):'';const[y,m,d]=p.releaseDate.split('-').map(Number);
 const M=l==='es'?['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']:['January','February','March','April','May','June','July','August','September','October','November','December'];
 return l==='es'?`${d} de ${M[m-1]}, ${y}`:`${d} of ${M[m-1]}, ${y}`}
async function loadData(){
 const r=await fetch('data/projects.json');if(!r.ok)throw new Error('projects.json '+r.status);
 D.projects=(await r.json()).projects;
 D.sorted=[...D.projects].sort((a,b)=>(b.releaseDate||'').localeCompare(a.releaseDate||''));
 try{D.posts=((await fetchManifest()).posts||[]).filter(p=>p.category==='game')}catch(_){D.posts=[]}
}
