{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const WA='https://wa.me/972504228878?text=';
$$('[data-wa]').forEach(a=>a.href=WA+encodeURIComponent('היי, ראיתי את האתר ואני רוצה פרסומת לעסק שלי. אלה החומרים שיש לי:'));
const hv=$('#flat');

/* gallery: file, kind (client | shop | event), title, line */
const V=[
 ['site','shop','האתר החדש של אפדוס','האווטאר לוקח את הצופים לסיור באתר.'],
 ['skin','shop','מדבקת גב בהתאמה אישית','סרטון מבצע לחג החנוכה.'],
 ['ps5','shop','הגרלת PS5','סרטון הגרלה עם שלבי השתתפות ברורים.'],
 ['vs','shop','מה הלקוח אומר ומה אני רואה','סרטון הומור מהמעבדה, בשני מסכים.'],
 ['storage','shop','הטלפון אומר: אין מקום','מדריך לפינוי אחסון, צעד אחר צעד.'],
 ['city','shop','עיר בתוך הטלפון','פותחים מכשיר ומגלים בתוכו עיר שלמה, בסצנות AI.'],
 ['mom','shop','מה שאני מסדר לאמא','הגדרות שכדאי להפעיל בטלפון של ההורים.'],
 ['theft','shop','גנבו לי את הטלפון','פתיחה כמו מצלמת אבטחה, ואז שלושה טיפים.'],
 ['mavrik','client','המבריק, שטיפת רכב','תמונות פשוטות של העסק הפכו לפרסומת.'],
 ['ad','shop','מכשיר לחיים','פרסומת קולנועית לאפדוס: זיכרון, שבירה ותיקון.'],
 ['prodrive','client','PRODRIVE, ליסינג','פרסומת של 30 שניות עם קרוסלת רכבים תלת־ממדית.'],
 ['miwho','client','MiWho, סרטון תדמית','סרטון הסבר של דקה לפלטפורמה לגיבוש צוותים.'],
 ['track','shop','ככה תדעו שלא עוקבים אחריכם','ארבע בדיקות פרטיות בדקה אחת.'],
 ['eduday','client','יום בחיי מחנך','סרט אנימציה למערכת החינוך במעלות־תרשיחא.'],
 ['gaming','shop','מחשב גיימינג','השקת מוצר עם אווטאר וגרפיקה.'],
 ['pov','shop','הטלפון מדבר','מכשיר שבור מספר את הסיפור מנקודת המבט שלו.'],
 ['notme','shop','זה לא באמת אני','האווטאר מציג את עצמו ואת המעבדה.']
];
const K=[['','הכול'],['client','לקוחות'],['shop','אפדוס']];
const rail=$('#rail');
rail.innerHTML=V.map(v=>`<button class="card" type="button" data-k="${v[1]}" data-play="${v[0]}" aria-label="${v[2]}"><i><img src="media/${v[0]}-c.jpg" alt=""></i><em>${v[2]}</em></button>`).join('');
$('#chips').innerHTML=K.map((k,i)=>`<button type="button" data-f="${k[0]}" aria-pressed="${!i}">${k[1]}</button>`).join('');
const cards=$$('.card'); let cur=null, seen=false, tick=0;
const vis=()=>cards.filter(c=>!c.hidden);
let fan=matchMedia('(prefers-reduced-motion:reduce)').matches?1:0;
function preview(c){
  cards.forEach(o=>{const v=o.querySelector('video'); if(v&&o!==c){v.pause();v.remove()}});
  if(!c||!seen||c.querySelector('video'))return;
  const v=document.createElement('video');
  v.muted=true;v.loop=true;v.playsInline=true;v.style.opacity=0;v.src=`media/${c.dataset.play}${c.offsetWidth>330&&!/^(ad|eduday)$/.test(c.dataset.play)?'':'-p'}.mp4`;
  v.onplaying=()=>v.style.opacity=1; c.firstChild.append(v); v.play().catch(()=>{});
}
function lay(){
  tick=0; const m=rail.getBoundingClientRect(), cx=m.width/2+rail.scrollLeft; let best=null,bd=1e9;
  for(const c of vis()){
    const d=(c.offsetLeft+c.offsetWidth/2-cx)/c.offsetWidth;
    if(Math.abs(d)<bd){bd=Math.abs(d);best=c}
    const a=Math.min(Math.abs(d),4), s=Math.sign(d), t=Math.min(a,1);
    c.firstChild.style.transform=`translateX(${-s*Math.max(0,a-.6)*24-d*100*(1-fan)}%) translateZ(${-t*170-a*70-(1-fan)*500}px) rotateY(${s*t*-40-(1-fan)*s*50}deg)`;
    c.style.zIndex=20-Math.round(a*4); c.firstChild.style.filter=a>.5?`brightness(${1-Math.min(a,3)*.2})`:'';
  }
  if(best!==cur){cur=best;cards.forEach(c=>c.classList.toggle('on',c===best));const v=V.find(x=>x[0]===cur.dataset.play);$('#nt').textContent=v[2];$('#nd').textContent=v[3];clearTimeout(lay.t);lay.t=setTimeout(()=>preview(cur),180)}
}
const ask=()=>tick||(tick=requestAnimationFrame(lay));
rail.style.position='relative';
rail.addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
const go=c=>rail.scrollTo({left:c.offsetLeft+c.offsetWidth/2-rail.clientWidth/2,behavior:'smooth'});
const step=n=>{const l=vis(),i=l.indexOf(cur)+n;if(l[i])go(l[i])};
$('#next').onclick=()=>step(1);$('#prev').onclick=()=>step(-1);
rail.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(1)}if(e.key==='ArrowRight'){e.preventDefault();step(-1)}});
$('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));cards.forEach(c=>c.hidden=!!b.dataset.f&&c.dataset.k!==b.dataset.f);cur=null;home()};
const seer=new IntersectionObserver(es=>es.forEach(e=>{seen=e.isIntersecting;seen?preview(cur):cards.forEach(c=>{const v=c.querySelector('video');v&&v.remove()})}),{rootMargin:'100px'});seer.observe(rail);
function home(){const l=vis(),c=l.find(x=>x.dataset.play==='ad')||l[l.length>>1];rail.style.scrollSnapType='none';rail.scrollLeft=c.offsetLeft+c.offsetWidth/2-rail.clientWidth/2;requestAnimationFrame(()=>{rail.style.scrollSnapType='';lay()})}
home();
/* opening: the cards fan out, then the row moves on by itself until someone takes over */
if(fan<1){const t0=performance.now()+250,f=n=>{const k=Math.min(1,Math.max(0,(n-t0)/1500));fan=1-(1-k)**4;lay();k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
{const bar=$('#work .bar'),STEP=5200;let left=STEP+1500,last=performance.now(),dir=1,held=false;
const hold=()=>{left=14000};['pointerdown','keydown'].forEach(x=>$('#work').addEventListener(x,hold,{passive:true}));
rail.addEventListener('pointerenter',e=>{held=e.pointerType==='mouse'});rail.addEventListener('pointerleave',()=>held=false);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{const n=performance.now(),dt=Math.min(300,n-last);last=n;if(!seen||held||document.hidden||$('#dlg').open)return;left-=dt;bar.style.setProperty('--p',Math.max(0,Math.min(1,1-left/STEP)).toFixed(3));
 if(left<=0){const l=vis(),i=l.indexOf(cur);if(!l[i+dir])dir=-dir;l[i+dir]&&go(l[i+dir]);left=STEP}},100)}

/* player */
const dlg=$('#dlg'),full=$('#full');
const reel=on=>{const f=on?'media/hero.mp4':'media/mix.mp4';if(!hv.src.endsWith(f)){hv.src=f;hv.load()}};
const quiet=()=>{if(!hv.muted){hv.muted=true;reel(false);hv.play().catch(()=>{})}$('#snd span').textContent='שמעו את האווטאר'};
function play(id){quiet();full.poster=`media/${id}.jpg`;full.src=`media/${id}.mp4`;dlg.showModal();full.play().catch(()=>{})}
dlg.addEventListener('close',()=>{full.pause();full.removeAttribute('src');full.load()});
$('#shut').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
rail.addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;c===cur?play(c.dataset.play):go(c)});
$('#watch').onclick=()=>cur&&play(cur.dataset.play);
$$('[data-ad]').forEach(b=>b.onclick=()=>play('ad'));
$('.ex button').onclick=()=>play('mavrik');
$$('.film').forEach(f=>{f.onclick=()=>play(f.dataset.play);const i=f.querySelector('i');
  f.onpointermove=e=>{if(e.pointerType==='touch')return;const r=f.getBoundingClientRect();i.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*10}deg)`};
  f.onpointerleave=()=>i.style.transform=''});
const filmer=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()));$$('.film video').forEach(v=>filmer.observe(v));

/* hero voice */
hv.muted=true;hv.play().catch(()=>{});
$('#snd').onclick=()=>{if(hv.muted){reel(true);hv.currentTime=0;hv.muted=false}else{hv.muted=true;reel(false)}hv.play().catch(()=>{});$('#snd span').textContent=hv.muted?'שמעו את האווטאר':'השתקה'};

/* before and after: one file holds both halves, so they can never drift apart */
const cmp=$('#cmp'),cv=$('#cv'),cut=$('#cut'),bar2=$('#bar'),g=cmp.querySelector('canvas').getContext('2d'),still=new Image();still.src='media/cmp.jpg';
let cmpOn=false,at=38,auto=true;
cut.oninput=()=>{auto=false;at=+cut.value};
wipe.t=0;function wipe(now){
  if(!cmpOn)return; requestAnimationFrame(wipe);if(now-wipe.t<15)return;wipe.t=now;
  if(auto&&!matchMedia('(prefers-reduced-motion:reduce)').matches)at=38+30*Math.sin(now*.0009);
  const s=cv.readyState>1?cv:still,w=(s.videoWidth||s.naturalWidth)/2,h=s.videoHeight||s.naturalHeight;if(!w)return;
  const x=at/100;g.drawImage(s,w,0,w,h,0,0,720,1280);g.save();g.beginPath();g.rect(0,0,720*x,1280);g.clip();g.drawImage(s,0,0,w,h,0,0,720,1280);g.restore();
  bar2.style.left=at+'%';
}
const cmpSee=new IntersectionObserver(es=>es.forEach(e=>{const was=cmpOn;cmpOn=e.isIntersecting;if(cmpOn){cv.play().catch(()=>{});if(!was)requestAnimationFrame(wipe)}else cv.pause()}));cmpSee.observe(cmp);

/* services, each shown by a real clip */
$('#of').innerHTML=[
 ['mavrik','עריכה לחומרים שלכם','שולחים בוואטסאפ מה שיש, ומקבלים סרטון ערוך עם תנועה, אפקטים וסאונד.'],
 ['prodrive','פרסומת קצרה','מציגה מוצר, מבצע או שירות, עם מחיר ופרטי קשר.'],
 ['miwho','סרטון תדמית','מי אתם, למי זה מתאים ומה עושים עכשיו.'],
 ['hero','אווטאר בקול שלכם','מצטלמים ומקליטים פעם אחת, ומשם כל סרטון מתחיל מטקסט. כך מופיעים בקביעות בלי לעצור את העבודה.'],
 ['eduday','סרטים ואירועים','סרטי AI ואנימציה, Save the Date, ברכות וסרטי יום הולדת.']
].map(o=>`<article class="tile"><video src="media/${o[0]}${o[0]==='hero'?'.mp4':'-p.mp4'}" poster="media/${o[0]}${/hero|edu/.test(o[0])?'.jpg':'-c.jpg'}" muted loop playsinline preload="none"></video><div><h3>${o[1]}</h3><p>${o[2]}</p></div></article>`).join('');
$$('.tile').forEach(t=>{t.onpointermove=e=>{if(e.pointerType==='touch')return;const r=t.getBoundingClientRect();t.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*8}deg)`};t.onpointerleave=()=>t.style.transform='';filmer.observe(t.querySelector('video'))});filmer.observe($('#exv'));filmer.observe($('.scr video'));

