{
let fx=()=>{};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const WA='https://wa.me/972504228878?text=';
$$('[data-wa]').forEach(a=>a.href=WA+encodeURIComponent(a.dataset.wa||'היי, ראיתי את האתר ואני רוצה סרטון לעסק שלי'));
const hv=$('#flat'),calm=!!window.STILL,small=innerWidth<760,wide=/^(ad|eduday|edu70|bouzouki)$/;

/* gallery: file, kind (client | shop | event), title, line */
const V=[
 ['bouzouki','music','LIROX – BOUZOUKI TRIP','קליפ מלא לטראק פסייטראנס, בינה מלאכותית ועריכה מקצועית'],
 ['site','shop','האתר החדש של אפדוס','האווטאר לוקח את הצופים לסיור באתר'],
 ['skin','shop','מדבקת גב בהתאמה אישית','סרטון מבצע לחג החנוכה'],
 ['ps5','shop','הגרלת PS5','סרטון שהפקנו להגרלה באפדוס, עם שלבי השתתפות ברורים'],
 ['storage','shop','הטלפון מלא? אל תמחקו תמונות','מדריך לפינוי אחסון, צעד אחר צעד'],
 ['vs','shop','מה שהלקוח אומר, מה שאני רואה','סרטון הומור מהמעבדה, ארבעה מקרים של לקוחות'],
 ['city','shop','עיר בתוך הטלפון','פותחים מכשיר ומגלים בתוכו עיר שלמה, בסצנות AI'],
 ['mom','shop','מה שאני מסדר לאמא','חמש הגדרות שכדאי להפעיל בטלפון של ההורים'],
 ['theft','shop','גנבו לי את הטלפון','פתיחה כמו מצלמת אבטחה, ואז שלושה טיפים'],
 ['track','shop','ככה תדעו שלא עוקבים אחריכם','ארבע בדיקות פרטיות בדקה אחת'],
 ['mavrik','client','המבריק, שטיפת רכב','תמונות פשוטות של העסק הפכו לפרסומת'],
 ['ad','shop','מכשיר לחיים','פרסומת קולנועית לאפדוס מחשבים וסלולר'],
 ['edu70','client','70 שנות חינוך וצמיחה','סרט לעיריית מעלות־תרשיחא'],
 ['eduday','client','יום בחיי מחנך','סרט אנימציה לעיריית מעלות־תרשיחא'],
 ['prodrive','client','PRODRIVE, ליסינג','פרסומת של 30 שניות עם הדגמים והמחירים על המסך'],
 ['miwho','client','MiWho, סרטון תדמית','סרטון הסבר של דקה לפלטפורמה לגיבוש צוותים'],
 ['gaming','shop','מחשב גיימינג','השקת מוצר עם אווטאר וגרפיקה'],
 ['pov','shop','הטלפון מדבר','מכשיר שבור מספר את הסיפור מנקודת המבט שלו'],
 ['notme','shop','זה לא באמת אני','האווטאר מציג את עצמו ואת המעבדה']
];
/* who the film was made for, set like an opening credit */
const CR={bouzouki:['BOUZOUKI TRIP','קליפ מוזיקלי<br>LIROX'],ad:['מכשיר לחיים','אפדוס מחשבים וסלולר'],edu70:['70 שנות חינוך וצמיחה','מחלקת החינוך<br>עיריית מעלות־תרשיחא'],eduday:['יום בחיי מחנך','מחלקת החינוך<br>עיריית מעלות־תרשיחא']};
const K=[['','הכול'],['client','לקוחות'],['shop','אפדוס'],['music','קליפים']];
const rail=$('#rail'),dlg=$('#dlg');
rail.innerHTML=V.map(v=>`<button class="card${/^(ad|eduday|edu70|bouzouki)$/.test(v[0])?" wide":""}" type="button" data-k="${v[1]}" data-play="${v[0]}" aria-label="${v[2]}${CR[v[0]]?`, ${CR[v[0]].join(" ")}`:""}"><i><picture>${/^(ad|eduday|edu70|bouzouki)$/.test(v[0])?`<source media="(min-width:1000px)" srcset="media/${v[0]}-w.webp">`:""}<img src="media/${v[0]}-c.webp?r=4" alt="" decoding="async"></picture><s></s>${CR[v[0]]?`<span class="cr"><small>${CR[v[0]][0]}</small><b>${CR[v[0]][1]}</b></span>`:''}</i><em>${v[2]}</em></button>`).join('');
$('#chips').innerHTML=K.map((k,i)=>`<button type="button" data-f="${k[0]}" aria-pressed="${!i}">${k[1]}</button>`).join('');
const cards=$$('.card'); let cur=null, seen=false, tick=0;
const vis=()=>cards.filter(c=>!c.hidden);
let fan=calm?1:0;
function preview(c){
  cards.forEach(o=>{const v=o.querySelector('video'); if(v&&o!==c){v.pause();v.remove()}});
  if(calm||!c||!seen||c.querySelector('video')||navigator.connection&&navigator.connection.saveData)return;
  const v=document.createElement('video');
  v.muted=true;v.loop=true;v.playsInline=true;v.style.opacity=0;const n=c.dataset.play;v.src=`media/${n}-${wide.test(n)?(c.offsetWidth>c.offsetHeight?(n==='ad'&&c.offsetWidth*devicePixelRatio>1000?'hd':'w'):'v'):c.offsetWidth*devicePixelRatio>330?'h':'p'}.mp4?r=4`;
  v.onplaying=()=>v.style.opacity=1; c.firstChild.insertBefore(v,c.querySelector('s')); v.play().catch(()=>{});
}
const ask=()=>tick||(tick=requestAnimationFrame(lay));
let hand=-1e9;['pointerdown','pointermove','keydown'].forEach(x=>rail.addEventListener(x,()=>hand=performance.now(),{passive:true}));let vel=0,lastL=null,lastT=0;
function lay(now=performance.now()){
  tick=0;{const x=rail.scrollLeft,dt=Math.max(8,now-lastT);if(lastL!==null&&dt<120)vel+=(Math.max(-1,Math.min(1,(x-lastL)/dt/2.2))-vel)*.22;else vel=0;lastL=x;lastT=now;if(Math.abs(vel)>.004)ask();else vel=0} const m=rail.getBoundingClientRect(), cx=m.width/2+rail.scrollLeft; let best=null,bd=1e9;
  for(const c of vis()){
    const D=c.offsetLeft+c.offsetWidth/2-cx,d=D/c.offsetWidth;
    const q=Math.abs(d)*c.offsetWidth;if(q<bd){bd=q;best=c}
    const a=Math.min(Math.abs(d),4), s=Math.sign(d), t=Math.min(a,1);
    c.firstChild.style.transform=`translateX(${-s*Math.max(0,a-.6)*24-d*100*(1-fan)}%) translateZ(${-t*170-a*70-(1-fan)*500}px) rotateY(${s*t*-40-(1-fan)*s*50+vel*26}deg) rotateZ(${vel*-3.2}deg) scale(${1-Math.abs(vel)*.07})`;
    c.style.zIndex=20-Math.round(a*4); c.querySelector('s').style.opacity=a>.5?Math.min(a,3)*.09:0;
  }
  if(best!==cur){const mine2=cur&&seen&&performance.now()-hand<1600;cur=best;if(mine2)fx('whoosh',.55+Math.min(.45,Math.abs(vel)));cards.forEach(c=>c.classList.toggle('on',c===best));const v=V.find(x=>x[0]===cur.dataset.play);$('#nt').textContent=v[2];$('#nd').textContent=v[3];$('#watch').nextElementSibling.href=WA+encodeURIComponent(`היי, ראיתי באתר את הסרטון "${v[2]}" ואני רוצה משהו כזה לעסק שלי`);clearTimeout(lay.t);lay.t=setTimeout(()=>preview(cur),180)}
}
rail.style.position='relative';
rail.addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
const go=c=>rail.scrollTo({left:c.offsetLeft+c.offsetWidth/2-rail.clientWidth/2,behavior:calm?'auto':'smooth'});
let stop=false;const say=$('#nt').parentNode;const step=n=>{const l=vis(),i=l.indexOf(cur)+n;if(l[i]){say.setAttribute('aria-live','polite');if(document.activeElement.classList.contains('card'))l[i].focus({preventScroll:true});go(l[i])}};
$('#hold').onclick=e=>{stop=!stop;e.currentTarget.setAttribute('aria-pressed',stop)};
/* free movement: snapping is off while something drives the row, then it settles on the nearest card */
let settleT=0;const free=()=>{rail.style.scrollSnapType='none';clearTimeout(settleT)},
settle=(ms=150)=>{clearTimeout(settleT);settleT=setTimeout(()=>{cur&&go(cur);settleT=setTimeout(()=>rail.style.scrollSnapType='',520)},ms)};
let py=scrollY;addEventListener('scroll',()=>{const y=scrollY,d=y-py;py=y;const w=$('#work'),run=w.offsetHeight-innerHeight;if(run<80||y-d>run+4||Math.abs(d)>innerHeight)return;
 const m=Math.max(0,Math.min(run,y))-Math.max(0,Math.min(run,y-d));if(!m)return;free();rail.scrollLeft-=m*4*cards[0].offsetWidth/run;settle()},{passive:true});
{let id=null,x0=0,l0=0,moved=false,vx=0,px=0,pt=0;
rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;id=e.pointerId;x0=px=e.clientX;pt=e.timeStamp;l0=rail.scrollLeft;moved=false;vx=0;free()});
addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const d=e.clientX-x0;if(!moved&&Math.abs(d)<6)return;moved=true;rail.classList.add('drag');rail.scrollLeft=l0-d*1.25;const dt=Math.max(1,e.timeStamp-pt);vx+=((e.clientX-px)/dt-vx)*.35;px=e.clientX;pt=e.timeStamp});
const up=e=>{if(e.pointerId!==id)return;id=null;rail.classList.remove('drag');if(!moved){settle(0);return}
 if(e.timeStamp-pt>90)vx=0;let v=-vx*1.25,t=performance.now();const fling=n=>{const dt=Math.min(32,n-t);t=n;rail.scrollLeft+=v*dt;v*=Math.pow(.9955,dt);if(id===null&&Math.abs(v)>.25)requestAnimationFrame(fling);else if(id===null)settle(0)};requestAnimationFrame(fling);
 const stop=c=>{c.stopPropagation();c.preventDefault()};addEventListener('click',stop,true);setTimeout(()=>removeEventListener('click',stop,true),60)};
