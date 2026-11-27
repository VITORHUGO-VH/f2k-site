/* Comportamentos comuns a todas as páginas do site F2K */
(function(){
const top=document.getElementById('top'),menu=document.getElementById('menu');
const onS=()=>top&&top.classList.toggle('solid',scrollY>40||top.classList.contains('open'));
addEventListener('scroll',onS,{passive:true});onS();
if(menu)menu.addEventListener('click',()=>{const o=top.classList.toggle('open');menu.setAttribute('aria-expanded',o);onS()});

/* Carrosséis */
document.querySelectorAll('[data-car]').forEach(car=>{
 const tr=car.querySelector('.track'),cards=[...tr.children],dots=car.querySelector('.dots');
 if(!cards.length)return;
 const per=()=>Math.max(1,Math.round(tr.clientWidth/(cards[0].getBoundingClientRect().width+24)));
 const pages=()=>Math.max(1,cards.length-per()+1);
 const idx=()=>{let b=0,bd=1e9;cards.forEach((c,i)=>{const d=Math.abs(c.offsetLeft-cards[0].offsetLeft-tr.scrollLeft);if(d<bd){bd=d;b=i}});return b};
 const go=i=>{i=Math.max(0,Math.min(pages()-1,i));tr.scrollTo({left:cards[i].offsetLeft-cards[0].offsetLeft,behavior:'smooth'})};
 const upd=()=>{const i=idx();if(dots)[...dots.children].forEach((d,j)=>d.classList.toggle('on',j===Math.min(i,pages()-1)));const p=car.querySelector('.prev'),n=car.querySelector('.next');if(p)p.disabled=i<=0;if(n)n.disabled=i>=pages()-1};
 const build=()=>{if(dots){dots.innerHTML=[...Array(pages())].map((_,i)=>`<button type="button" aria-label="Ir para ${i+1}"></button>`).join('');[...dots.children].forEach((d,i)=>d.onclick=()=>go(i))}upd()};
 let t;tr.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(upd,60)},{passive:true});
 car.querySelector('.prev')?.addEventListener('click',()=>go(idx()-1));
 car.querySelector('.next')?.addEventListener('click',()=>go(idx()+1));
 new ResizeObserver(build).observe(tr);
});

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
