/* Instagram da F2K no site.

   COMO FUNCIONA
   1. Hoje (prévia): o site mostra os posts listados em F2K_IG.posts, com as imagens em img/ig-*.jpg.
      Para trocar à mão, basta mudar a lista (o post mais novo vai no topo).
   2. No site hospedado: crie um feed gratuito em um serviço como o Behold (behold.so),
      conecte o Instagram da F2K e cole a URL do feed JSON em feedUrl abaixo.
      A partir daí, cada post novo no Instagram aparece sozinho no site.
      Se o feed falhar por qualquer motivo, o site volta a mostrar a lista abaixo. */
window.F2K_IG = {
 usuario: 'fotogravura2000',
 perfil: 'https://www.instagram.com/fotogravura2000/',
 feedUrl: 'https://feeds.behold.so/nRs1mo8roOnDmYAR2gaG', /* ex.: 'https://feeds.behold.so/SEU-ID' */
 posts: [
  {img:'img/ig-o-que-e-o-cliche.jpg', tipo:'carrossel', legenda:'Agora vai o essencial: o que é, afinal, o clichê? Arraste para entender do relevo à impressora.'},
  {img:'img/ig-compensacao.jpg', tipo:'post', legenda:'A arte do clichê é um pouquinho menor que a da embalagem, e isso é de propósito.'},
  {img:'img/ig-consciencia-negra.jpg', tipo:'post', legenda:'20 de novembro, Dia da Consciência Negra. Algumas marcas ficam gravadas para sempre.'},
  {img:'img/ig-cliche-espelhado.jpg', tipo:'post', legenda:'Você sabia? Olhando um clichê de perto, tudo está escrito ao contrário, igual a um carimbo.'},
  {img:'img/ig-historia-flexo.jpg', tipo:'carrossel', legenda:'Da borracha ao laser: a história da flexografia, de 1890 até hoje.'},
  {img:'img/ig-nova-marca.jpg', tipo:'carrossel', legenda:'Agora somos F2K. Novo nome e nova marca, a mesma equipe por trás de cada clichê.'}
 ]
};

(function(){
const IG=window.F2K_IG;
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const icoCar='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="14" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 7v12a2 2 0 0 0 2 2h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const icoVid='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
window.F2K_IG_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>';

const tile=p=>`<a class="ig-tile" href="${esc(p.link||IG.perfil)}" target="_blank" rel="noopener" aria-label="Ver no Instagram: ${esc(p.legenda).slice(0,90)}">
 <img src="${esc(p.img)}" alt="" loading="lazy">
 ${p.tipo==='carrossel'?`<span class="ig-kind" title="Carrossel">${icoCar}</span>`:p.tipo==='video'?`<span class="ig-kind" title="Vídeo">${icoVid}</span>`:''}
 <span class="ig-hover"><span class="ig-ic">${F2K_IG_ICON}</span><span class="ig-cap">${esc(p.legenda)}</span></span></a>`;

/* Aceita o formato do Behold (lista ou {posts:[...]}) e listas simples {img, link, legenda}. */
const fromFeed=j=>(Array.isArray(j)?j:(j.posts||j.data||[])).map(x=>({
 img:(x.sizes&&x.sizes.medium&&x.sizes.medium.mediaUrl)||x.thumbnailUrl||x.mediaUrl||x.media_url||x.img,
 link:x.permalink||x.link,
 legenda:x.prunedCaption||x.caption||x.legenda||'',
 tipo:/CAROUSEL/i.test(x.mediaType||x.media_type||'')?'carrossel':/VIDEO/i.test(x.mediaType||x.media_type||'')?'video':'post'
})).filter(p=>p.img);

window.F2K_igRender=(el,n)=>{
 if(!el)return;
 const draw=list=>{el.innerHTML=list.slice(0,n||6).map(tile).join('')};
 draw(IG.posts);
 if(IG.feedUrl&&window.fetch){
  fetch(IG.feedUrl).then(r=>r.ok?r.json():Promise.reject()).then(j=>{const l=fromFeed(j);if(l.length)draw(l)}).catch(()=>{});
 }
};
const run=()=>document.querySelectorAll('[data-ig]').forEach(el=>F2K_igRender(el,+el.dataset.ig||6));
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',run):run();
})();
