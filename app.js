{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const WA='https://wa.me/972504228878?text=';
$$('[data-wa]').forEach(a=>a.href=WA+encodeURIComponent('היי, ראיתי את האתר ואני רוצה פרסומת לעסק שלי. אלה החומרים שיש לי:'));
const hv=$('#flat'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=innerWidth<760,wide=/^(ad|eduday)$/;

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
 ['eduday','client','יום בחיי מחנך','סרט אנימציה לעיריית מעלות־תרשיחא.'],
 ['gaming','shop','מחשב גיימינג','השקת מוצר עם אווטאר וגרפיקה.'],
 ['pov','shop','הטלפון מדבר','מכשיר שבור מספר את הסיפור מנקודת המבט שלו.'],
 ['notme','shop','זה לא באמת אני','האווטאר מציג את עצמו ואת המעבדה.']
];
const K=[['','הכול'],['client','לקוחות'],['shop','אפדוס']];
const rail=$('#rail'),dlg=$('#dlg');
rail.innerHTML=V.map(v=>`<button class="card${/^(ad|eduday)$/.test(v[0])?" wide":""}" type="button" data-k="${v[1]}" data-play="${v[0]}" aria-label="${v[2]}"><i><picture>${/^(ad|eduday)$/.test(v[0])?`<source media="(min-width:1000px)" srcset="media/${v[0]}-w.webp">`:""}<img src="media/${v[0]}-c.webp" alt="" decoding="async"></picture><s></s></i><em>${v[2]}</em></button>`).join('');
$('#chips').innerHTML=K.map((k,i)=>`<button type="button" data-f="${k[0]}" aria-pressed="${!i}">${k[1]}</button>`).join('');
const cards=$$('.card'); let cur=null, seen=false, tick=0;
const vis=()=>cards.filter(c=>!c.hidden);
let fan=matchMedia('(prefers-reduced-motion:reduce)').matches?1:0;
function preview(c){
  cards.forEach(o=>{const v=o.querySelector('video'); if(v&&o!==c){v.pause();v.remove()}});
  if(calm||!c||!seen||c.querySelector('video'))return;
  const v=document.createElement('video');
  v.muted=true;v.loop=true;v.playsInline=true;v.style.opacity=0;const n=c.dataset.play;v.src=`media/${n}-${wide.test(n)?(c.offsetWidth>c.offsetHeight?'w':'v'):c.offsetWidth>330?'h':'p'}.mp4?r=2`;
  v.onplaying=()=>v.style.opacity=1; c.firstChild.insertBefore(v,c.querySelector('s')); v.play().catch(()=>{});
}
const ask=()=>tick||(tick=requestAnimationFrame(lay));
let vel=0,lastL=null,lastT=0;
function lay(now=performance.now()){
  tick=0;{const x=rail.scrollLeft,dt=Math.max(8,now-lastT);if(lastL!==null&&dt<120)vel+=(Math.max(-1,Math.min(1,(x-lastL)/dt/2.2))-vel)*.22;else vel=0;lastL=x;lastT=now;if(Math.abs(vel)>.004)ask();else vel=0} const m=rail.getBoundingClientRect(), cx=m.width/2+rail.scrollLeft; let best=null,bd=1e9;
  for(const c of vis()){
    const D=c.offsetLeft+c.offsetWidth/2-cx,d=D/c.offsetWidth;
    const q=Math.abs(d)*c.offsetWidth;if(q<bd){bd=q;best=c}
    const a=Math.min(Math.abs(d),4), s=Math.sign(d), t=Math.min(a,1);
    c.firstChild.style.transform=`translateX(${-s*Math.max(0,a-.6)*24-d*100*(1-fan)}%) translateZ(${-t*170-a*70-(1-fan)*500}px) rotateY(${s*t*-40-(1-fan)*s*50+vel*26}deg) rotateZ(${vel*-3.2}deg) scale(${1-Math.abs(vel)*.07})`;
    c.style.zIndex=20-Math.round(a*4); c.querySelector('s').style.opacity=a>.5?Math.min(a,3)*.2:0;
  }
  if(best!==cur){cur=best;cards.forEach(c=>c.classList.toggle('on',c===best));const v=V.find(x=>x[0]===cur.dataset.play);$('#nt').textContent=v[2];$('#nd').textContent=v[3];clearTimeout(lay.t);lay.t=setTimeout(()=>preview(cur),180)}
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
{const bar=$('#work .bar'),STEP=5200;let left=STEP+1500,last=performance.now(),dir=1,held=false;
const hold=()=>{left=14000};['pointerdown','keydown'].forEach(x=>$('#work').addEventListener(x,hold,{passive:true}));
rail.addEventListener('pointerenter',e=>{held=e.pointerType==='mouse'});rail.addEventListener('pointerleave',()=>held=false);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{const n=performance.now(),dt=Math.min(300,n-last);last=n;if(stop||!seen||held||document.hidden||$('#dlg').open)return;left-=dt;bar.style.setProperty('--p',Math.max(0,Math.min(1,1-left/STEP)).toFixed(3));
 if(left<=0){const l=vis(),i=l.indexOf(cur);if(!l[i+dir])dir=-dir;if(l[i+dir]){say.setAttribute('aria-live','off');go(l[i+dir])}left=STEP}},100)}

/* player */
const full=$('#full');
const reel=on=>{const f=on?'media/hero.mp4':'media/mix.mp4?r=2';if(!hv.src.endsWith(f)){hv.src=f;hv.load()}};
const quiet=()=>{if(!hv.muted){hv.muted=true;reel(false);hv.play().catch(()=>{})}$('#snd span').textContent='שמעו את האווטאר'};
function play(id){quiet();full.poster=`media/${id}.jpg`;dlg.classList.add('wait');full.src=`media/${id}${id==='ad'&&small?'-m':''}.mp4?r=2`;dlg.showModal();$$('video').forEach(v=>v!==full&&v!==cv&&v!==hv&&v.pause());full.play().catch(()=>{})}
dlg.addEventListener('close',()=>{const seenNow=v=>{const r=v.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};$$('.film video,.tile video,.card video,.scr video,#exv').forEach(v=>!calm&&seenNow(v)&&v.play().catch(()=>{}));full.pause();full.removeAttribute('src');full.load()});
full.addEventListener('playing',()=>dlg.classList.remove('wait'));full.addEventListener('waiting',()=>dlg.classList.add('wait'));full.addEventListener('error',()=>dlg.classList.remove('wait'));
$('#shut').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
rail.addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;c===cur?play(c.dataset.play):go(c)});
$('#watch').onclick=()=>cur&&play(cur.dataset.play);
$$('[data-ad]').forEach(b=>b.onclick=()=>play('ad'));
$('.ex button').onclick=()=>play('mavrik');
$$('.film').forEach(f=>{f.onclick=()=>play(f.dataset.play);const i=f.querySelector('i');
  f.onpointermove=e=>{if(e.pointerType==='touch')return;const r=f.getBoundingClientRect();i.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*10}deg)`};
  f.onpointerleave=()=>i.style.transform=''});
const filmer=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()));$$('.film video').forEach(v=>filmer.observe(v));

/* hero voice */
hv.muted=true;new IntersectionObserver(([e])=>{if(e.isIntersecting)hv.play().catch(()=>{});else{quiet();hv.pause()}},{rootMargin:'-2px'}).observe($('#stage'));document.addEventListener('visibilitychange',()=>document.hidden&&quiet());
$('#snd').onclick=()=>{if(hv.muted){reel(true);hv.currentTime=0;hv.muted=false}else{hv.muted=true;reel(false)}hv.play().catch(()=>{});$('#snd span').textContent=hv.muted?'שמעו את האווטאר':'השתקה'};

/* before and after: one file holds both halves, so they can never drift apart */
const cmp=$('#cmp'),cv=$('#cv'),cut=$('#cut'),bar2=$('#bar'),g=cmp.querySelector('canvas').getContext('2d'),still=new Image();still.src='media/cmp.jpg?r=2';
let cmpOn=false,at=38,auto=true;
cut.oninput=()=>{auto=false;at=+cut.value};
{let x=0,y=0,on=0;cut.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;on=e.pointerType==='mouse'?2:1;if(on===1)e.preventDefault()});const mv=e=>{if(!on)return;const dx=e.clientX-x,dy=e.clientY-y;if(on===1){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy))return;on=2;cut.setPointerCapture(e.pointerId)}const r=cmp.getBoundingClientRect();auto=false;at=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100));cut.value=at};cut.addEventListener('pointermove',mv);['pointerup','pointercancel'].forEach(n=>cut.addEventListener(n,()=>on=0))}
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
 ['prodrive','prodrive','פרסומת למוצר או למבצע','מחיר, יתרון ודרך ליצור קשר.'],
 ['gaming','gaming','השקת מוצר','מציגים את המוצר מכל זווית.'],
 ['miwho','miwho','סרטון תדמית','מי אתם ולמה לבחור בכם.'],
 ['city','city','סצנות AI','עולמות שאי אפשר לצלם.'],
 ['theft','notme','אווטאר בקול שלכם','מצטלמים פעם אחת, וממשיכים מטקסט.'],
 ['eduday','eduday','סרטי אנימציה ואירועים','סיפור שלם, מהרעיון ועד העריכה.']
].map(o=>`<button class="tile" type="button" data-open="${o[1]}"><video src="media/${o[0]}-${o[0]==='eduday'?(small?'v':'w'):'h'}.mp4?r=2" poster="media/${o[0]}-${o[0]==='eduday'&&!small?'w':'c'}.webp" muted loop playsinline preload="none"></video><span class="pl"></span><div><h3>${o[2]}</h3><p>${o[3]}</p></div></button>`).join('');
$$('.tile').forEach(t=>{t.onclick=()=>play(t.dataset.open);t.onpointermove=e=>{if(e.pointerType==='touch')return;const r=t.getBoundingClientRect();t.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*8}deg)`};t.onpointerleave=()=>t.style.transform='';filmer.observe(t.querySelector('video'))});filmer.observe($('#exv'));filmer.observe($('.scr video'));
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){$('#flow').classList.add('go');o.disconnect()}}),{rootMargin:'0px 0px -12% 0px'}).observe($('#flow .chat'));

