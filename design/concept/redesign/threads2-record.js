/* 4.0: a claim is tied to the quote it cites. 6.4: every theme runs down the page as its own bundle. */
const P=(d,c,w=1.5,x='')=>`<path class="th" ${x} style="stroke-width:${w}" stroke="${c}" d="${d}"/>`,F=n=>n.toFixed(1);
const inf=$('.inflow');
if(inf){const sv=$('svg',inf),work=$('.work'),ln=$('.links'),cl=$$('.claims li');
 const top=()=>{const W=inf.clientWidth,H=inf.clientHeight,g=Math.min(2.7,H/84),x0=$('.a',inf).offsetWidth+14,x1=$('.z',inf).offsetLeft-16;let o='',j=0;[[30,.34],[12,.84]].forEach(([n,y])=>{for(let i=0;i<n;i++,j++)o+=P(curve(x0,H*y+(i-(n-1)/2)*g,x1,H/2+(j-20.5)*g),K(0),1.7)});sv.innerHTML=o};
 const tie=()=>{if(innerWidth<=1000)return;const b=work.getBoundingClientRect(),used={};let o='';cl.forEach((c,k)=>{const n=+c.dataset.n,q=document.getElementById(c.dataset.to),r=c.getBoundingClientRect();if(!q.offsetHeight)return;const e=q.firstElementChild.getBoundingClientRect(),off=used[c.dataset.to]||0,g=2.6;used[c.dataset.to]=off+n+3;
   const all=cl.filter(x=>x.dataset.to===c.dataset.to).reduce((a,x)=>a+ +x.dataset.n+3,-3);
   for(let i=0;i<n;i++)o+=P(curve(r.right-b.left,r.top-b.top+r.height/2+(i-(n-1)/2)*g,e.left-b.left,e.top-b.top+e.height/2+(off+i-(all-1)/2)*g),K(0),1.7,`data-k="${k}"`)});ln.innerHTML=o};
 cl.forEach((c,k)=>{c.style.setProperty('--s',c.dataset.n*2.5+'px');const q=document.getElementById(c.dataset.to),on=v=>{ln.classList.toggle('on',v);$$('path',ln).forEach(p=>p.classList.toggle('me',p.dataset.k==k));q.classList.toggle('me',v);c.classList.toggle('me',v)};c.onmouseenter=()=>on(true);c.onmouseleave=()=>on(false);c.addEventListener('focusin',()=>on(true));c.addEventListener('focusout',()=>on(false));
  $('a',c).addEventListener('click',()=>{const f=$('[data-f=all]');if(!q.offsetHeight)f.click()})});
 $$('[data-f]').forEach(f=>f.onclick=()=>{$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===f));$$('[data-g]').forEach(g=>g.hidden=f.dataset.f!=='all'&&g.dataset.g!==f.dataset.f);tie()});
 let t=0;const go=()=>{if(!t)t=requestAnimationFrame(()=>{t=0;tie()})};document.fonts.ready.then(()=>{top();tie()});addEventListener('scroll',go,{passive:true});addEventListener('resize',()=>{top();go()})}
const sp=$('.spine');
if(sp){const pa=$('.paper'),draw=()=>{const b=pa.getBoundingClientRect(),S=$$('.pt'),N=S.map(s=>+s.dataset.n),G=parseFloat(getComputedStyle(pa).getPropertyValue('--g')),gap=G*.045,g=(G-gap*2)/90;let right=G+(innerWidth>600?24:6),o='';
  S.forEach((s,k)=>{const r=s.getBoundingClientRect(),n=N[k],xe=r.left-b.left,ye=r.top-b.top+Math.min(110,r.height/2);for(let i=0;i<n;i++){const x=right-i*g,y=ye+(i-(n-1)/2)*g*(innerWidth>600?1:1.4),R=Math.min(120,G)+i*g;o+=P(`M${F(x)} 0V${F(y-R)}C${F(x)} ${F(y-R*.4)} ${F(x+(xe-x)*.4)} ${F(y)} ${F(xe)} ${F(y)}`,K(k),Math.max(.45,g*.72))}right-=n*g+gap});sp.innerHTML=o};
 document.fonts.ready.then(draw);addEventListener('resize',draw)}
