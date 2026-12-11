/* main.js — stage engine (scroll → scene wipes), HUD, deep links, boot */
const W=[1.6,4.2,2,2,2,1.4],T=W.reduce((a,b)=>a+b),S=[];{let a=0;W.forEach(w=>{S.push(a);a+=w})}   // scene weights → start offsets
const NK=['nav.home','nav.projects','nav.studio','nav.devlog','nav.about','nav.contact'],TH=['bl','ink','pa','ink','bl','ink'],HC=[C.pa,C.pa,C.ink,C.pa,C.pa,C.pa];
const K=[[62,24,11],[41,90,8],[91,12,14],[46,14,8],[90,80,16],[86,20,20]];                     // starburst: x vw, y vh, size vw per scene
const ANCHOR={'#home':0,'#projects':1,'#work':1,'#studio':2,'#devlog':3,'#about':4,'#contact':5};
const SC=[Hero,Work,Studio,Devlog,About,Contact];
const poly=c=>`polygon(0 0,${c}% 0,${c-30}% 100%,0 100%)`;
function App(){const ref=useRef(),[u,setU]=useState(0),[op,setOp]=useState(null),[l,tr]=useLang();
 const go=(i,instant)=>{const b=ref.current,top=b.getBoundingClientRect().top+scrollY;scrollTo({top:top+(i?(S[i]+.05)/T:0)*(b.offsetHeight-innerHeight),behavior:instant?'auto':'smooth'})};
 const open=id=>{location.hash='project='+encodeURIComponent(id)},close=()=>{history.pushState(null,'',location.pathname+location.search);setOp(null)};
 useEffect(()=>{document.body.style.overflow=op===null?'':'hidden';const k=e=>e.key==='Escape'&&op!==null&&close();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[op]);
 useEffect(()=>{let r;const f=()=>{cancelAnimationFrame(r);r=requestAnimationFrame(()=>{const b=ref.current.getBoundingClientRect();setU(clamp(-b.top/(b.height-innerHeight))*T)})};f();addEventListener('scroll',f,{passive:true});addEventListener('resize',f);return()=>{removeEventListener('scroll',f);removeEventListener('resize',f)}},[]);
 useEffect(()=>{const f=()=>{const m=location.hash.match(/^#project=(.+)$/);if(m)setOp(decodeURIComponent(m[1]));else{setOp(null);const s=ANCHOR[location.hash];if(s!=null)setTimeout(()=>go(s,true),60)}};f();addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 const w=S.map((s,i)=>i?clamp((u-s+.5)/.5):1),cur=w.reduce((a,x,i)=>x>.5?i:a,0),idx=w.reduce((a,x,i)=>x>0?i:a,0);
 const sp=idx?[0,1,2].map(k=>lerp(K[idx-1][k],K[idx][k],w[idx])):K[0];
 return h`<${React.Fragment}><div class="run" ref=${ref} style=${{height:T*80+'vh'}}><div class="stage">
 ${SC.map((Sc,i)=>{const c=w[i]*130,t=clamp((u-S[i]+.5)/W[i]);return h`<${React.Fragment} key=${i}>${i&&w[i]>0&&w[i]<1?h`<div class="band" style=${{zIndex:i*2+1,clipPath:poly(c+7)}}/>`:null}<div class=${'sc s-'+TH[i]+(i===0||w[i]>.4?' on':'')} style=${{zIndex:i*2+2,clipPath:i&&w[i]<1?poly(c):'none',visibility:w[i]>0?'visible':'hidden'}}><${Sc} t=${t} open=${open}/></div><//>`})}
 <div class="star" style=${{left:sp[0]+'vw',top:sp[1]+'vh',width:sp[2]+'vw',transform:`translate(-50%,-50%) rotate(${u*40}deg)`}}><${Star} n=${14} c=${C.or}/></div>
 <div class="hud" style=${{'--hc':HC[cur]}}><a class="logo" href="#home" onClick=${e=>{e.preventDefault();go(0)}}>MHV</a>
  <div class="dots">${NK.map((k,i)=>h`<button key=${k} class=${i===cur?'on':''} onClick=${()=>go(i)}>${tr(k)}</button>`)}<span class="sep"/>
   ${['en','es'].map(x=>h`<button key=${x} class=${'lg'+(l===x?' sel':'')} onClick=${()=>I18n.setLang(x)}>${x}</button>`)}
   <a class="cv" href=${'assets/resume-marceloherrera-'+l+'.pdf'} target="_blank" rel="noopener">${tr('nav.cv')}</a></div>
  ${cur===0?h`<div class="hint">${tr('hint.scroll')} <i>↓</i></div>`:null}
  <div class="rail" style=${{height:u/T*100+'%'}}/></div>
 </div></div>
 <footer class="foot"><span>MHV — Marcelo Herrera Vásquez</span><span>© 2026 · Plants Path Collective · Santiago, Chile</span><nav><a href="https://github.com/mherreravsquez" target="_blank" rel="noopener">GitHub</a><a href="https://plants-path-collective.github.io/" target="_blank" rel="noopener">Plants Path Collective</a></nav></footer>
 ${op!==null?h`<${Modal} key=${op} id=${op} close=${close} go=${open}/>`:null}<//>`}
(async()=>{const root=document.getElementById('root');
 try{await I18n.init();await loadData();ReactDOM.createRoot(root).render(h`<${App}/>`)}
 catch(e){console.error(e);root.innerHTML='<p style="padding:40px;font-family:monospace;color:#F1EADA">Could not load site data. Check data/projects.json and data/translations.json.</p>'}})();