/* the creation machine: trade, name, look and photos drive one live edit (drawn by ad.js) */
const T={
 'מסעדת שף':['chef','ערב שמתחיל בצלחת','דיוק','טעם','כל מנה מספרת סיפור','הזמינו שולחן','מסעדת נור','luxe'],
 'נדל״ן':['home','הבית הבא שלכם','אור','מרחב','להיכנס ולהתאהב','תאמו ביקור','בית בגליל','luxe'],
 'עיצוב שיער':['salon','יום חדש. מראה חדש.','צבע','תנועה','השיער שתמיד רציתם','קבעו תור','סטודיו נועם','luxe'],
 'תכשיטים':['jewel','רגע שנשאר לתמיד','ברק','נצח','תכשיט אחד, סיפור שלם','תאמו פגישה','תכשיטי אלמוג','luxe'],
 'רכב':['car','הרכב הבא שלכם','עוצמה','שליטה','מתיישבים, ומבינים','תאמו נסיעה','אוטו פרימיום','film'],
 'אירועים':['event','הלילה שלא תשכחו','אור','רגש','האירוע שלכם, בדיוק כמו שחלמתם','בדקו תאריך','גן האלונים','luxe'],
 'נופש':['villa','החופשה מחכה לכם','שקט','מים','להגיע, לנשום, להישאר','בדקו תאריך','וילה כרמים','luxe'],
 'קליניקה':['clinic','רגע אחד בשבילכם','טיפול','רוגע','מתמסרים לידיים טובות','קבעו טיפול','קליניקת אור','luxe'],
 'אופנה':['shop','הקולקציה החדשה כאן','למדוד','להתאהב','מצאנו לכם בדיוק את זה','בואו לראות','בוטיק מאיה','luxe'],
 'בית קפה':['cafe','הבוקר מתחיל כאן','קפה','אהבה','שומרים לכם כיסא','קפצו לבקר','קפה בוקר','luxe'],
 'קונדיטוריה':['cake','מתוק ברמה אחרת','קרם','אהבה','העוגה שכולם יצלמו','הזמינו עוגה','קונדיטוריה לביא','luxe'],
 'פרחים':['flowers','להגיד את זה בפרחים','צבע','רוך','זר שנעשה רק בשבילכם','הזמינו זר','פרחי השדה','luxe'],
 'אוכל':['food','הערב אוכלים טוב','אש','טעם','טרי, חם, עכשיו','הזמינו עכשיו','המטבח של רון','film'],
 'ברבר':['hair','הגיע הזמן להתחדש','דיוק','סגנון','יוצאים מכאן אחרים','קבעו תור','הברבר','film'],
 'מוסך':['garage','משהו רועש במנוע?','מאבחנים','מתקנים','חוזרים לכביש בראש שקט','קבעו תור','מוסך הגליל','film'],
 'בנייה':['build','בונים את זה נכון','חוזק','דיוק','מהיסודות ועד הפרט האחרון','בקשו הצעה','אבן ובית','film'],
 'כושר':['gym','עוד חזרה אחת','כוח','התמדה','הגרסה החזקה שלכם מתחילה כאן','בואו לאימון','כוח הצפון','film'],
 'שירותים':['office','ההחלטה הנכונה','ניסיון','אמון','מישהו חזק לצידכם','דברו איתנו','משרד לוי','film'],
 'סלולר':['tech','נשבר? יש תקווה','אבחון','תיקון','חוזרים להיות מחוברים','שלחו הודעה','מעבדת הצפון','film'],
 'חיות':['pets','היום הוא מתפנק','רכות','טיפוח','חוזרים הביתה מאושרים','קבעו תור','חברים על ארבע','film'],
 'תחום אחר':['any','הגיע הזמן שיכירו אתכם','סיפור','רגש','העסק שלכם, כמו בסרט','דברו איתנו','העסק שלכם','film']
};
const AD=window.AD,C={name:'',kind:'מסעדת שף',look:''},mine=[];let touched=false,tryOn=false,near=false;
$('#kinds').innerHTML=Object.keys(T).map(k=>`<button type="button" data-t="${k}"><i></i><span>${k}</span></button>`).join('');
$('#wave').innerHTML=Array.from({length:72},(_,i)=>`<u style="--h:${Math.round(18+64*Math.abs(Math.sin(i*.9)*Math.cos(i*.23))+(i%8?0:14))}%"></u>`).join('');
const shots=$('#shots'),titles=$('#titles');shots.innerHTML=titles.innerHTML='<b></b>'.repeat(5);
function draft(){
  const t=T[C.kind],own=C.name.trim(),look=C.look||t[7];
  $$('#kinds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===C.kind));$$('#looks button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===look));
  const l=$$('#looks button').find(b=>b.dataset.l===look).textContent,n=own||t[6];
  $('#send').href=WA+encodeURIComponent(`היי, ${own?`העסק שלי: ${own} (${C.kind})`:`יש לי עסק בתחום: ${C.kind}`}.\nראיתי באתר הדגמה בסגנון ${l} ואני רוצה סרטון כזה לעסק שלי. כמה זה עולה?`);
  [...titles.children].forEach((b,i)=>b.textContent=[t[1],t[2],t[3],t[4],n][i]);
  if(near)[...shots.children].forEach((b,i)=>{const m=i>0&&i<4&&mine.length?mine[(i-1)%mine.length].url:'';b.style.backgroundImage=`url(${m||`media/t-${t[0]}.webp?r=2`})`;b.style.backgroundSize=m?'cover':'500% auto';b.style.backgroundPosition=m?'50% 50%':`${i*25}% 34%`});
  AD.set({name:n,look,copy:{hook:t[1],words:[t[2],t[3]],tag:t[4],cta:t[5]}});if(near&&AD.state.kind!==t[0])AD.set({kind:t[0]});
}
$('#biz').oninput=e=>{touched=true;C.name=e.target.value;draft();if(AD.time()<6.5)AD.seek(6.9)};
$('#kinds').onclick=e=>{const b=e.target.closest('button');if(b){touched=true;C.kind=b.dataset.t;draft();if(small)b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}};
$('#kinds').addEventListener('pointerover',e=>{const b=e.target.closest('button');b&&e.pointerType==='mouse'&&AD.warm(T[b.dataset.t][0])});
$('#looks').onclick=e=>{const b=e.target.closest('button');if(b){touched=true;C.look=b.dataset.l;draft();AD.seek(0)}};
$('#pics').onchange=async e=>{touched=true;const f=[...e.target.files].slice(0,3);if(!f.length)return;mine.splice(0).forEach(m=>URL.revokeObjectURL(m.url));
  for(const x of f){try{const im=new Image();const url=im.src=URL.createObjectURL(x);await im.decode();const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=im.naturalWidth*k;c.height=im.naturalHeight*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);mine.push({url,c})}catch(err){}}
  $('#upt').textContent=mine.length?(mine.length===1?'התמונה שלכם בסרטון':`${mine.length} תמונות שלכם בסרטון`):'לא הצלחנו לפתוח. נסו תמונה אחרת';AD.set({photos:mine.map(m=>m.c)});draft();AD.seek(2.2)};
