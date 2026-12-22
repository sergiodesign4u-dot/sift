/* Three ways to show the same four plans. Facts: research/docs/strategy.md section 3 (hypotheses). */
const PL=[
 {n:'Free',who:'One person trying a first synthesis',p:'$0',u:'1 seat',cta:'Start free',inc:'Includes',f:['Up to 250 feedback items a month','Theme names and item counts','1 source'],lim:['250','1','1'],th:1,chips:['250 items a month','1 source','1 seat']},
 {n:'Starter',who:'A PM, or a PM with two close colleagues',p:'$30 to $40',u:'per seat a month, billed annually',cta:'Choose Starter',inc:'Everything in Free, plus',f:['Unlimited feedback','Every quote behind a theme','3 sources','Briefs you can share by link'],lim:['Unlimited','3+','1 to 3'],th:3,chips:['Unlimited feedback','3 sources','1 to 3 seats']},
 {n:'Growth',who:'A product team that decides together',p:'$20 to $25',u:'per seat a month, billed annually',cta:'Choose Growth',inc:'Everything in Starter, plus',f:['Team collaboration','Roadmap sync','Usage analytics'],lim:['Unlimited','3+','5 to 20'],th:20,chips:['Unlimited feedback','Team collaboration','Roadmap sync','5 to 20 seats']},
 {n:'Enterprise',who:'A company with its own security review',p:'Custom',u:'more than 20 seats',cta:'Contact sales',inc:'Everything in Growth, plus',f:['SSO and audit log','Dedicated support and SLA','Unlimited seats'],lim:['Unlimited','3+','Unlimited'],th:44,chips:['Unlimited seats','SSO and audit log','Dedicated support and SLA']}];
