const C={i:'#2B3FE6',c:'#FF6A2B',d:'#B9C1D0'};
const seed=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const grain=(x,y,r,k,low)=>low?`<circle cx="${x}" cy="${y}" r="${r-1.2}" fill="none" stroke="${C[k]}" stroke-width="2.2"/>`:`<circle cx="${x}" cy="${y}" r="${r}" fill="${C[k]}"/>`;
const kinds=t=>[...Array(t.i).fill('i'),...Array(t.c).fill('c')];
const logo=`<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><g fill="${C.i}"><circle cx="5" cy="21" r="4"/><circle cx="13" cy="21" r="4"/><circle cx="21" cy="21" r="4"/><circle cx="9" cy="12.5" r="4"/><circle cx="17" cy="12.5" r="4"/></g><circle cx="13" cy="4" r="4" fill="${C.c}"/></svg>`;
$$('.logo').forEach(l=>l.insertAdjacentHTML('afterbegin',logo));
/* n grains in a block, filled by columns: one grain is one feedback item */
function pack(t,rows,p){const k=kinds(t),cols=Math.ceil(t.n/rows),r=p*.42;return `<svg role="img" aria-label="${t.n} feedback items" width="${cols*p}" height="${Math.min(rows,t.n)*p}" viewBox="0 0 ${cols*p} ${Math.min(rows,t.n)*p}">${k.map((c,j)=>grain((Math.floor(j/rows)+.5)*p,(j%rows+.5)*p,r,c,t.low)).join('')}</svg>`}
const hero=$('.hero');
if(hero){
 window.line=0;const cv=$('canvas',hero),x=cv.getContext('2d'),lab=$('.labels');let G=[],loose=[],W,H;
 function lay(){W=hero.clientWidth;H=hero.clientHeight;const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
  const ph=W<760,L=ph?T.slice(0,3):T,pad=Math.max(16,Math.min(56,W*.04),(W-1320)/2+56),slot=(W-pad*2)/L.length,cols=ph?5:7,p=Math.min(ph?17:24,(slot-14)/cols),r=p*.44,base=H-92,R=seed(7);
  line=base-(ph?9:6)*p-26;G=[];loose=[];lab.innerHTML='';
  const hb=hero.getBoundingClientRect(),keep=$$('h1,.lead,.cta a,.bar a',hero).flatMap(e=>{const g=document.createRange();g.selectNodeContents(e);return [...(e.matches('a')?[e.getBoundingClientRect()]:g.getClientRects())]}).map(q=>[q.left-hb.left-16,q.top-hb.top-14,q.right-hb.left+16,q.bottom-hb.top+14]);const free=(a,b)=>!keep.some(k=>a>k[0]&&a<k[2]&&b>k[1]&&b<k[3]);
  L.forEach((t,a)=>{const x0=pad+a*slot;kinds(t).forEach((k,j)=>G.push({x:x0+(j%cols+.5)*p,y:base-(Math.floor(j/cols)+.5)*p,k,r,low:t.low,sx:x0+R()*slot,sy:line-20-R()*(ph?60:180),t:R()*900+a*160}));lab.insertAdjacentHTML('beforeend',`<div style="left:${x0}px;--lw:${slot-14}px">${t.t}<b>${t.n} items${t.low?', low signal':''}</b></div>`)});
  const from=ph?0:W*.58,N=ph?60:300;for(let j=0;j<N;j++){const u=R(),yy=ph?line-8-R()*54:30+Math.pow(u,.7)*(line-60);const xx=from+R()*(W-from);if(!free(xx,yy))continue;loose.push({x:xx,y:yy,r:r*(.55+R()*.45),k:R()<.12?'i':R()<.12?'c':'d',a:R()*6.3})}}
 const dot=(a,b,r,k,low)=>{x.beginPath();if(low){x.arc(a,b,r-1.2,0,7);x.lineWidth=2.4;x.strokeStyle=C[k];x.stroke()}else{x.arc(a,b,r,0,7);x.fillStyle=C[k];x.fill()}};
 function draw(ms){x.clearRect(0,0,W,H);loose.forEach(g=>dot(g.x+Math.sin(ms/2600+g.a)*4,g.y+Math.cos(ms/3100+g.a)*4,g.r,g.k));
  x.fillStyle='#12151E';for(let a=0;a<W;a+=34)x.fillRect(a,line,20,3);
  G.forEach(g=>{const u=Math.max(0,Math.min(1,(ms-g.t)/900)),e=1-Math.pow(1-u,4);dot(g.sx+(g.x-g.sx)*e,g.sy+(g.y-g.sy)*e,g.r,g.k,g.low)})}
 lay();document.fonts.ready.then(lay);let st=0,on=true;const loop=ms=>{st=st||ms;draw(ms-st);if(on)requestAnimationFrame(loop)};
 if(calm)draw(9e3);else{requestAnimationFrame(loop);new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(loop)}on=v}).observe(hero)}
 addEventListener('resize',()=>{lay();if(calm)draw(9e3)});
 const R=seed(11),rnd=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
 put('p1',rnd(46,()=>grain(R()*380+10,R()*170+10,8,R()<.5?'i':R()<.6?'c':'d')));
 put('p2',rnd(28,j=>`<circle cx="${(j%7)*30+110}" cy="${Math.floor(j/7)*30+50}" r="11" fill="none" stroke="#B9C1D0" stroke-width="2"/>`));
 put('p3',rnd(40,j=>`<circle cx="${(j%10)*36+38}" cy="${Math.floor(j/10)*36+42}" r="12" fill="#2B3FE6" opacity="${(1-(j%10)*.095).toFixed(2)}"/>`));
 put('h1',rnd(60,j=>grain(j<30?R()*130+12:R()*130+258,R()*190+12,9,j<30?'i':'c'))+'<path d="M200 0v214" stroke="#12151E" stroke-width="3" stroke-dasharray="14 10"/>');
 put('h2',T.slice(0,4).map((t,a)=>kinds(t).map((k,j)=>grain(a*150+(j%6+.5)*20,204-(Math.floor(j/6)+.5)*20,8.6,k)).join('')).join(''));
 put('doc',T.slice(0,3).map(t=>`<li>${t.t}<span>${t.n}</span>${pack(t,2,14)}</li>`).join(''));
 /* the word, printed in grains */
 const w=$('#word'),wx=w.getContext('2d');const word=()=>{const A=w.clientWidth,B=w.clientHeight,d=Math.min(devicePixelRatio||1,2);w.width=A*d;w.height=B*d;const o=new OffscreenCanvas(A,B),q=o.getContext('2d');q.font=`800 ${B*1.12}px "Schibsted Grotesk"`;q.letterSpacing=(-B*.03)+'px';const m=q.measureText('Sift').width;const pad=Math.max(16,Math.min(56,A*.04),(A-1320)/2+56);q.fillText('Sift',pad-6,B*.9);const im=q.getImageData(0,0,A,B).data,p=B/27;wx.setTransform(d,0,0,d,0,0);const Q=seed(5);for(let b=p/2;b<B;b+=p)for(let a=p/2;a<A;a+=p){const hit=im[(Math.floor(b)*A+Math.floor(a))*4+3]>120;const far=a>pad+m;if(hit||(far&&Q()<.05+.1*b/B)||(!hit&&Q()<.012)){wx.beginPath();wx.arc(a,b,p*.42,0,7);wx.fillStyle=hit?(Q()<.16?C.c:C.i):C.d;wx.fill()}}};
 document.fonts.load('800 100px "Schibsted Grotesk"').then(word);addEventListener('resize',word);
}
const list=$('.list');
if(list){const size=n=>n>=40?33:n>=25?28:n>=15?24.5:n>=10?22:19;
 list.innerHTML=T.map((t,k)=>`<li class="theme"><input type="checkbox" aria-label="Select theme: ${t.t}"><div class="g">${pack(t,3,19)}</div><div class="b"><h2 style="font-size:${size(t.n)}px"><a href="../../theme.html">${t.t}</a>${t.low?'<span class="low">low signal</span>':''}</h2><p class="q">"${t.q}"</p><p class="p"><span class="count">${t.n} items, </span>${t.s}, latest ${t.w}</p></div><p class="n" style="font-size:${size(t.n)*1.25}px">${t.n}<small>items</small></p><a class="go" href="../../theme.html" aria-label="Open theme: ${t.t}"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 3l6 6-6 6"/></svg></a></li>`).join('');selection()}
