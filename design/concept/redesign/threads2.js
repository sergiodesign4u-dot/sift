/* the theme: light by default, aubergine as dark (owner, 2026-12-22). Kept in the address, so pages and the embedded product agree */
const GR=[['light','#F3F1F7','Light'],['aubergine','#24101E','Dark']];
let gd=GR.some(g=>g[0]===Q.get('ground'))?Q.get('ground'):'light';const root=document.documentElement;
const pf=$('.pf i');if(pf)pf.insertAdjacentHTML('beforebegin',`<span class="grounds" role="group" aria-label="Theme">${GR.map(([g,c,l])=>`<button data-g="${g}" style="--k:${c}">${l}</button>`).join('')}</span>`);
const ground=(g,push)=>{gd=g;root.dataset.ground=g;$$('.grounds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));$$('a[href*="threads2-"],a[href^="pricing-options"]').forEach(a=>a.setAttribute('href',a.getAttribute('href').replace(/(\.html)(\?[^#]*)?/,'$1?ground='+g)));const f=$('.frame iframe');if(f){try{f.contentWindow.postMessage({ground:g},'*')}catch(e){}}if(push)try{history.replaceState(null,'','?ground='+g+location.hash)}catch(e){}};
$$('.grounds button').forEach(b=>b.onclick=()=>ground(b.dataset.g,1));addEventListener('message',e=>{if(e.data&&GR.some(g=>g[0]===e.data.ground))ground(e.data.ground)});
const fr=$('.frame iframe');if(fr)fr.src='threads2-synthesis.html?embed&ground='+gd;ground(gd);
if($('#plans2')){const fl=$('.flow'),sv=$('svg',fl);
 const run=p=>{const b=fl.getBoundingClientRect();if(!b.width||innerWidth<=1000)return;const c=$$('#plans2>li')[p.fit].getBoundingClientRect(),n=Math.min(21,p.seats),x0=b.width*.27,x1=c.left-b.left+c.width/2,s=5,h=b.height;
  sv.innerHTML=Array.from({length:n},(_,j)=>{const a=x0+(j-(n-1)/2)*s*2.4,z=x1+(j-(n-1)/2)*s;return `<path class="th" style="stroke-width:3" stroke="${K(j%5)}" d="M${a} 0C${a} ${h*.62} ${z} ${h*.38} ${z} ${h}"/>`}).join('')};
 price.on.push(run);quote();document.fonts.ready.then(()=>run(price));addEventListener('resize',()=>run(price))}
const L2=$('.list2');
if(L2){L2.innerHTML=T.map((t,k)=>`<li class="theme" style="--c:${K(k)};--n:var(--n${k});min-height:${Math.max(84,t.n*2.1+18)}px"><svg class="strand" aria-hidden="true">${Array.from({length:t.n},(_,j)=>`<path class="th ${t.low?'lo':''}" stroke="${K(k)}" d="M${(j+.5)*1.32} 0V900" style="stroke-width:1"/>`).join('')}</svg><input type="checkbox" aria-label="Select theme: ${t.t}" ${k===0?'checked':''}><div><h2><button aria-expanded="false" aria-controls="ev${k}">${t.t}<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 7l6 6 6-6"/></svg></button>${t.low?'<span class="low">low signal</span>':''}</h2><p class="q">"${t.q}"</p><p class="p">${t.s}, latest ${t.w}</p></div><span class="n" role="img" aria-label="${t.n} items">${t.n}</span><div class="ev" id="ev${k}" hidden><ul>${EV[k].map(([q,s,w])=>`<li>"${q}"<small>${SRC[s]}${w?', '+w:''}</small></li>`).join('')}</ul><a href="${k?`../../theme${k===4?'-low-signal':''}`:'threads2-theme'}.html">Open all ${t.n} items</a></div></li>`).join('');
 $('#tl').outerHTML='<div class="page"><ol id="tl"></ol></div>';
 const map=$('.map'),sv=$('.map>svg'),tray=$('.tray'),rows=$$('.theme',L2);
 const draw=first=>{const on=rows.map(r=>$('input',r).checked),sel=T.filter((t,k)=>on[k]),pick=sel.reduce((a,t)=>a+t.n,0);
  put('tl',T.map((t,k)=>on[k]?`<li style="--c:${K(k)};--v:${t.n/42*100}">${t.t}<span>${t.n}</span><i></i></li>`:'').join('')+(sel.length>1?`<li class="sum" style="display:flex"><span>Items behind it</span><span>${pick}</span></li>`:''));$('.page').hidden=!pick;$('.hint').hidden=!!pick;
  if(innerWidth<=1000)return;
  const b=map.getBoundingClientRect(),S=$$('.src li').map(e=>e.getBoundingClientRect()),R=rows.map(e=>e.getBoundingClientRect()),tr=tray.getBoundingClientRect(),g=2.05;let o='';const si=[S[0].top-b.top+S[0].height/2-78*g/2,S[1].top-b.top+S[1].height/2-35*g/2],x0=S[0].left-b.left+Math.min(100,S[0].width);
  const st=Math.min(1.6,(tr.height-60)/Math.max(1,pick));let ty=tr.top-b.top+(tr.height-pick*st)/2;
  T.forEach((t,k)=>{const r=R[k],mid=r.top-b.top+Math.min(r.height,Math.max(84,t.n*2.1+18)+20)/2;let y=mid-t.n*g/2;['i','c'].forEach((s,q)=>{for(let j=0;j<t[s];j++){o+=`<path data-k="${k}" class="th ${t.low?'lo':first?'d':''}" ${first&&!t.low?'pathLength="1"':''} stroke="${K(k)}" d="${curve(x0,si[q],r.left-b.left,y)}"/>`;si[q]+=g;y+=g}});
   if(on[k]){y=mid-t.n*.8;for(let j=0;j<t.n;j++){o+=`<path data-k="${k}" class="th ${t.low?'lo':''}" stroke="${K(k)}" d="${curve(r.right-b.left,y,tr.left-b.left,ty)}"/>`;y+=1.6;ty+=st}}});sv.innerHTML=o};
 selection();let tick=0;const go=()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;draw()})};document.fonts.ready.then(()=>draw(!calm));
 rows.forEach((r,k)=>{$('input',r).addEventListener('change',go);const bt=$('h2 button',r);bt.onclick=()=>{const e=$('.ev',r);e.hidden=!e.hidden;bt.setAttribute('aria-expanded',!e.hidden);go()};
  r.onmouseenter=()=>{map.classList.add('is-hover');$$('path',sv).forEach(p=>p.classList.toggle('me',p.dataset.k==k))};r.onmouseleave=()=>map.classList.remove('is-hover')});
 addEventListener('resize',go);addEventListener('scroll',go,{passive:true})}
