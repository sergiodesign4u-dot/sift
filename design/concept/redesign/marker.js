put('wall',[0,1,2,3,4].map(k=>`<li>"${mark(T[k])}"</li>`).join(''));
put('scale',T.slice(0,5).map(t=>`<li style="font-size:clamp(${Math.round(18+t.n*.75)}px,${(t.n*.105+1.3).toFixed(2)}vw,${Math.round(22+t.n*1.75)}px)">${t.t}<span>${t.n}</span></li>`).join(''));
put('doc',T.slice(0,2).map(t=>`<li><h4>${t.t}<span>${t.n}</span></h4>"${mark(t)}"</li>`).join(''));
const list=$('.list');
if(list){const wide=innerWidth>760;
 list.innerHTML=T.map((t,k)=>{const f=wide?Math.round(27+t.n*1.05):Math.round(26+t.n*.62);return `<li class="theme"><input type="checkbox" aria-label="Select theme: ${t.t}"><h2 style="font-size:${f}px"><button data-k="${k}">${t.t}${t.low?'<span class="low">low signal</span>':''}</button></h2><span class="n" style="font-size:${f}px" aria-label="${t.n} items">${t.n}</span><p class="mq">"${mark(t)}"<br><small>${t.s}, latest ${t.w}. <a href="../../theme.html"><u>Open theme</u></a></small></p></li>`}).join('');
 const open=k=>{const t=T[k];$$('.theme').forEach((r,a)=>{r.classList.toggle('is-open',a==k);$('h2 button',r).setAttribute('aria-pressed',a==k)});
  put('read',`<h2>${t.t}</h2><p class="p">${t.n} items from ${t.s}, latest ${t.w}.${t.low?' Low signal: read them all before you act on it.':''}</p><ol><li>"${mark(t)}"</li>${t.more.map(q=>`<li>"${q}"</li>`).join('')}</ol><a class="btn alt" href="../../theme.html">Open all ${t.n} items</a>`)};
 $$('.theme h2 button').forEach(b=>b.addEventListener('click',()=>innerWidth>1100?open(b.dataset.k):location.href='../../theme.html'));open(0);selection()}
