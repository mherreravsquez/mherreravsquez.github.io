/* ui.js — shared React helpers: hooks, soft mouse-reactive Field, starburst, letter reveal, Chile map */
const {useState,useEffect,useRef}=React,h=htm.bind(React.createElement),clamp=v=>Math.max(0,Math.min(1,v)),lerp=(a,b,t)=>a+(b-a)*t;
const cs=getComputedStyle(document.documentElement),C=Object.fromEntries(['bl','ink','pa','or'].map(k=>[k,cs.getPropertyValue('--'+k).trim()]));
const useLang=()=>{const[l,setL]=useState(I18n.lang);useEffect(()=>{const f=e=>setL(e.detail.lang);document.addEventListener('langchange',f);return()=>document.removeEventListener('langchange',f)},[]);return[l,I18n.t]};
const Thumb=({p,cls='shot'})=>{const b=`assets/projects/${p.id}`;
 if(p.hasVideoThumb)return h`<video class=${cls} src=${b+'/cover.mp4'} autoPlay muted loop playsInline/>`;
 if(!p.thumbnail||p.thumbClass)return null;
 return h`<img class=${cls} src=${b+'/'+p.thumbnail} alt="" onError=${e=>{e.target.style.display='none'}}/>`};
const Letters=({t,o=0})=>t.split('').map((c,i)=>h`<span class="ch" style=${{transitionDelay:(o+i*45)+'ms'}}>${c}</span>`);
const Star=({n=14,c})=>{let p=[];for(let i=0;i<n*2;i++){const a=Math.PI*i/n,r=i%2?34:50;p.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}return h`<svg viewBox="0 0 100 100" style=${{width:'100%',display:'block'}}><polygon points=${p.join(' ')} fill=${c}/></svg>`};
const Field=({cols,op=[.9,.8,.7]})=>{const r=useRef();
 useEffect(()=>{const el=r.current,bs=[...el.children],pos=bs.map(()=>[.5,.5]);let tx=.5,ty=.5,id;
  const mv=e=>{const b=el.getBoundingClientRect();tx=clamp((e.clientX-b.left)/b.width);ty=clamp((e.clientY-b.top)/b.height)};addEventListener('pointermove',mv);
  const f=now=>{const t=now/1000,w=el.clientWidth,hh=el.clientHeight;bs.forEach((n,i)=>{const k=[.9,.55,.25][i],lag=[.07,.04,.02][i],ix=.5+Math.sin(t*.35+i*2.1)*.28,iy=.5+Math.cos(t*.3+i*1.7)*.28,s=n.offsetWidth;pos[i][0]+=(lerp(ix,tx,k)-pos[i][0])*lag;pos[i][1]+=(lerp(iy,ty,k)-pos[i][1])*lag;n.style.transform=`translate(${pos[i][0]*w-s/2}px,${pos[i][1]*hh-s/2}px)`});id=requestAnimationFrame(f)};
  id=requestAnimationFrame(f);return()=>{cancelAnimationFrame(id);removeEventListener('pointermove',mv)}},[]);
 return h`<div class="fld" ref=${r}>${cols.map((c,i)=>h`<i style=${{background:c,opacity:op[i]}}/>`)}</div>`};
const CL=[-70.3,-18.5,-70.2,-20.2,-70.4,-23.6,-70.6,-26.3,-71,-28,-71.3,-30,-71.5,-32,-71.6,-33.2,-72,-35,-72.6,-36.5,-73.2,-37.5,-73.5,-39.5,-73.7,-41,-74.2,-42.5,-74.6,-44.5,-75.3,-46.5,-75.4,-49,-75.2,-51,-74.5,-52.8,-73,-53.8,-71,-54.1,-69,-55,-67.3,-55.9,-66.9,-55.2,-68.6,-54.9,-68.4,-52.5,-70,-52.1,-71.9,-50.8,-72.9,-49.5,-73,-47.2,-72,-45.6,-71.7,-43.5,-71.7,-41.2,-70.9,-39.5,-70.5,-38,-70.4,-36,-70.1,-33.7,-70,-31.5,-69.8,-29.5,-68.6,-27.2,-68.3,-25.3,-68.2,-23.5,-67.2,-22.9,-67.9,-21.8,-68.6,-20.5,-68.7,-19,-69.5,-17.6];
const ChileMap=()=>{const X=lo=>+((lo+76.5)*8.2).toFixed(1),Y=la=>+((-la-17)*10).toFixed(1);let d='';for(let i=0;i<CL.length;i+=2)d+=(i?'L':'M')+X(CL[i])+' '+Y(CL[i+1]);d+='Z';const px=X(-70.65),py=Y(-33.45);
 return h`<div class="map a" style=${{'--d':'300ms'}}><svg viewBox="-8 -14 104 424"><g class="grat">${[-20,-30,-40,-50].map(l=>h`<g key=${l}><line x1="-8" x2="96" y1=${Y(l)} y2=${Y(l)}/><text x="-7" y=${Y(l)-1.5}>${-l}°S</text></g>`)}</g><path class="mp" d=${d} pathLength="1"/><line class="cross" x1=${px} x2=${px} y1="-14" y2="410"/><circle class="ring" cx=${px} cy=${py} r="3"/><circle cx=${px} cy=${py} r="2.6" fill="var(--or)"/><text class="lab" x=${px-6} y=${py-1} text-anchor="end">SANTIAGO</text><text class="lab s" x=${px-6} y=${py+6} text-anchor="end">33.45°S 70.65°W</text></svg></div>`};