const HAS=[['Theme names and item counts',0],['Every quote behind a theme',1],['Briefs you can share by link',1],['Team collaboration',2],['Roadmap sync',2],['SSO and audit log',3]];
const go=(p,c='')=>`<a class="btn ${c}" href="../../auth-signup.html">${p.cta}</a>`,ul=a=>`<ul class="tk">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
/* A: the bundle runs through all four columns; each plan adds its seats to the threads that came before */
const W0=340,H0=170,yy=(j,n)=>H0/2+(j-(n-1)/2)*Math.min(9,104/n);let r=5;const rnd=()=>(r=r*16807%2147483647)/2147483647;
const weft=k=>{const n=PL[k].th,b=k?PL[k-1].th:0;return `<svg viewBox="0 0 ${W0} ${H0}" preserveAspectRatio="none" aria-hidden="true">${Array.from({length:n},(_,j)=>{const y=yy(j,n),x=k?rnd()*90-20:-10;return `<path vector-effect="non-scaling-stroke" class="th" stroke="${K(j%5)}" d="${j<b?`M0 ${yy(j,b)}C130 ${yy(j,b)} 170 ${y} ${W0} ${y}`:k?`M${x} ${j%2?H0+8:-8}C${x+90} ${j%2?H0:0} ${150} ${y} ${W0} ${y}`:`M0 ${y}H${W0}`}"/>`}).join('')}</svg>`};
$('[data-plans=a]').innerHTML=PL.map((p,k)=>`<li class="pl"><span class="tab"></span><div class="art">${weft(k)}</div><h3>${p.n}</h3><p class="who">${p.who}</p><p class="price">${p.p}</p><p class="unit">${p.u}</p>${go(p)}<p class="inc">${p.inc}</p>${ul(p.f)}</li>`).join('');
/* B */
const knot=k=>`<svg class="knot" width="46" height="30" viewBox="0 0 46 30" aria-hidden="true">${Array.from({length:[1,3,6,10][k]},(_,j,n=[1,3,6,10][k])=>{const y=15+(j-(n-1)/2)*2.7;return `<path class="th" style="stroke-width:2" stroke="${K(j%5)}" d="M1 ${15+(j-(n-1)/2)*.9}C18 ${15+(j-(n-1)/2)*.9} 22 ${y} 45 ${y}"/>`}).join('')}</svg>`;
if($('[data-plans=b]'))$('[data-plans=b]').innerHTML=PL.map((p,k)=>`<li class="pl"><div class="hd">${knot(k)}<h3>${p.n}</h3><span class="tab"></span></div><p class="who">${p.who}</p>${`<ul class="chips">${p.chips.map(x=>`<li>${x}</li>`).join('')}</ul>`}<div class="pr"><p class="price">${p.p}</p><p class="unit">${p.u}</p><p class="tot"></p></div>${go(p)}</li>`).join('');
/* C */
const col=(p,k)=>`<li class="pl"><h3>${p.n}</h3><p class="who">${p.who}</p><p class="price">${p.p}</p><p class="unit">${p.u}</p>${go(p,k===2?'':'alt')}<dl>${['Items a month','Sources','Seats'].map((l,i)=>`<div><dt>${l}</dt><dd>${p.lim[i]}</dd></div>`).join('')}</dl><ul class="has">${HAS.map(([t,m])=>`<li class="${k>=m?'y':'no'}">${t}<span class="sr">${k>=m?', included':', not included'}</span></li>`).join('')}</ul></li>`;
if($('[data-plans=c0]')){$('[data-plans=c0]').innerHTML=PL.slice(0,2).map((p,k)=>col(p,k)).join('');$('[data-plans=c1]').innerHTML=PL.slice(2).map((p,k)=>col(p,k+2)).join('')}
/* one state for the page, so A and B always agree */
const ST=[100,250,500,1000,2000,3750,5000],st={i:5,s:5};
const money=(k,s)=>k===1?`$${30*s} to $${40*s}`:k===2?`$${20*Math.max(5,s)} to $${25*Math.max(5,s)}`:'';
const show=()=>{const {i,s}=st,n=ST[i],k=s>20?3:s>3?2:s>1||n>250?1:0,ppl=s>20?'more than 20':s;
 $$('[data-i]').forEach(e=>{e.value=i;e.style.setProperty('--p',`calc(${i/6*100}% + ${(15-i/6*30).toFixed(1)}px)`);e.setAttribute('aria-valuetext',n.toLocaleString('en-US')+' items')});
 $$('[data-s]').forEach(e=>{e.value=s;const v=(s-1)/20;e.style.setProperty('--p',`calc(${v*100}% + ${(15-v*30).toFixed(1)}px)`);e.setAttribute('aria-valuetext',ppl+(s===1?' person':' people'))});
 $$('[data-oi]').forEach(e=>e.textContent=n.toLocaleString('en-US')+(i===6?' or more':''));$$('[data-os]').forEach(e=>e.textContent=ppl);
 const tag=s===1?'Fits one person':`Fits ${ppl} people`;
 ['a','b'].forEach(v=>$$(`[data-plans=${v}]>li`).forEach((l,j)=>{l.classList.toggle('is-fit',j===k);$('.btn',l).classList.toggle('alt',j!==k);$('.tab',l).textContent=j===k?tag:''}));
 $$('[data-plans=b]>li').forEach((l,j)=>{const ok=j===1?s<=3:j===2&&s>3&&s<=20;$('.tot',l).textContent=ok?`${money(j,s)} a month for ${s===4?'5 seats, the smallest Growth team':s+(s>1?' seats':' seat')}`:''});
 $('[data-total]').innerHTML=k===3?'Let us talk':k?money(k,s)+' a&nbsp;month':'$0';
 $('[data-why]').textContent=k===3?'Above 20 seats the price is set per company.':k===2?(s===4?'Growth starts at 5 seats, so this is the price for 5. Billed annually.':`Growth, ${s} seats, billed annually.`):k?`Starter, ${s} ${s>1?'seats':'seat'}, billed annually.`:'Free covers one person and up to 250 items a month.';
 $('[data-go]').textContent=PL[k].cta};
$$('[data-i],[data-s]').forEach(e=>e.addEventListener('input',()=>{st[e.matches('[data-i]')?'i':'s']=+e.value;show()}));show();
