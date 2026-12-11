/* modal.js — project case study (opens from the Work scene; deep link: index.html#project=<id>). Content comes from data/projects.json. */
function Modal({id,close,go}){const[l,tr]=useLang(),i=D.sorted.findIndex(x=>x.id===id),p=D.sorted[i];
 if(!p)return null;
 const pal=PAL[i%PAL.length],b=`assets/projects/${p.id}`,d=L(p.shortDesc,l),body=L(p.fullDesc,l),
  shots=(p.screenshots||[]).map(s=>typeof s==='string'?`${b}/gallery/${s}`:s.url),
  rel=D.posts.filter(x=>x.project===p.id&&(!x.lang||x.lang===l)),
  meta=[['proj.meta.release',fmtDate(p,l)],['proj.meta.status',tr('status.'+p.status)],['proj.meta.engine',p.engine],['proj.meta.genre',p.genre]].filter(m=>m[1]),
  step=n=>go(D.sorted[(i+n+D.sorted.length)%D.sorted.length].id);
 return h`<div class="mdl"><div class="mbar"><button onClick=${close}>← ${tr('modal.close')}</button><span>${L(p.title,l)}</span><div><button onClick=${()=>step(-1)}>${tr('modal.prev')}</button><button onClick=${()=>step(1)}>${tr('modal.next')}</button></div></div>
 <header class="mh" style=${{background:pal.a,color:pal.f}}><${Thumb} p=${p} cls="mth"/><${Field} cols=${pal.c}/><div class="mhi"><span class="k">${[p.genre,yearOf(p)].filter(Boolean).join(' · ')}</span><h2>${L(p.title,l)}</h2>${d?h`<p>${d}</p>`:null}</div></header>
 <dl class="meta">${meta.map(m=>h`<div key=${m[0]}><dt>${tr(m[0])}</dt><dd>${m[1]}</dd></div>`)}</dl>
 <article class="rd">${p.tags&&p.tags.length?h`<div class="tags">${p.tags.map(x=>h`<span class="ptag" key=${x}>${x}</span>`)}</div>`:null}
  ${body?h`<div class="md" dangerouslySetInnerHTML=${{__html:window.marked?marked.parse(body):body}}/>`:null}
  ${shots.length?h`<h3>${tr('proj.screenshots')}</h3><div class="gal">${shots.map(s=>h`<a key=${s} href=${s} target="_blank" rel="noopener"><img src=${s} loading="lazy" alt=""/></a>`)}</div>`:null}
  ${(p.videos||[]).length?h`<h3>${tr('proj.videos')}</h3><div class="vid">${p.videos.map(v=>h`<video key=${v} controls src=${`${b}/videos/${v}`} onError=${e=>{if(!e.target.dataset.f){e.target.dataset.f=1;e.target.src=`${b}/${v}`}}}/>`)}</div>`:null}
  ${(p.links||[]).length?h`<h3>${tr('proj.links')}</h3><div class="rl">${p.links.map(x=>h`<a class="go" key=${x.url} href=${x.url} target="_blank" rel="noopener">${x.label} ↗</a>`)}</div>`:null}
  ${rel.length?h`<h3>${tr('proj.devlogs')}</h3>${rel.map(x=>h`<a class="dr" key=${x.slug} href=${'post.html?post='+x.slug}><small>${x.date} · ${x.type||'update'}</small><b>${L(x.title,l)||x.slug}</b><span>${L(x.excerpt,l)}</span></a>`)}`:null}
 </article></div>`}