addEventListener('pointerup',up);addEventListener('pointercancel',up);rail.addEventListener('dragstart',e=>e.preventDefault())}
/* mouse: no press needed. The further from the middle, the faster the row glides that way; the middle rests */
{let aim=0,v=0,on=false,t=0,skip=null,L=0;const clear=()=>{aim=0};
const glide=n=>{const dt=Math.min(40,n-t);t=n;v+=(aim-v)*(1-Math.exp(-dt/130));if(Math.abs(v)<.02&&!aim){on=false;v=0;settle(0);return}
 L+=v*dt;const m=rail.scrollWidth-rail.clientWidth,rtl=getComputedStyle(rail).direction==='rtl';L=Math.max(rtl?-m:0,Math.min(rtl?0:m,L));rail.scrollLeft=L;requestAnimationFrame(glide)};
rail.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons||calm||dlg.open)return clear();
 if(skip!==null){if(Math.abs(e.clientX-skip)<60)return;skip=null}
 const r=rail.getBoundingClientRect(),p=((e.clientX-r.left)/r.width-.5)*2,q=Math.max(0,(Math.abs(p)-.2)/.8);aim=Math.sign(p)*q**1.25*cards[0].offsetWidth*.005;
 if(aim&&!on){on=true;t=performance.now();free();L=rail.scrollLeft;requestAnimationFrame(glide)}else if(on)free()});