/* timeline: follows the picture, and a press jumps there */
const tl=$('#tl'),ph=$('#ph'),spot=t=>{let i=0;while(i<4&&t>=AD.CUT[i+1])i++;const b=shots.children[i];return[i,b.offsetLeft+b.offsetWidth*(t-AD.CUT[i])/(AD.CUT[i+1]-AD.CUT[i])]};
tl.addEventListener('click',e=>{touched=true;const x=e.clientX-tl.getBoundingClientRect().left;for(let i=4;i>=0;i--){const b=shots.children[i];if(x>=b.offsetLeft||!i){AD.seek(AD.CUT[i]+Math.max(0,Math.min(.97,(x-b.offsetLeft)/b.offsetWidth))*(AD.CUT[i+1]-AD.CUT[i]));break}}});
let was=0,lit=-1;const big=$('#big'),solo=$('#solo');
function reelLoop(now){if(!tryOn&&!big.open)return;requestAnimationFrame(reelLoop);const t=AD.time(),[i,x]=spot(t);ph.style.transform=`translateX(${(x-10).toFixed(1)}px)`;if(i!==lit){lit=i;[...titles.children].forEach((b,k)=>b.classList.toggle('on',k===i))}
  if(document.body.classList.contains('no3d')||big.open){if(AD.draw(now)&&!big.open)solo.getContext('2d').drawImage(AD.canvas,0,0)}
  /* until someone takes over, every round shows another trade */
  if(t<was-4&&!touched&&!big.open){const k=Object.keys(T);C.kind=k[(k.indexOf(C.kind)+1)%k.length];draft()}was=t}
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!near){near=true;$$('#kinds i').forEach((x,i)=>x.style.backgroundImage=`url(media/t-${Object.values(T)[i][0]}.webp?r=2)`);draft()}},{rootMargin:'450px'}).observe($('#try'));
new IntersectionObserver(([e])=>{const o=e.isIntersecting;if(o&&!tryOn){tryOn=true;requestAnimationFrame(reelLoop)}tryOn=o;AD.run(o||big.open)}).observe($('#try'));
AD.state.onswap=()=>{was=0;const k=Object.keys(T);if(!(navigator.connection&&navigator.connection.saveData))AD.warm(T[k[(k.indexOf(C.kind)+1)%k.length]][0])};
$('#bigb').onclick=()=>{big.prepend(AD.canvas);big.showModal();AD.seek(0);AD.run(true);if(!tryOn)requestAnimationFrame(reelLoop)};
big.querySelector('button').onclick=()=>big.close();big.onclick=e=>{if(e.target===big||e.target===AD.canvas)big.close()};big.addEventListener('close',()=>{AD.canvas.remove();AD.run(tryOn)});
draft();
const nav=$('#nav'),bar=()=>nav.classList.toggle('on',scrollY>innerHeight*.5);addEventListener('scroll',bar,{passive:true});bar();

