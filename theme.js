/* Dark or light version, chosen by the visitor and remembered on this device only */
(()=>{const d=document.documentElement,meta=document.querySelector('meta[name=theme-color]'),light=()=>d.dataset.theme==='light';
const bs=document.querySelectorAll('.thm');
const show=()=>{bs.forEach(b=>{b.setAttribute('aria-label',light()?'מעבר לגרסה הכהה':'מעבר לגרסה הבהירה');b.title=b.getAttribute('aria-label')});meta&&(meta.content=light()?'#eef0f4':'#06070d')};
/* colours change at once, so the reveal shows the finished version and nothing lags behind */
const set=l=>{d.classList.add('thm-now');l?d.dataset.theme='light':delete d.dataset.theme;show();dispatchEvent(new Event('klip-theme'));void d.offsetWidth;getComputedStyle(document.body).color;setTimeout(()=>d.classList.remove('thm-now'),120)};
bs.forEach(b=>b.addEventListener('click',()=>{const l=!light();try{localStorage.setItem('klip-theme',l?'light':'dark')}catch(e){}
  if(!document.startViewTransition||d.classList.contains('a-still')||matchMedia('(prefers-reduced-motion:reduce)').matches)return set(l);
  const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  d.classList.add('thm-go');const t=document.startViewTransition(()=>new Promise(k=>{set(l);let n=0;const f=()=>++n<3?requestAnimationFrame(f):k();requestAnimationFrame(f)}));
  t.ready.then(()=>d.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:900,easing:'cubic-bezier(.65,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
  t.finished.finally(()=>d.classList.remove('thm-go'))}));
addEventListener('storage',e=>{if(e.key==='klip-theme')set(e.newValue==='light')});show()})();