rail.addEventListener('pointerleave',clear);rail.addEventListener('wheel',()=>{clear();v=0},{passive:true});
rail.addEventListener('pointerdown',e=>{clear();v=0;skip=e.clientX});rail.addEventListener('pointerup',e=>{skip=e.clientX});document.addEventListener('visibilitychange',clear)}
$('#next').onclick=()=>step(1);$('#prev').onclick=()=>step(-1);
rail.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(1)}if(e.key==='ArrowRight'){e.preventDefault();step(-1)}});
$('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));cards.forEach(c=>c.hidden=!!b.dataset.f&&c.dataset.k!==b.dataset.f);cur=null;home()};
const seer=new IntersectionObserver(es=>es.forEach(e=>{seen=e.isIntersecting;seen?preview(cur):cards.forEach(c=>{const v=c.querySelector('video');v&&v.remove()})}),{rootMargin:'100px'});seer.observe(rail);
function home(){const l=vis(),c=l.find(x=>x.dataset.play==='ad')||l[l.length>>1];rail.style.scrollSnapType='none';rail.scrollLeft=c.offsetLeft+c.offsetWidth/2-rail.clientWidth/2;requestAnimationFrame(()=>{rail.style.scrollSnapType='';lay()})}
home();
/* opening: the cards fan out, then the row moves on by itself until someone takes over */
if(fan<1){const t0=performance.now()+250,f=n=>{const k=Math.min(1,Math.max(0,(n-t0)/1500));fan=1-(1-k)**4;lay();k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
{const bar=$('#work .bar'),STEP=5200;let left=STEP+1500,last=performance.now(),dir=1,held=false,trips=0;
const hold=()=>{left=14000;trips=0};['pointerdown','keydown'].forEach(x=>$('#work').addEventListener(x,hold,{passive:true}));
rail.addEventListener('pointerenter',e=>{held=e.pointerType==='mouse'});rail.addEventListener('pointerleave',()=>held=false);
if(!calm)setInterval(()=>{const n=performance.now(),dt=Math.min(300,n-last);last=n;if(stop||!seen||held||small&&trips>=6||document.hidden||$('#dlg').open)return;left-=dt;bar.style.setProperty('--p',Math.max(0,Math.min(1,1-left/STEP)).toFixed(3));
 if(left<=0){const l=vis(),i=l.indexOf(cur);if(!l[i+dir])dir=-dir;if(l[i+dir]){say.setAttribute('aria-live','off');go(l[i+dir]);trips++}left=STEP}},100)}

/* player */
const full=$('#full');
const reel=on=>{const f='media/'+(on?'hero':'mix')+(small?'':'-hd')+'.mp4?r=4';if(!hv.src.endsWith(f)){hv.src=f;hv.load()}};
const quiet=()=>{if(!hv.muted){hv.muted=true;reel(false);hv.play().catch(()=>{})}$('#snd span').textContent='שמעו את האווטאר'};
function play(id){if(id==='bouzouki'){window.open('https://youtu.be/w46qokomwvI','_blank','noopener');return}$('#ferr').hidden=true;fx('boom');quiet();full.poster=`media/${id}.jpg`;dlg.classList.add('wait');full.src=`media/${id}${id==='ad'&&small?'-m':''}.mp4?r=4`;dlg.showModal();$$('video').forEach(v=>v!==full&&v!==cv&&v!==hv&&v.pause());full.play().catch(()=>{})}
dlg.addEventListener('close',()=>{const seenNow=v=>{const r=v.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};$$('.cp video,.card video,.scr video,.of video,#exv').forEach(v=>!calm&&seenNow(v)&&v.play().catch(()=>{}));full.pause();full.removeAttribute('src');full.load()});
full.addEventListener('playing',()=>dlg.classList.remove('wait'));full.addEventListener('waiting',()=>dlg.classList.add('wait'));full.addEventListener('error',()=>{dlg.classList.remove('wait');if(full.hasAttribute('src'))$('#ferr').hidden=false});
$('#shut').onclick=()=>dlg.close();dlg.addEventListener('close',()=>setTimeout(()=>fx('close'),40));dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
rail.addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;c===cur||e.detail===0?play(c.dataset.play):go(c)});
$('#watch').onclick=()=>cur&&play(cur.dataset.play);
$$('[data-film]').forEach(b=>b.onclick=()=>play(b.dataset.film));$$('[data-ad]').forEach(b=>b.onclick=()=>play('ad'));
$('[data-mv]').onclick=()=>play('mavrik');
$$('.film').forEach(f=>{f.onclick=()=>play(f.dataset.play);const i=f.querySelector('i');
  f.onpointermove=e=>{if(e.pointerType==='touch')return;const r=f.getBoundingClientRect();i.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*10}deg)`};
  f.onpointerleave=()=>i.style.transform=''});
{const v=$('#ad .scr video');if(!small)v.src=`media/ad-${innerWidth*devicePixelRatio>2100?'qhd':'hd'}.mp4?r=4`}
const filmer=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()));$$('.film video').forEach(v=>filmer.observe(v));

/* hero voice */
if(!small)hv.src='media/mix-hd.mp4?r=4';hv.muted=true;new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!calm)hv.play().catch(()=>{})}else{quiet();hv.pause()}},{rootMargin:'-2px'}).observe($('#stage'));document.addEventListener('visibilitychange',()=>document.hidden&&quiet());
$('#snd').onclick=()=>{if(hv.muted){reel(true);hv.currentTime=0;hv.muted=false}else{hv.muted=true;reel(false)}hv.play().catch(()=>{});$('#snd span').textContent=hv.muted?'שמעו את האווטאר':'השתקה'};

/* before and after: one file holds both halves, so they can never drift apart */
const cmp=$('#cmp'),cv=$('#cv'),cut=$('#cut'),bar2=$('#bar'),g=cmp.querySelector('canvas').getContext('2d'),still=new Image();still.src='media/cmp.jpg?r=4';
let cmpOn=false,at=38,auto=true;
cut.oninput=()=>{auto=false;at=+cut.value};
{let x=0,y=0,on=0;cut.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;on=e.pointerType==='mouse'?2:1;if(on===1)e.preventDefault()});const mv=e=>{if(!on)return;const dx=e.clientX-x,dy=e.clientY-y;if(on===1){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy))return;on=2;cut.setPointerCapture(e.pointerId)}const r=cmp.getBoundingClientRect();auto=false;at=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100));cut.value=at};cut.addEventListener('pointermove',mv);['pointerup','pointercancel'].forEach(n=>cut.addEventListener(n,()=>on=0))}
wipe.t=0;function wipe(now){
  if(!cmpOn)return; requestAnimationFrame(wipe);if(now-wipe.t<15)return;wipe.t=now;
  if(auto&&!calm)at=38+30*Math.sin(now*.0009);
  const s=cv.readyState>1?cv:still,w=(s.videoWidth||s.naturalWidth)/2,h=s.videoHeight||s.naturalHeight;if(!w)return;
  const x=at/100;g.drawImage(s,w,0,w,h,0,0,720,1280);g.save();g.beginPath();g.rect(0,0,720*x,1280);g.clip();g.drawImage(s,0,0,w,h,0,0,720,1280);g.restore();
  bar2.style.left=at+'%';
}
const cmpSee=new IntersectionObserver(es=>es.forEach(e=>{const was=cmpOn;cmpOn=e.isIntersecting;if(cmpOn){if(!calm)cv.play().catch(()=>{});if(!was)requestAnimationFrame(wipe)}else cv.pause()}));cmpSee.observe(cmp);

/* what can be ordered: a service, exactly what comes with it, and real examples */
const S=[
 ['פרסומת למוצר או למבצע','סרטון קצר שמציג מה אתם מוכרים, כמה זה עולה ואיך מזמינים',['תסריט קצר שמתחיל ישר לעניין','כתוביות, מחירים ופרטי קשר על המסך','מוזיקה וקריינות לפי הצורך'],'תמונות או צילום של המוצר, המחיר ופרטי הקשר',['prodrive','mavrik','skin']],
 ['עריכה לצילומים שלכם','צילמתם בטלפון, ואנחנו הופכים את זה לסרטון שנעים לראות',['בחירת הקטעים הטובים וקצב נכון','תיקון צבע, אור וסאונד','כתוביות, אפקטים וגרפיקה'],'הסרטונים והתמונות שכבר יש לכם',['mavrik','prodrive']],
 ['פרסומת קולנועית','סיפור קצר ברמה של פרסומת טלוויזיה, עם רגע שזוכרים',['רעיון ותסריט מקורי לעסק','סצנות קולנועיות ותלת ממד','פסקול ועיצוב סאונד'],'שיחה קצרה על העסק ועל מה שחשוב לכם להגיד',['ad','city']],
 ['סרטון תדמית','מי אתם, מה אתם עושים ולמה כדאי לבחור בכם',['תסריט שמסביר את העסק בפשטות','קריינות בעברית','עיצוב לפי הצבעים והלוגו שלכם'],'לוגו, תמונות וכמה מילים על העסק',['miwho','site']],
 ['סרטון עם אווטאר','מצטלמים פעם אחת, ומכאן הדמות שלכם מדברת בכל סרטון חדש',['דמות וקול שנראים ונשמעים כמוכם','סרטונים חדשים מטקסט בלבד','כתוביות וגרפיקה'],'צילום קצר שלכם ואישור להשתמש בפנים ובקול',['track','notme','theft']],
 ['השקה או הגרלה','סרטון שמייצר עניין סביב מוצר חדש, אירוע או הגרלה',['פתיחה שעוצרת את הגלילה','הצגת המוצר מכל זווית','הסבר ברור איך משתתפים או קונים'],'פרטי המוצר או ההגרלה ותאריכים',['gaming','ps5']],
 ['אנימציה וסצנות AI','דמויות, מקומות וסיפורים שאי אפשר לצלם',['עיצוב דמויות ועולם','סיפור שלם עם דיאלוג וקריינות','מתאים גם לאירועים ולארגונים'],'הרעיון, למי זה מיועד ומה המסר',['eduday','city','pov']],
 ['קליפ לשיר או לטראק','קליפ מלא עם סיפור אחד רצוף, לאמנים ולעסקים',['רעיון ובימוי לפי השיר','סצנות ודמויות בעזרת AI','עריכה שנופלת על הקצב'],'את השיר, כמה תמונות ואת הרעיון שלכם',['bouzouki']],
 ['סרט לעירייה או לארגון','סרט שמספר את הסיפור שלכם לכנס, לאירוע או לציון דרך',['תחקיר, תסריט ובימוי','שילוב ארכיון, צילום, אנימציה ו־AI','קריינות, מוזיקה מקורית וכתוביות'],'מה המטרה, מי הקהל, מתי האירוע ואילו חומרים יש',['edu70','eduday','miwho']]
];
const of=$('#of');let sv=0,ex=0;
of.innerHTML=`<div class="cl" role="group" aria-label="סוגי הסרטונים">${S.map((x,i)=>`<button type="button" data-i="${i}">${x[0]}</button>`).join('')}</div>
<div class="ci" aria-live="polite"><h3></h3><p class="ln"></p><h4>מה מקבלים</h4><ul></ul><h4>מה צריך מכם</h4><p class="nd2"></p><a class="btn" href="#">רוצה הצעת מחיר</a></div>
<div class="cv"><button class="cp" type="button"><video muted loop playsinline preload="none"></video><span class="pl"></span></button><p class="ct"></p><div class="ce"></div></div>`;
const cvid=of.querySelector('video');let cOn=false;
function serve(){const x=S[sv],id=x[4][ex],v=V.find(k=>k[0]===id),w=wide.test(id)&&innerWidth>760,tall=wide.test(id)&&!w;
 of.querySelectorAll('.cl button').forEach((b,i)=>b.setAttribute('aria-pressed',i===sv));
 of.querySelector('h3').textContent=x[0];of.querySelector('.ln').textContent=x[1];of.querySelector('ul').innerHTML=x[2].map(t=>`<li>${t}</li>`).join('');of.querySelector('.nd2').textContent=x[3];
 of.querySelector('.ci .btn').href=WA+encodeURIComponent(`היי, ראיתי באתר את "${x[0]}" ואני רוצה הצעת מחיר לעסק שלי`);
 of.querySelector('.cp').classList.toggle('w',w);of.querySelector('.cp').setAttribute('aria-label',`צפייה עם סאונד: ${v[2]}`);of.querySelector('.ct').textContent=v[2];
 cvid.poster=w?`media/${id==='ad'?'ad-hd':id+'-w'}.webp`:`media/${id}.jpg`;cvid.src=`media/${id}-${w?(id==='ad'&&!small?'hd':'w'):'h'}.mp4?r=4`;if(id==='prodrive'||id==='mavrik'){cvid.poster=`media/${id}-s.webp`;cvid.src=`media/${id}-s.mp4`}if(tall){cvid.poster=`media/${id}-c.webp?r=4`;cvid.src=`media/${id}-v.mp4?r=4`}if(cOn&&!calm)cvid.play().catch(()=>{});
 of.querySelector('.ce').innerHTML=x[4].map((k,i)=>`<button type="button" data-e="${i}" aria-pressed="${i===ex}" aria-label="דוגמה: ${V.find(q=>q[0]===k)[2]}"><img src="media/${k}-c.webp?r=4" alt="" loading="lazy"></button>`).join('')}
of.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i||b.dataset.e)fx('pick',.8);if(b.dataset.i){sv=+b.dataset.i;ex=0;serve();}else if(b.dataset.e){ex=+b.dataset.e;serve();of.querySelectorAll('.ce button')[ex].focus({preventScroll:true})}else play(S[sv][4][ex])};
new IntersectionObserver(([e])=>{cOn=e.isIntersecting;cOn&&!calm?cvid.play().catch(()=>{}):cvid.pause()}).observe(of);serve();
filmer.observe($('.scr video'));$$('.of video').forEach(v=>filmer.observe(v));
/* whatsapp in, finished ad out: one short story that keeps replaying while it is on screen */
{const F=$('#flow'),ph2=$('.wphone'),outs=$('.outs'),vd=$('#exv'),M=n=>F.querySelector('.k'+n),st=F.querySelector('[data-st]'),ty=F.querySelector('[data-type]'),pc=F.querySelector('[data-pc]'),
 TXT='שטיפת רכב ידנית במעלות. אפשר לעשות מזה פרסומת?';let heard=0,run=0,inA=false,inB=false,last=0,made=false;
 const wait=ms=>new Promise(r=>setTimeout(r,ms)),show=n=>{M(n).classList.add('v');if(heard<1&&n<5)fx('pop')},p=v=>{outs.style.setProperty('--p',v);pc.textContent=Math.round(v*100)+'%'};
 const wipe2=(ms,id)=>new Promise(r=>{const t0=performance.now();F.classList.add('cook');if(heard<1)fx('sweep');try{vd.currentTime=0}catch(e){}const f=n=>{if(id!==run)return r();const k=Math.min(1,(n-t0)/ms);p(k<.5?2*k*k:1-2*(1-k)**2);k<1?requestAnimationFrame(f):(F.classList.remove('cook'),heard++<1&&id===run&&fx('done'),r())};requestAnimationFrame(f)});
 async function chat(id){const ok=()=>id===run;F.querySelectorAll('.m').forEach(m=>m.classList.remove('v'));ph2.classList.remove('seen');F.classList.remove('fly');st.textContent='מחובר';ty.textContent='';
  await wait(350);if(!ok())return;show(1);await wait(650);if(!ok())return;for(let i=0;i<=TXT.length;i+=2){ty.textContent=TXT.slice(Math.max(0,i-30),i);await wait(24);if(!ok())return}ty.textContent='';show(2);await wait(500);if(!ok())return;show(3);await wait(500);if(!ok())return;ph2.classList.add('seen');st.textContent='מקלידים…';await wait(650);if(!ok())return;show(4);st.textContent='מחובר';F.classList.add('fly')}
 async function story(){const id=++run;if(calm){F.querySelectorAll('.m').forEach(m=>m.classList.add('v'));F.classList.add('fly');p(1);return}
  p(made&&!inA?1:0);if(!inA||small)await(inA?chat(id):0);else await chat(id);if(id!==run)return;if(!small||inB){await wait(250);if(id!==run)return;if(!(made&&small))await wipe2(1900,id);made=true}if(id!==run)return;show(5);await wait(9000);if(id===run&&(inA||inB)&&!dlg.open)story()}
 const wake=()=>{const on=inA||inB;if(on){if(!calm)vd.play().catch(()=>{});}else{vd.pause();run++}};
 new IntersectionObserver(([e])=>{const o=e.isIntersecting,was=inA||inB;inA=o;if(!was&&o)wake();if(o)story();else if(!inB)wake()},{threshold:.3}).observe(ph2);
 new IntersectionObserver(([e])=>{const o=e.isIntersecting,was=inA||inB;inB=o;if(!was&&o)wake();if(o&&small&&!made&&!calm){made=true;p(0);const id=run;wipe2(1900,id).then(()=>p(1))}else if(!o&&!inA)wake()},{threshold:.35}).observe(outs);p(0)}

/* the creation machine: trade, name, look and photos drive one live edit (drawn by ad.js) */
const T={
 'מסעדת שף':['chef','ערב שמתחיל בצלחת','דיוק','טעם','כל מנה מספרת סיפור','הזמינו שולחן','מסעדת נור','luxe'],
 'נדל״ן':['home','הבית הבא שלכם','אור','מרחב','להיכנס ולהתאהב','תאמו ביקור','בית בגליל','luxe'],
 'עיצוב שיער':['salon','הגיע הזמן למראה חדש','צבע','תנועה','השיער שתמיד רציתם','קבעו תור','סטודיו נועם','luxe'],
 'תכשיטים':['jewel','רגע שנשאר לתמיד','ברק','נצח','תכשיט אחד, סיפור שלם','תאמו פגישה','תכשיטי אלמוג','luxe'],
 'רכב':['car','הרכב הבא שלכם','עוצמה','שליטה','נסיעה אחת ותבינו למה','תאמו נסיעה','אוטו פרימיום','film'],
 'אירועים':['event','הלילה שלא תשכחו','אור','רגש','האירוע שלכם, בדיוק כמו שחלמתם','בדקו תאריך','גן האלונים','luxe'],
 'נופש':['villa','החופשה מחכה לכם','שקט','מים','חופשה שלא רוצים לחזור ממנה','בדקו תאריך','וילה כרמים','luxe'],
 'קליניקה':['clinic','רגע אחד בשבילכם','טיפול','רוגע','מתמסרים לידיים טובות','קבעו טיפול','קליניקת אור','luxe'],
 'אופנה':['shop','הקולקציה החדשה כאן','למדוד','להתאהב','מצאנו לכם בדיוק את זה','בואו לראות','בוטיק מאיה','luxe'],
 'בית קפה':['cafe','הבוקר מתחיל כאן','קפה','אהבה','שומרים לכם כיסא','קפצו לבקר','קפה בוקר','luxe'],
 'קונדיטוריה':['cake','מתוק ברמה אחרת','קרם','אהבה','העוגה שכולם יצלמו','הזמינו עוגה','קונדיטוריה לביא','luxe'],
 'פרחים':['flowers','להגיד את זה בפרחים','צבע','רוך','זר שנעשה רק בשבילכם','הזמינו זר','פרחי השדה','luxe'],
 'אוכל':['food','הערב אוכלים טוב','אש','טעם','מהמטבח ישר לצלחת','הזמינו עכשיו','המטבח של רון','film'],
 'ברבר':['hair','הגיע הזמן להתחדש','דיוק','סגנון','יוצאים מכאן אחרים','קבעו תור','הברבר','film'],
 'מוסך':['garage','משהו רועש במנוע?','מאבחנים','מתקנים','חוזרים לכביש בראש שקט','קבעו תור','מוסך הגליל','film'],
 'בנייה':['build','בונים את זה נכון','חוזק','דיוק','מהיסודות ועד הפרט האחרון','בקשו הצעה','אבן ובית','film'],
 'כושר':['gym','עוד חזרה אחת','כוח','התמדה','הגרסה החזקה שלכם מתחילה כאן','בואו לאימון','כוח הצפון','film'],
 'שירותים':['office','ההחלטה הנכונה','ניסיון','אמון','מישהו חזק לצידכם','דברו איתנו','משרד לוי','film'],
 'סלולר':['tech','נשבר? יש תקווה','אבחון','תיקון','חוזרים להיות מחובר','שלחו הודעה','מעבדת הצפון','film'],
 'חיות':['pets','היום הוא מתפנק','רכות','טיפוח','חוזרים הביתה מאושרים','קבעו תור','חברים על ארבע','film'],
 'תחום אחר':['any','הגיע הזמן שיכירו אתכם','סיפור','רגש','העסק שלכם, כמו בסרט','דברו איתנו','העסק שלכם','film']
};
const AD=window.AD,C={name:'',kind:'מסעדת שף',look:''},mine=[];let touched=false,tryOn=false,near=false,lit=-1;
$('#kinds').innerHTML=Object.keys(T).map(k=>`<button type="button" data-t="${k}"><i></i><span>${k}</span></button>`).join('');
const shots=$('#shots'),cap=$('#say'),LN=[];shots.innerHTML='<button type="button"><i></i><s><u></u></s></button>'.repeat(5);
function draft(){
  const t=T[C.kind],own=C.name.trim(),look=C.look||t[7];
  $$('#kinds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===C.kind));$$('#looks button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===look));
  const l=$$('#looks button').find(b=>b.dataset.l===look).textContent,n=own||t[6];
  $('#send').href=WA+encodeURIComponent(`היי, ${own?`העסק שלי: ${own} (${C.kind})`:`יש לי עסק בתחום: ${C.kind}`}.\nראיתי באתר הדגמה בסגנון ${l} ואני רוצה סרטון כזה לעסק שלי. כמה זה עולה?`);
  [t[1],t[2],t[3],t[4],n].forEach((x,i)=>{LN[i]=x;shots.children[i].setAttribute('aria-label',`סצנה ${i+1} מתוך 5: ${x}`)});if(lit>=0)cap.textContent=LN[lit];
  if(near)[...shots.children].forEach((q,i)=>{const b=q.firstChild;const m=i>0&&i<4&&mine.length?mine[(i-1)%mine.length].url:'';b.style.backgroundImage=`url(${m||`media/s-${t[0]}.webp?r=1`})`;b.style.backgroundSize=m?'cover':'500% auto';b.style.backgroundPosition=m?'50% 50%':`${i*25}% 50%`});
  AD.set({name:n,look,copy:{hook:t[1],words:[t[2],t[3]],tag:t[4],cta:t[5]}});if(near&&AD.state.kind!==t[0])AD.set({kind:t[0]});
}
$('#biz').oninput=e=>{touched=true;C.name=e.target.value;fx('tick',.45);draft();if(AD.time()<6.5)AD.seek(6.9)};
$('#kinds').onclick=e=>{const b=e.target.closest('button');if(b){touched=true;C.kind=b.dataset.t;fx('pick');draft();}};
{const K=$('#kinds'),D=$('#kd'),n=Math.ceil(K.children.length/6);D.innerHTML='<b></b>'.repeat(n);let q=0;const f=()=>{q=0;const m=K.scrollWidth-K.clientWidth;const i=m>4?Math.round(Math.abs(K.scrollLeft)/m*(n-1)):0;[...D.children].forEach((b,x)=>b.classList.toggle('on',x===i))};K.addEventListener('scroll',()=>q||(q=requestAnimationFrame(f)),{passive:true});f()}
$('#kinds').addEventListener('pointerover',e=>{const b=e.target.closest('button');b&&e.pointerType==='mouse'&&AD.warm(T[b.dataset.t][0])});
$('#looks').onclick=e=>{const b=e.target.closest('button');if(b){touched=true;C.look=b.dataset.l;fx('whoosh');draft();AD.seek(0)}};
$('#pics').onchange=async e=>{touched=true;const f=[...e.target.files].slice(0,3);if(!f.length)return;mine.splice(0).forEach(m=>URL.revokeObjectURL(m.url));
  for(const x of f){try{const im=new Image();const url=im.src=URL.createObjectURL(x);await im.decode();const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=im.naturalWidth*k;c.height=im.naturalHeight*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);mine.push({url,c})}catch(err){}}
  $('#upt').textContent=mine.length?(mine.length===1?'התמונה שלכם בסרטון':`${mine.length} תמונות שלכם בסרטון`):'התמונה לא נפתחה, נסו תמונה אחרת';$('#ups').textContent=mine.length?'לחצו כדי להחליף תמונות':'מתאימות תמונות רגילות מהגלריה';$('#upp').innerHTML=mine.map(m=>`<img src="${m.url}" alt="">`).join('');$('.up').classList.toggle('has',!!mine.length);if(mine.length)setTimeout(()=>{const g=$('#try .gap').getBoundingClientRect();if(innerWidth<761)scrollTo({top:scrollY+g.top-126,behavior:calm?'auto':'smooth'});AD.run(true);AD.seek(2.2);if(calm)rest()},900);AD.set({photos:mine.map(m=>m.c)});draft();if(mine.length)fx('done');AD.seek(2.2)};
/* five scenes: a press shows that scene on the phone, the bar under it runs with the picture */
const spot=t=>{let i=0;while(i<4&&t>=AD.CUT[i+1])i++;return[i,(t-AD.CUT[i])/(AD.CUT[i+1]-AD.CUT[i])]};
shots.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;touched=true;AD.run(true);AD.seek(AD.CUT[[...shots.children].indexOf(b)]+.02);if(calm)rest();
  const g=$('#try .gap').getBoundingClientRect();if(innerWidth<761&&(g.top<60||g.bottom>innerHeight))scrollTo({top:scrollY+g.top-126,behavior:calm?'auto':'smooth'})});
let was=0,rt=0,rounds=0;/* with motion switched off the demo shows a still scene, and moves only on request */const rest=()=>{clearTimeout(rt);rt=setTimeout(()=>big.open||AD.run(false),1600)};const big=$('#big'),solo=$('#solo');solo.width=AD.canvas.width;solo.height=AD.canvas.height;
function reelLoop(now){if(!tryOn&&!big.open)return;requestAnimationFrame(reelLoop);const t=AD.time(),[i,x]=spot(t);if(i!==lit){lit=i;[...shots.children].forEach((b,k)=>{b.classList.toggle('on',k===i);k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');b.querySelector('u').style.transform=`scaleX(${k<i?1:0})`});cap.textContent=LN[i]}shots.children[i].querySelector('u').style.transform=`scaleX(${x.toFixed(3)})`;
  if(document.body.classList.contains('no3d')||big.open){if(AD.draw(now)&&!big.open)solo.getContext('2d').drawImage(AD.canvas,0,0)}
  /* until someone takes over, every round shows another trade */
  if(t<was-4&&!touched&&!big.open&&rounds<3){rounds++;const k=Object.keys(T);C.kind=k[(k.indexOf(C.kind)+1)%k.length];draft()}was=t}
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!near){near=true;$$('#kinds i').forEach((x,i)=>x.style.backgroundImage=`url(media/k-${Object.values(T)[i][0]}.webp?r=1)`);draft()}},{rootMargin:'450px'}).observe($('#try'));
new IntersectionObserver(([e])=>{const o=e.isIntersecting;if(o&&!tryOn){tryOn=true;requestAnimationFrame(reelLoop)}tryOn=o;AD.run(o||big.open);if(calm&&o)rest()}).observe($('#try'));
AD.state.onswap=()=>{was=0;const k=Object.keys(T);if(!(navigator.connection&&navigator.connection.saveData))AD.warm(T[k[(k.indexOf(C.kind)+1)%k.length]][0])};
$('#bigb').onclick=()=>{fx('boom',.7);big.prepend(AD.canvas);big.showModal();AD.seek(0);AD.run(true);if(!tryOn)requestAnimationFrame(reelLoop)};
big.querySelector('button').onclick=()=>big.close();big.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();big.querySelector('button').focus()}});big.onclick=e=>{if(e.target===big||e.target===AD.canvas)big.close()};big.addEventListener('close',()=>{AD.canvas.remove();AD.run(tryOn)});
draft();
const nav=$('#nav'),bar=()=>nav.classList.toggle('on',scrollY>innerHeight*.5);addEventListener('scroll',bar,{passive:true});bar();

/* background music: on by default at every visit, muting lasts for that visit. Starts at once where the browser allows, else on the first click or tap, steps aside for any clip with sound */
const mb=$('#mus');const LOOP=79.9400,vs=$('#vol');let ac,mg,fxB=null,fxG=null,fxAt=0,mOn=true,loud=false;try{localStorage.removeItem('klip-music');mOn=sessionStorage.getItem('klip-music')!=='off';const q=localStorage.getItem('klip-vol');if(q!==null&&+q>=5&&+q<=100)vs.value=q}catch(e){}
const FX={tick:[0,.37,.5],whoosh:[.49,1.02,.42],pick:[1.63,1.16,.5],boom:[2.91,3.4,.8],close:[6.43,.84,.5],pop:[7.39,.48,.45],sweep:[7.99,2.6,.34],done:[10.71,3.1,.42],air:[13.93,2,.3]};
fx=(k,v=1)=>{if(!fxB||!mOn||ac.state!=='running'||document.hidden||(full&&!full.paused&&k!=='boom'))return;const n=performance.now();if(n-fxAt<70)return;fxAt=n;const q=FX[k],s=ac.createBufferSource(),g=ac.createGain();s.buffer=fxB;g.gain.value=q[2]*v*Math.pow(vs.value/100,1.2);s.connect(g);g.connect(fxG);s.start(0,q[0],q[1])};
const mShow=()=>{const p=!!mOn;const live=p&&!!ac&&ac.state==='running';mb.classList.toggle('live',live);mb.setAttribute('aria-label',live?'השתקה, מוזיקת רקע':'הפעלה, מוזיקת רקע');mb.title=live?'לחצו להשתקה':'לחצו להפעלה';mb.querySelector('.lb').innerHTML=live?'<s>השתקה</s>':'<s>הפעלה</s>'};
const paint=()=>vs.style.setProperty('--v',(mOn?vs.value:0)+'%'),lvl=()=>.95*Math.pow(vs.value/100,1.6);paint();
const mSet=()=>{if(!ac)return;const go=mOn&&!dlg.open&&hv.muted&&$('#mvv').muted&&!document.hidden,n=ac.currentTime;mg.gain.cancelScheduledValues(n);mg.gain.setTargetAtTime(go?lvl():0,n,go?(loud?.05:.7):.12);loud=true;if(go){mLoad();ac.resume()}};
let mGot=0;function mLoad(){if(mGot||!ac)return;mGot=1;fetch('media/klip-music.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n))).then(b=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=Math.min(b.duration,LOOP);s.connect(mg);s.start();mSet()}).catch(()=>{mGot=0});}
function mStart(){if(ac)return;const X=window.AudioContext||window.webkitAudioContext;if(!X)return;ac=new X();ac.addEventListener('statechange',()=>{mShow();mSet()});mg=ac.createGain();mg.gain.value=0;mg.connect(ac.destination);fxG=ac.createGain();fxG.connect(ac.destination);fetch('media/fx.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n))).then(b=>fxB=b).catch(()=>{});
mLoad();mShow()}
const first=e=>{if(!mOn||mb.parentNode.contains(e.target))return;mStart();if(!ac)return;if(ac.state==='running'||e.type!=='pointerdown')EV.forEach(x=>removeEventListener(x,first,true));ac.resume().catch(()=>{});setTimeout(mSet,60)},EV=['pointerdown','pointerup','touchend','click','keydown'];
EV.forEach(x=>addEventListener(x,first,true));
const early=()=>{if(!mOn||ac)return;mStart();ac&&ac.resume().catch(()=>{})};document.readyState==='complete'?early():addEventListener('load',early);
mb.onclick=()=>{if(!ac||ac.state!=='running'){mOn=true;mStart();ac&&ac.resume().catch(()=>{})}else mOn=!mOn;try{sessionStorage.setItem('klip-music',mOn?'on':'off')}catch(e){}if(mOn&&+vs.value<5)vs.value=60;paint();mShow();mSet()};
vs.oninput=()=>{mOn=+vs.value>0;if(mOn){mStart();ac&&ac.resume().catch(()=>{})}try{localStorage.setItem('klip-vol',vs.value);sessionStorage.setItem('klip-music',mOn?'on':'off')}catch(e){}paint();mShow();mSet()};
document.addEventListener('visibilitychange',mSet);dlg.addEventListener('close',mSet);hv.addEventListener('volumechange',mSet);full.addEventListener('play',mSet);mShow();
const landAt=t=>Math.round(t.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(t).scrollMarginTop)||0));
const veil=$('#veil');$$('a[href^="#"]').forEach(l=>l.addEventListener('click',e=>{const t=$(l.getAttribute('href'));if(!t)return;e.preventDefault();
 const y='top' in l.dataset?0:landAt(t),far=Math.abs(y-scrollY)>innerHeight*1.4;
 if(!far||calm)return scrollTo({top:y,behavior:calm?'auto':'smooth'});
 veil.classList.add('on');setTimeout(()=>{scrollTo({top:y,behavior:'instant'});setTimeout(()=>{scrollTo({top:'top' in l.dataset?0:landAt(t),behavior:'instant'});veil.classList.remove('on')},300)},230)}));

/* section menu: follows the page, swipes by finger with a soft tick, and lights the place you are in */
{const box=$('#tabs .menurow'),A=[...box.querySelectorAll('a')],ink=box.querySelector('.ink'),secs=A.map(l=>$(l.getAttribute('href'))),top=$$('#nav .lk a');let on=-1,mid=-1,own=-1e9,q=0,lockTo=-1,lockT=0;
 const flat=()=>calm||window.STILL||document.documentElement.classList.contains('still');
 const bend=()=>{q=0;if(!box.clientWidth)return;const c=box.scrollLeft+box.clientWidth/2;let b=0,bd=1e9;A.forEach((l,i)=>{const d=l.offsetLeft+l.offsetWidth/2-c,t=Math.max(-1,Math.min(1,d/(box.clientWidth*.56))),m=Math.abs(d);if(m<bd){bd=m;b=i}l._t=flat()?'':` rotateY(${(-t*34).toFixed(1)}deg) scale(${(1-Math.abs(t)*.1).toFixed(3)})`;l.style.transform=l._t});
  if(b!==mid){mid=b;if(performance.now()-own<1400)fx('tick',.4)}};
 const put=()=>{const l=A[on];if(!l||!l.offsetWidth)return;ink.style.width=l.offsetWidth+'px';ink.style.transform=`translateX(${l.offsetLeft}px)`};
 const set=i=>{if(i===on)return;on=i;A.forEach((l,x)=>{l.classList.toggle('on',x===i);x===i?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')});const id=A[i].getAttribute('href');top.forEach(l=>l.classList.toggle('on',l.getAttribute('href')===id));put();ink.classList.remove('go');void ink.offsetWidth;ink.classList.add('go');
  if(performance.now()-own>1600&&box.clientWidth)box.scrollTo({left:A[i].offsetLeft+A[i].offsetWidth/2-box.clientWidth/2,behavior:flat()?'auto':'smooth'})};
 const spy=()=>{if(performance.now()<lockT)return;const y=innerHeight*.45;let i=0;secs.forEach((s,x)=>{if(s.getBoundingClientRect().top<=y)i=x});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)i=A.length-1;set(i)};
 box.addEventListener('scroll',()=>q||(q=requestAnimationFrame(bend)),{passive:true});['touchstart','touchmove','wheel'].forEach(x=>box.addEventListener(x,()=>own=performance.now(),{passive:true}));
 box.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();box.scrollLeft-=e.deltaY}},{passive:false});
 A.forEach((l,i)=>l.addEventListener('click',()=>{own=-1e9;lockT=performance.now()+1100;set(i);l.classList.remove('hit');void l.offsetWidth;l.classList.add('hit');setTimeout(spy,1150)}));
 addEventListener('scroll',spy,{passive:true});const re=()=>{put();bend();spy()};addEventListener('resize',re);document.fonts&&document.fonts.ready.then(re);re()}
/* questions: subject on one side, answers beside it */
{const G=$$('.qp .fg'),N=$('.qn');N.innerHTML=G.map((g,i)=>`<button type="button" data-g="${i}">${g.querySelector('h3').textContent}</button>`).join('');const pick=i=>{G.forEach((g,x)=>g.classList.toggle('on',x===i));$$('.qp details[open]').forEach(d=>d.open=false);N.querySelectorAll('button').forEach((b,x)=>b.setAttribute('aria-pressed',x===i))};pick(0);N.onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.g)}}
/* accessibility menu, remembered on this device */
{const d=$('#ad2'),c=document.documentElement.classList,o=window.A11Y||{},save=()=>{try{localStorage.setItem('klip-a11y',JSON.stringify(o))}catch(e){}},
show=()=>d.querySelectorAll('[data-s]').forEach(b=>{const k=b.dataset.s;if(k==='reset')return;b.setAttribute('aria-pressed',!!o[k]);if(k==='size')b.textContent=o.size?`הגדלת טקסט ${o.size}`:'הגדלת טקסט'});
$('#ab').onclick=()=>{show();d.showModal()};d.querySelector('[data-close]').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)return d.close();const k=e.target.dataset&&e.target.dataset.s;if(!k)return;
 const was=!!o.still;if(k==='reset')Object.keys(o).forEach(x=>delete o[x]);else if(k==='size')o.size=((o.size||0)+1)%3;else o[k]=!o[k];save();
 ['hc','links','space','still'].forEach(x=>c.toggle('a-'+x,!!o[x]));c.remove('a-size1','a-size2');if(o.size)c.add('a-size'+o.size);show();dispatchEvent(new Event('resize'));if(!!o.still!==was)location.reload()})}

/* quiet touches: a soft rush of air the first time a section opens, a glass tick on buttons and questions */
{const met=new Set(),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!met.has(e.target)){met.add(e.target);fx('air')}}),{threshold:.35});$$('main>section:not(#work)').forEach(x=>io.observe(x));
document.addEventListener('click',e=>{const b=e.target.closest('a,summary,button');if(b&&!b.closest('#kinds,#looks,#of,#rail,.o1,.sc,.scr')&&!b.matches('#watch,#bigb,[data-film],[data-ad],#shut,#mus'))fx(b.matches('nav a,#tabs a')?'whoosh':'tick')})}
/* the music video clip: loops quietly, the button turns its sound on and the site music steps aside */
{const v=$('#mvv'),b=$('#mvs');const set=on=>{v.muted=!on;b.setAttribute('aria-pressed',on);b.textContent=on?'השתקה':'שמעו את הקטע';mSet()};
b.onclick=()=>{const on=v.muted;if(on){v.currentTime=0;v.play().catch(()=>{})}set(on)};
new IntersectionObserver(([e])=>{clearTimeout(v.t);if(e.isIntersecting){if(!calm)v.t=setTimeout(()=>v.play().catch(()=>{}),v.currentTime?0:2800)}else{v.pause();if(!v.muted)set(false)}},{threshold:.25}).observe(v);
dlg.addEventListener('close',()=>{const r=v.getBoundingClientRect();if(!calm&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})})}
}