/* background music: starts on the first touch (browsers block it earlier), steps aside for any clip with sound */
const mb=$('#mus');const LOOP=79.9400,vs=$('#vol');let ac,mg,mOn=true,loud=false;try{mOn=localStorage.getItem('klip-music')!=='off';const q=localStorage.getItem('klip-vol');if(q!==null&&+q>=0&&+q<=100)vs.value=q}catch(e){}
const mShow=()=>{const p=!!mOn;const live=p&&!!ac&&ac.state==='running';mb.setAttribute('aria-pressed',live);mb.setAttribute('aria-label',live?'השתקת המוזיקה':'הפעלת מוזיקה')};
const paint=()=>vs.style.setProperty('--v',(mOn?vs.value:0)+'%'),lvl=()=>.95*Math.pow(vs.value/100,1.6);paint();
const mSet=()=>{if(!ac)return;const go=mOn&&!dlg.open&&hv.muted&&!document.hidden,n=ac.currentTime;mg.gain.cancelScheduledValues(n);mg.gain.setTargetAtTime(go?lvl():0,n,go?(loud?.05:.7):.12);loud=true;if(go)ac.resume()};
function mStart(){if(ac)return;const X=window.AudioContext||window.webkitAudioContext;if(!X)return;ac=new X();ac.addEventListener('statechange',()=>{mShow();mSet()});mg=ac.createGain();mg.gain.value=0;mg.connect(ac.destination);
  fetch('media/klip-music.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n))).then(b=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=Math.min(b.duration,LOOP);s.connect(mg);s.start();mSet()}).catch(()=>{});mShow()}
const first=e=>{if(!mOn||mb.parentNode.contains(e.target))return;mStart();if(!ac)return;if(ac.state==='running'||e.type!=='pointerdown')EV.forEach(x=>removeEventListener(x,first,true));ac.resume().catch(()=>{});setTimeout(mSet,60)},EV=['pointerdown','pointerup','touchend','click','keydown'];
EV.forEach(x=>addEventListener(x,first,true));
const early=()=>{if(!mOn||ac)return;mStart();ac&&ac.resume().catch(()=>{})};document.readyState==='complete'?setTimeout(early,300):addEventListener('load',()=>setTimeout(early,300));
mb.onclick=()=>{if(!ac||ac.state!=='running'){mOn=true;mStart();ac&&ac.resume().catch(()=>{})}else mOn=!mOn;try{localStorage.setItem('klip-music',mOn?'on':'off')}catch(e){}if(mOn&&+vs.value<5)vs.value=60;paint();mShow();mSet()};
vs.oninput=()=>{mOn=+vs.value>0;if(mOn){mStart();ac&&ac.resume().catch(()=>{})}try{localStorage.setItem('klip-vol',vs.value);localStorage.setItem('klip-music',mOn?'on':'off')}catch(e){}paint();mShow();mSet()};
document.addEventListener('visibilitychange',mSet);dlg.addEventListener('close',mSet);hv.addEventListener('volumechange',mSet);full.addEventListener('play',mSet);mShow();
const veil=$('#veil');$$('a[href^="#"]').forEach(l=>l.addEventListener('click',e=>{const t=$(l.getAttribute('href'));if(!t)return;e.preventDefault();
 const y='top' in l.dataset?0:Math.round(t.getBoundingClientRect().top+scrollY),far=Math.abs(y-scrollY)>innerHeight*1.4,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(!far||calm)return scrollTo({top:y,behavior:calm?'auto':'smooth'});
 veil.classList.add('on');setTimeout(()=>{scrollTo({top:y,behavior:'instant'});setTimeout(()=>{scrollTo({top:'top' in l.dataset?0:Math.round(t.getBoundingClientRect().top+scrollY),behavior:'instant'});veil.classList.remove('on')},300)},230)}));
}
