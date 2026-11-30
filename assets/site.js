/* Comportamentos comuns a todas as páginas do site F2K */
(function(){
const top=document.getElementById('top'),menu=document.getElementById('menu');
const onS=()=>top&&top.classList.toggle('solid',scrollY>40||top.classList.contains('open'));
addEventListener('scroll',onS,{passive:true});onS();
if(menu)menu.addEventListener('click',()=>{const o=top.classList.toggle('open');menu.setAttribute('aria-expanded',o);onS()});

/* Carrosséis infinitos (as setas nunca travam; data-auto="ms" faz passar sozinho)
   Iniciados no DOMContentLoaded porque alguns cards são criados pelos scripts da própria página. */
const initCar=car=>{
 const tr=car.querySelector('.track'),real=[...tr.children],n=real.length,dots=car.querySelector('.dots');
 if(!n||car.dataset.ready)return;car.dataset.ready=1;
 real.forEach(c=>{const k=c.cloneNode(true);k.setAttribute('aria-hidden','true');k.querySelectorAll('a,button,summary').forEach(x=>x.tabIndex=-1);tr.appendChild(k)});
 const all=[...tr.children];
 const step=()=>all[1].offsetLeft-all[0].offsetLeft||1;
 const pos=()=>Math.round(tr.scrollLeft/step());
 const jump=i=>{tr.style.scrollSnapType='none';tr.scrollLeft=i*step();tr.offsetHeight;tr.style.scrollSnapType=''};
 const to=i=>tr.scrollTo({left:i*step(),behavior:'smooth'});
 const norm=()=>{const p=pos();if(p>=n)jump(p-n)};
 const next=()=>{let p=pos();if(p>=n){jump(p-n);p-=n}to(p+1)};
 const prev=()=>{let p=pos();if(p<=0){jump(n);p=n}to(p-1)};
 if(dots){dots.innerHTML=real.map((_,i)=>`<button type="button" aria-label="Ir para o card ${i+1}"></button>`).join('');[...dots.children].forEach((d,i)=>d.onclick=()=>{norm();to(i);restart()})}
 const upd=()=>{if(dots)[...dots.children].forEach((d,j)=>d.classList.toggle('on',j===pos()%n))};
 let t;tr.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{norm();upd()},140)},{passive:true});
 car.querySelector('.prev')?.addEventListener('click',()=>{prev();restart()});
 car.querySelector('.next')?.addEventListener('click',()=>{next();restart()});
 /* passagem automática */
 const ms=+car.dataset.auto||0;let timer=null,hold=false;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const start=()=>{stop();if(ms&&!reduce)timer=setInterval(()=>{if(!hold&&!document.hidden)next()},ms)};
 const stop=()=>{clearInterval(timer);timer=null};
 function restart(){if(ms)start()}
 car.addEventListener('mouseenter',()=>hold=true);car.addEventListener('mouseleave',()=>hold=false);
 car.addEventListener('focusin',()=>hold=true);car.addEventListener('focusout',()=>hold=false);
 tr.addEventListener('touchstart',()=>{hold=true},{passive:true});tr.addEventListener('touchend',()=>{hold=false;restart()},{passive:true});
 upd();start();
};
const initAll=()=>document.querySelectorAll('[data-car]').forEach(initCar);
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',initAll):setTimeout(initAll);

/* Formulários de prévia (ainda não enviam nada) */
document.querySelectorAll('form[data-preview]').forEach(f=>{
 f.setAttribute('novalidate','');
 f.addEventListener('submit',e=>{e.preventDefault();
  const ok=f.querySelector('.ok');if(!ok)return;ok.hidden=false;
  const nome=(f.querySelector('[name=nome]')||{}).value?.trim()||'';
  const mail=(f.querySelector('[name=email]')||{}).value?.trim()||'';
  if(!/.+@.+\..+/.test(mail)||(f.querySelector('[name=nome][required]')&&!nome)){ok.textContent='Preencha '+(f.querySelector('[name=nome][required]')?'nome e ':'')+'um e-mail válido para continuar.';return}
  ok.textContent=f.dataset.preview==='news'
   ?'Obrigado'+(nome?', '+nome:'')+'! Nesta prévia o cadastro ainda não é salvo. Na versão final ele será ligado à lista de e-mails da F2K.'
   :'Obrigado, '+nome+'. Nesta prévia o formulário ainda não envia nada: ele será ligado ao e-mail ou WhatsApp da F2K na versão final.';
 });
});
})();

/* Blog */
window.F2K_card=(p)=>{const c=(window.F2K_CATS||[]).find(c=>c.id===p.cat)||{nome:''};
 return `<a class="pcard2" href="artigo.html?p=${p.slug}"><img src="${p.img}" alt="" loading="lazy"><div class="box"><span class="badge">${c.nome} · ${p.min} min</span><h3>${p.titulo}</h3><span class="plus" aria-hidden="true">+</span></div></a>`};
