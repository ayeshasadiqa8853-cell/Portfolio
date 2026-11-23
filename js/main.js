// EmailJS config: fill these in (see README). Left empty, the form reports "not configured" instead of faking success.
const EMAILJS={publicKey:'',serviceId:'',templateId:''};
const $=(s,r=document)=>r.querySelector(s);
$('#yr').textContent=new Date().getFullYear();
const SK=[['Frontend',[['fa-brands fa-html5','HTML5'],['fa-brands fa-css3-alt','CSS3'],['fa-brands fa-js','JavaScript','Developing'],['fa-brands fa-bootstrap','Bootstrap','Beginner'],['fa-solid fa-mobile-screen','Responsive Design']]],
['Programming',[['fa-brands fa-python','Python'],['fa-solid fa-cubes','Object-Oriented Programming'],['fa-solid fa-puzzle-piece','Problem Solving']]],
['Libraries',[['fa-solid fa-table-cells','NumPy','Beginner'],['fa-solid fa-table','Pandas','Developing']]],
['Tools and Interests',[['fa-brands fa-git-alt','Git'],['fa-brands fa-github','GitHub'],['fa-solid fa-code','VS Code'],['fa-solid fa-brain','Artificial Intelligence','Learning'],['fa-solid fa-microchip','Machine Learning','Learning']]]];
$('#skillGrid').innerHTML=SK.map(([c,l])=>`<div class="cat"><h3>${c}</h3>${l.map(([i,n,lv])=>`<div class="tile"><i class="${i}"></i>${n}${lv?`<small>${lv}</small>`:''}</div>`).join('')}</div>`).join('');
$('#projGrid').innerHTML=PROJECTS.map((p,i)=>`<button class="pc ${p.size||''}" data-i="${i}" aria-haspopup="dialog"><div class="pv"><i class="fa-solid ${p.ic}"></i></div><div class="pb"><span class="badge ${p.real?'':'c'}">${p.real?'Academic project':'Concept, not built yet'}</span><h3>${p.t}</h3><p>${p.d}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><span class="vd">View details</span></div></button>`).join('');
const M=$('#modal');let last;
const close=()=>{M.hidden=true;last&&last.focus()};
$('#projGrid').addEventListener('click',e=>{const b=e.target.closest('.pc');if(!b)return;last=b;const p=PROJECTS[b.dataset.i];
$('#mb').className='badge'+(p.real?'':' c');$('#mb').textContent=p.real?'Academic project':'Concept project';$('#mt').textContent=p.t;
$('#md').textContent=p.real?p.d:p.d+' This is a proposed idea, not a finished project. Planned functionality:';
$('#mf').innerHTML=p.f.map(x=>`<li>${x}</li>`).join('');$('#mtags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('');M.hidden=false;$('.x',M).focus()});
$('.x',M).onclick=close;M.addEventListener('click',e=>{if(e.target===M)close()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!M.hidden)close()});
const nav=$('.nav'),ind=$('.ind'),links=[...nav.querySelectorAll('#navlinks a')];
function mv(a){if(!a)return;ind.style.left=a.offsetLeft+'px';ind.style.width=a.offsetWidth+'px'}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));mv(links.find(a=>a.hash==='#'+e.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});
['home','about','education','skills','projects','contact'].forEach(id=>io.observe(document.getElementById(id)));
addEventListener('resize',()=>mv($('#navlinks a.on')));
$('.burger').onclick=e=>{const o=nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
links.forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const F=$('#form'),S=$('#fstatus');
const say=(m,c)=>{S.textContent=m;S.className=c||''};
F.addEventListener('submit',async e=>{e.preventDefault();say('');let ok=true;
F.querySelectorAll('input,textarea').forEach(f=>{const v=f.checkValidity();f.classList.toggle('bad',!v);f.setAttribute('aria-invalid',!v);if(!v)ok=false});
if(!ok)return say('Please fix the highlighted fields: every field is required and the email must be valid.','err');
if(!EMAILJS.publicKey||!EMAILJS.serviceId||!EMAILJS.templateId||!window.emailjs)return say('The contact form is not configured yet. Please email me directly at ayshii.ch54@gmail.com.','err');
const b=$('button',F);b.disabled=true;b.textContent='Sending...';say('Sending your message...');
try{await emailjs.sendForm(EMAILJS.serviceId,EMAILJS.templateId,F,{publicKey:EMAILJS.publicKey});say('Message sent. Thank you, I will reply soon.','ok');F.reset()}
catch(err){say('The message could not be sent. Please try again or email ayshii.ch54@gmail.com.','err')}
finally{b.disabled=false;b.textContent='Send message'}});
