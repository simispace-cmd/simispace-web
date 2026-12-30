{
const PAGES=[['index.html','Inicio'],['programas.html','Programas'],['delivery.html','Simi Delivery'],['ruta.html','Ruta al espacio'],['impacto.html','Impacto'],['nosotros.html','Nosotros'],['contacto.html','Contacto']];
const here=((location.pathname.split('/').pop()||'index').replace(/\.html$/,''))+'.html';
const s=document.currentScript;
const ic=document.createElement('link');ic.rel='icon';ic.href='m/emblem.png';document.head.appendChild(ic);
s.insertAdjacentHTML('afterend',`<a class="skip" href="#main">Saltar al contenido</a><header id="nav"><div class="wrap">
<a class="logo" href="index.html" aria-label="SimiSpace, inicio"><img class="em" src="m/emblem.png" alt=""><img src="m/wordmark.png" alt="SimiSpace"></a>
<nav id="links">${PAGES.slice(1).map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
<button id="menu" aria-label="Abrir menú" aria-expanded="false"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button>
</div></header>`);
addEventListener('DOMContentLoaded',()=>{
 document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap">
<div class="top"><div class="brand"><img src="m/wordmark.png" alt="SimiSpace" style="height:15px;width:auto"><div class="soc"><a href="https://www.instagram.com/simi.space/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg></a><a href="https://www.facebook.com/profile.php?id=61560425014909" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 8.5V7c0-.8.5-1.2 1.2-1.2H17V3h-2.6C11.8 3 11 4.6 11 6.8v1.7H8.5V11.5H11V21h3v-9.5h2.6l.4-3H14Z" fill="currentColor" stroke="none"/></svg></a><a href="https://www.tiktok.com/@simi.space" target="_blank" rel="noopener" aria-label="TikTok"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15.5 3c.3 2.3 1.7 3.8 4 4v3c-1.5 0-2.8-.4-4-1.2v6.4a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v3.1a2.6 2.6 0 1 0 1.7 2.4V3h3Z" fill="currentColor" stroke="none"/></svg></a><a href="https://www.linkedin.com/company/simi-space/posts/?feedView=all" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9h3.2v11H4zM5.6 3.6a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM9.6 9h3.1v1.5c.5-.9 1.6-1.8 3.3-1.8 3.4 0 4 2.2 4 5.1V20h-3.2v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H9.6z" fill="currentColor" stroke="none"/></svg></a></div></div><nav aria-label="Pie de página">${PAGES.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</nav></div>
<div class="bot"><p>© ${new Date().getFullYear()} SimiSpace · Farmacias Similares. Ciudad de México. <a class="priv" href="https://www.farmaciasdesimilares.com/aviso-de-privacidad-general" target="_blank" rel="noopener">Aviso de privacidad</a><a class="priv" href="https://simispace.mx/cookies.html" target="_blank" rel="noopener">Política de cookies</a></p><div class="pp"><img src="m/p_aeris.png" alt="AERIS"><img src="m/p_astra.png" alt="ASTRA"><img src="m/p_vitalis.png" alt="VITALIS"><img src="m/p_nova.png" alt="NOVA"></div></div>
</div></footer>`);
 const $=q=>document.querySelector(q);
 const nav=$('#nav');const sc=()=>nav.classList.toggle('solid',scrollY>40);addEventListener('scroll',sc,{passive:true});sc();
 $('#menu').onclick=()=>{const o=$('#links').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o)};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.rv').forEach(el=>io.observe(el));
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);if(RM)return;const el=e.target,n=+el.dataset.n,from=n>1000?n-20:0,t0=performance.now();
  (function f(t){const k=Math.min(1,(t-t0)/1500);el.textContent=Math.round(from+(n-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
 document.querySelectorAll('[data-n]').forEach(el=>co.observe(el));
 /* videos: only play while on screen */
 const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.play().catch(()=>{})}else v.pause()}),{threshold:.05});
 document.querySelectorAll('video').forEach(v=>{v.muted=true;if(!v.closest('#top,.panel.short'))v.preload='metadata';vo.observe(v)});
 new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.tagName==='VIDEO')vo.observe(n);else if(n.querySelectorAll)n.querySelectorAll('video').forEach(v=>vo.observe(v))}))).observe(document.body,{childList:true,subtree:true});
 /* 3D tilt */
 if(!RM&&matchMedia('(hover:hover)').matches){
  const tl=document.querySelectorAll('[data-tilt]');
  tl.forEach(el=>{const host=el.closest('a,button,.tilt-host')||el;
   host.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    el.classList.add('live');const S=el.style;S.setProperty('--ry',((x-.5)*28).toFixed(1)+'deg');S.setProperty('--rx',((.5-y)*28).toFixed(1)+'deg');S.setProperty('--ts','1.06');
    S.setProperty('--gx',(x*100).toFixed(0)+'%');S.setProperty('--gy',(y*100).toFixed(0)+'%');S.setProperty('--go','1');S.setProperty('--sx',((.5-x)*18).toFixed(0)+'px');S.setProperty('--sy',(10+(.5-y)*14).toFixed(0)+'px')});
   host.addEventListener('pointerleave',()=>{el.classList.remove('live');['--rx','--ry','--ts','--go','--sx','--sy'].forEach(p=>el.style.removeProperty(p))})})}
 /* page transitions */
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey)return;const u=new URL(a.href,location.href);
  if(u.origin!==location.origin||(u.pathname===location.pathname&&u.hash))return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=u.href,RM?0:260)});
 addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving')});
});
}
