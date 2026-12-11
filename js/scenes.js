/* scenes.js — one component per stage scene. Each receives t (0→1 local scroll progress); Work also gets open(id). */
const Hero=({t})=>{const[,tr]=useLang();
 return h`<div class="in hero"><${Field} cols=${[C.ink,C.pa,C.or]} op=${[.55,.3,.35]}/><${ChileMap}/>
 <h1 class="name" style=${{marginTop:'2vh'}}>${['MARCELO','HERRERA','VÁSQUEZ'].map((x,i)=>h`<span class="ln" key=${x} style=${{transform:`translateX(${(i%2?-1:1)*t*10}vw)`}}><${Letters} t=${x} o=${i*220}/></span>`)}</h1>
 <div class="kick a" style=${{'--d':'700ms'}}><span class="pill">${tr('hero.eyebrow')}</span><p>${tr('hero.desc')}</p></div></div>`};

const FL=['all','studio','jam','personal'];
const Work=({t,open})=>{const[l,tr]=useLang(),[f,setF]=useState('all');
 const list=D.sorted.filter(p=>inCat(p,f)),n=list.length,i=Math.min(n-1,Math.floor(t*n)),p=list[i],pal=PAL[D.sorted.indexOf(p)%PAL.length],d=L(p.shortDesc,l),no=String(i+1).padStart(2,'0');
 return h`<div><div class="lst a"><h2>${tr('work.title')}</h2>
  <div class="flt">${FL.map(x=>h`<button key=${x} class=${x===f?'on':''} onClick=${()=>setF(x)}>${tr('projects.filter.'+x)}</button>`)}</div>
  ${list.map((x,j)=>h`<button key=${x.id} class=${'row'+(j===i?' on':'')} onClick=${()=>open(x.id)}><small>${String(j+1).padStart(2,'0')}</small>${L(x.title,l)}</button>`)}</div>
 <div class="pst" key=${p.id} onClick=${()=>open(p.id)} style=${{background:pal.a}}><${Field} cols=${pal.c}/><${Thumb} p=${p}/>
  <span class="no" style=${{color:pal.f}}>${no}</span>
  <div class="tx"><span class="k">${[p.genre,yearOf(p)].filter(Boolean).join(' · ')}</span><br/><h3>${L(p.title,l)}</h3>${d?h`<br/><p>${d}</p>`:null}<br/><button class="go">${tr('work.read')}</button></div></div></div>`};

const Studio=({t})=>{const[l,tr]=useLang(),w=tr('studio.desc').trim().split(/\s+/),lit=Math.floor(clamp(t*1.4)*w.length);
 const ev=D.sorted.filter(isStudio).map(p=>[yearOf(p),L(p.title,l),tr('status.'+p.status)]).concat([['2024',tr('studio.stat.year'),tr('studio.stat.yearnum')]]);
 return h`<div><div class="big">PPCo</div><div class="in"><div class="scr">${w.map((x,i)=>h`<span key=${i} class=${(i<lit?'on ':'')+(i<3?'hl':'')}>${x} </span>`)}</div>
  <div class="pills a">${['active','unity','indie','chile','solo'].map(k=>h`<span class="pill" key=${k}>${tr('studio.pill.'+k)}</span>`)}</div>
  <a class="go a" href="https://plants-path-collective.github.io/">${tr('studio.cta')} ↗</a></div>
  <div class="tkr">${ev.map((e,i)=>h`<div key=${i} class=${'tk'+(t>.3+i*.1?' on':'')}><b>${e[0]}</b>${e[1]}<br/>${e[2]}</div>`)}</div></div>`};

const Devlog=()=>{const[l,tr]=useLang(),ps=D.posts.filter(p=>!p.lang||p.lang===l).sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,4);
 return h`<div class="in dv"><h2 class="a">${tr('nav.devlog')}</h2><div class="dvl">
  ${ps.length?ps.map((p,i)=>h`<a key=${p.slug} class="dr a" style=${{'--d':(200+i*120)+'ms'}} href=${'post.html?post='+p.slug}><small>${p.date} · ${p.type||'update'}${p.project?' · '+p.project:''}</small><b>${L(p.title,l)||p.slug}</b><span>${L(p.excerpt,l)}</span></a>`):h`<p class="a">${tr('devlog.empty')}</p>`}
  <a class="go a" href="blog.html">${tr('devlog.viewall')}</a></div></div>`};

const SK=[['Unity',1],['Unreal Engine',1],['Ren’Py',1],['C#',1],['Python',1],['Game Design'],['Level Design'],['Procedural Generation']];
const About=({t})=>{const[l,tr]=useLang(),ps=D.projects,st=[[ps.length,'hero.stat.projects'],[ps.filter(p=>p.status==='released').length,'hero.stat.released'],[ps.filter(isJam).length,'hero.stat.jams']];
 return h`<div class="abs"><div class="in"><div class="ab-l"><h2 style=${{transform:`translateX(${(.5-t)*40}px)`}}>${tr('about.s1')}<br/><em>${tr('about.s2')}</em><br/>${tr('about.s3')}</h2>
  <p class="bio a" dangerouslySetInnerHTML=${{__html:tr('about.p1')}}/><p class="bio a" dangerouslySetInnerHTML=${{__html:tr('about.p2')}}/>
  <div class="chips">${SK.map((s,i)=>h`<span key=${s[0]} class=${(t>.1+i*.05?'on ':'')+(s[1]?'h':'')} style=${{'--r':(i%3-1)*3+'deg'}}>${s[0]}</span>`)}</div></div>
  <figure class="pf a"><img src="assets/pfp.webp" alt="Marcelo Herrera Vásquez"/></figure></div>
  <div class="sts">${st.map(x=>h`<div key=${x[1]}><b>${Math.round(x[0]*clamp(t*2.2))}</b><span>${tr(x[1])}</span></div>`)}</div></div>`};

const LK=[['GitHub','https://github.com/mherreravsquez'],['itch.io','https://mherreravsquez.itch.io/'],['Twitter / X','https://twitter.com/mherreravsquez'],['LinkedIn','https://www.linkedin.com/in/mherreravsquez'],['Plants Path Collective','https://plants-path-collective.github.io/']];
const Contact=()=>{const[l,tr]=useLang(),e='m.herreravsquez@outlook.com';
 return h`<div class="ct in"><h2 class="a">${tr('contact.title').split('\n').map((x,i)=>h`<span class="blk" key=${i}>${x}</span>`)}</h2>
  <a class="mail a" style=${{'--d':'200ms'}} href=${'mailto:'+e}>${e.split('').map((c,i)=>h`<span key=${i}>${c}</span>`)}</a>
  <p class="tagline a" style=${{'--d':'300ms'}}>${tr('contact.tagline')}</p>
  <div class="lk a" style=${{'--d':'400ms'}}>${LK.map(x=>h`<a key=${x[0]} href=${x[1]} target="_blank" rel="noopener">${x[0]}</a>`)}<a href=${'assets/resume-marceloherrera-'+l+'.pdf'} target="_blank" rel="noopener">${tr('nav.cv')}</a></div></div>`};
