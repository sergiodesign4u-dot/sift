/* Pricing, round 2. Every price is a range times seats, from research/docs/strategy.md section 3 (hypotheses). */
const P2=[
 {n:'Free',who:'One person trying a first synthesis.',p:'$0',u:'1 seat',cta:'Start free',inc:'Includes',f:['Up to 250 feedback items per month','Theme clusters, basic synthesis','1 source'],s:1},
 {n:'Starter',who:'A PM, or a PM with two close colleagues.',p:'$30 to $40',u:'per seat / month, billed annually',cta:'Choose Starter',inc:'Everything in Free, plus',f:['Unlimited feedback volume','Full synthesis with traceability','3 sources, up to 4 seats'],s:3},
 {n:'Growth',who:'A product team that decides together.',p:'$20 to $25',u:'per seat / month, billed annually',cta:'Choose Growth',inc:'Everything in Starter, plus',f:['5 to 20 seats','Team collaboration','Roadmap sync and usage analytics'],s:20},
 {n:'Enterprise',who:'A company with its own security review.',p:'Custom',u:'more than 20 seats',cta:'Contact sales',inc:'Everything in Growth, plus',f:['Unlimited seats','SSO and audit log','Dedicated support and SLA'],s:0}];
const STEPS=[100,250,500,1000,2000,3750,5000];
$('#plans2').innerHTML=P2.map((p,k)=>`<li data-k="${k}"><span class="fit-tag">Fits your numbers</span><div class="viz" aria-hidden="true"></div><div class="top2"><h3>${p.n}</h3><p class="who">${p.who}</p><p class="price">${p.p}</p><p class="unit">${p.u}</p></div><a class="btn" href="../../auth-signup.html">${p.cta}<span class="arr" aria-hidden="true"></span></a><div class="feat"><p class="inc">${p.inc}</p><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul></div></li>`).join('');
const price={seats:5,items:3750,fit:2,on:[]};
function quote(){const i=+$('#ri').value,s=+$('#rs').value,n=STEPS[i],last=i===STEPS.length-1;
 $('#oi').textContent=n.toLocaleString('en-US')+(last?' or more':'');$('#os').textContent=s>20?'more than 20':s;
 [['#ri',i/6],['#rs',(s-1)/20]].forEach(([q,v])=>$(q).style.setProperty('--p',`calc(${v*100}% + ${(15-v*30).toFixed(1)}px)`));
 $('#rs').setAttribute('aria-valuetext',$('#os').textContent+(s===1?' person':' people'));$('#ri').setAttribute('aria-valuetext',$('#oi').textContent+' items');
 const k=s>20?3:s>3?2:s>1||n>250?1:0,$$$=(a,b,c)=>`$${a*c} to $${b*c} a&nbsp;month`;
 $("#fn").innerHTML=['$0',$$$(30,40,s),$$$(20,25,Math.max(5,s)),'Let us talk'][k];
 $('#fw').textContent=['Free covers one person and up to 250 items a month.',`Starter, ${s} ${s>1?'seats':'seat'}, billed annually. ${n>250?'Feedback volume is unlimited.':'Free is for one person, so a second seat needs Starter.'}`,s===4?'Growth starts at 5 seats, so this is the price for 5. Billed annually.':`Growth, ${s} seats, billed annually. Feedback volume is unlimited.`,'Above 20 seats the price is set per company.'][k];
 $$('#plans2>li').forEach((l,j)=>{l.classList.toggle('is-fit',j===k);$('.btn',l).classList.toggle('alt',j!==k)});
 Object.assign(price,{seats:s,items:n,fit:k});price.on.forEach(f=>f(price))}
$$('.dial input').forEach(e=>e.addEventListener('input',quote));