/* your business on the phone */
const T={
 'מוסך':['נדלקה לך נורה?','אל תמשיך לנסוע לפני הבדיקה הזאת','מראים את הנורה ומה היא אומרת','בדיקה קצרה מתחת למכסה המנוע'],
 'מסעדה':['המנה שלא בתפריט','רק הקבועים יודעים לבקש אותה','תקריב על המנה יוצאת מהמטבח','השף מספר מאיפה היא הגיעה'],
 'מספרה':['הצבע דוהה אחרי שבוע?','זו כנראה הטעות','לפני ואחרי באותה תאורה','שלושה דברים שעושים בבית'],
 'נדל״ן':['אהבתם את הדירה?','שלוש שאלות לפני שחותמים','כניסה לדירה בתנועה אחת','השאלות עולות על המסך'],
 'חנות':['אל תקנו את זה','לפני שראיתם את ההבדל','שני מוצרים זה ליד זה','מבחן קטן מול המצלמה'],
 'קליניקה':['כמה זמן אתה יושב ביום?','תראה מה זה עושה לגב','הסבר קצר עם אנימציה','מתי כדאי לבוא להיבדק']
};
const C={name:'',kind:'מוסך'};
$('#kinds').innerHTML=Object.keys(T).map(k=>`<button type="button" data-t="${k}">${k}</button>`).join('');
function draft(){
  const t=T[C.kind],n=C.name.trim()||'שם העסק שלכם';
  $$('#kinds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===C.kind));
  const rows=[['שניות 0–3',t[0]+' '+t[1]],['שניות 3–12',t[2]],['שניות 12–25',t[3]],['שניות 25–30','הלוגו של '+n+' ודרך ליצור קשר']];
  $('#beats').replaceChildren(...rows.map(r=>{const l=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span');b.textContent=r[0];s.textContent=r[1];l.append(b,s);return l}));
  $('#send').href=WA+encodeURIComponent(`היי לירן, העסק שלי: ${n} (${C.kind}).\nהרעיון מהאתר: "${t[0]} ${t[1]}"\nאשמח לשמוע איך עושים מזה סרטון.`);
  window.tryState={name:n,hook:t[0],sub:t[1],at:performance.now()};
}
$('#biz').oninput=e=>{C.name=e.target.value;draft()};
$('#kinds').onclick=e=>{const b=e.target.closest('button');if(b){C.kind=b.dataset.t;draft()}};
window.claude?.hot?.snapshot?.(()=>C);
const start=d=>{if(d&&T[d.kind]){C.name=String(d.name||'');C.kind=d.kind;$('#biz').value=C.name}draft()};
draft();
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
const nav=$('#nav'),bar=()=>nav.classList.toggle('on',scrollY>innerHeight*.5);addEventListener('scroll',bar,{passive:true});bar();

/* background music: starts on the first touch (browsers block it earlier), steps aside for any clip with sound */
const mb=$('#mus');const LOOP=79.9400,vs=$('#vol');let ac,mg,mOn=true,loud=false;try{mOn=localStorage.getItem('klip-music')!=='off';const q=localStorage.getItem('klip-vol');if(q!==null&&+q>=0&&+q<=100)vs.value=q}catch(e){}
const mShow=()=>{const p=!!mOn;const live=p&&!!ac&&ac.state==='running';mb.setAttribute('aria-pressed',live);mb.setAttribute('aria-label',live?'השתקת המוזיקה':'הפעלת מוזיקה')};
const paint=()=>vs.style.setProperty('--v',(mOn?vs.value:0)+'%'),lvl=()=>.95*Math.pow(vs.value/100,1.6);paint();
const mSet=()=>{if(!ac)return;const go=mOn&&!dlg.open&&hv.muted&&!document.hidden,n=ac.currentTime;mg.gain.cancelScheduledValues(n);mg.gain.setTargetAtTime(go?lvl():0,n,go?(loud?.05:.7):.12);loud=true;if(go)ac.resume()};
function mStart(){if(ac)return;const X=window.AudioContext||window.webkitAudioContext;if(!X)return;ac=new X();mg=ac.createGain();mg.gain.value=0;mg.connect(ac.destination);
  fetch('media/klip-music.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n))).then(b=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=Math.min(b.duration,LOOP);s.connect(mg);s.start();mSet()}).catch(()=>{});mShow()}
const first=e=>{if(!mOn||mb.parentNode.contains(e.target))return;mStart();if(!ac)return;if(ac.state==='running'||e.type!=='pointerdown')EV.forEach(x=>removeEventListener(x,first,true));ac.resume().catch(()=>{});setTimeout(mSet,60)},EV=['pointerdown','pointerup','touchend','click','keydown'];
EV.forEach(x=>addEventListener(x,first,true));
if(mOn){mStart();if(ac){ac.resume().catch(()=>{});ac.addEventListener('statechange',()=>{mShow();mSet()})}}
mb.onclick=()=>{if(!ac||ac.state!=='running'){mOn=true;mStart();ac&&ac.resume().catch(()=>{})}else mOn=!mOn;try{localStorage.setItem('klip-music',mOn?'on':'off')}catch(e){}if(mOn&&+vs.value<5)vs.value=60;paint();mShow();mSet()};
vs.oninput=()=>{mOn=+vs.value>0;if(mOn){mStart();ac&&ac.resume().catch(()=>{})}try{localStorage.setItem('klip-vol',vs.value);localStorage.setItem('klip-music',mOn?'on':'off')}catch(e){}paint();mShow();mSet()};
document.addEventListener('visibilitychange',mSet);dlg.addEventListener('close',mSet);hv.addEventListener('volumechange',mSet);full.addEventListener('play',mSet);mShow();
$$('a[href^="#"]').forEach(l=>l.addEventListener('click',e=>{const t=$(l.getAttribute('href'));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});history.replaceState(null,'',l.getAttribute('href'))}));
}
