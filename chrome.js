{
const PAGES=[['index.html','Inicio'],['programas.html','Programas'],['delivery.html','Simi Delivery'],['ruta.html','Ruta al espacio'],['impacto.html','Impacto'],['contacto.html','Contacto']];
const here=((location.pathname.split('/').pop()||'index').replace(/\.html$/,''))+'.html';
const s=document.currentScript;
const ic=document.createElement('link');ic.rel='icon';ic.href='m/emblem.png';document.head.appendChild(ic);
s.insertAdjacentHTML('afterend',`<header id="nav"><div class="wrap">
<a class="logo" href="index.html" aria-label="SimiSpace, inicio"><img class="em" src="m/emblem.png" alt=""><img src="m/wordmark.png" alt="SimiSpace"></a>
<nav id="links">${PAGES.slice(1).map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
<button id="menu" aria-label="Abrir menú" aria-expanded="false"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button>
</div></header>`);
addEventListener('DOMContentLoaded',()=>{
 document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap">
<div class="top"><img src="m/wordmark.png" alt="SimiSpace" style="height:15px;width:auto"><nav aria-label="Pie de página">${PAGES.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}<a href="https://www.linkedin.com/company/simi-space/posts/" target="_blank" rel="noopener">LinkedIn</a></nav></div>
<div class="bot"><p>© ${new Date().getFullYear()} SimiSpace · Farmacias Similares. Ciudad de México.</p><div class="pp"><img src="m/p_aeris.png" alt="AERIS"><img src="m/p_astra.png" alt="ASTRA"><img src="m/p_vitalis.png" alt="VITALIS"><img src="m/p_nova.png" alt="NOVA"></div></div>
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
});
}
