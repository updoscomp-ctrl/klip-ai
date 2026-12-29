/* The creation machine: cuts, titles and brands a short ad for the visitor's own business, live on a canvas.
   scene.js puts this canvas on the 3D phone; app.js shows it full screen, or alone where 3D is unavailable. */
(()=>{
const W=720,H=1494,cv=document.createElement('canvas'),HD=innerWidth>900&&!(navigator.connection&&navigator.connection.saveData),K=HD?1.5:Math.min(1.25,Math.max(1,devicePixelRatio/2.4));cv.width=W*K;cv.height=Math.round(H*K);const g=cv.getContext('2d',{alpha:false});g.imageSmoothingQuality='high';
const CUT=[0,2.2,3.6,5,6.5,9],clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),out=x=>1-(1-clamp(x))**4,F='Heebo,Arial,sans-serif';
const S={kind:'',name:'',copy:null,look:'film',photos:[],on:false};
let cur=null,next=null,drawn=0,stamp=0;
const make=k=>{const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.k=k;return v},
/* the whole clip is held in memory, so it loops and jumps without ever waiting for the network */
files={},file=k=>files[k]||(files[k]=fetch(`media/${HD?'h':'t'}-${k}.mp4?r=4`).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete files[k];return`media/t-${k}.mp4?r=4`}));
function load(k){if(cur&&cur.k===k){if(next){next.removeAttribute('src');next.load();next=null}return}if(next&&next.k===k)return;const v=next=make(k);
  const go=()=>{if(next!==v)return;cur&&cur.pause();const old=cur;cur=v;next=null;stamp=performance.now();if(old){old.removeAttribute('src');old.load();const o=files[old.k];if(old.k!==v.k&&o){delete files[old.k];o.then(u=>u.startsWith('blob:')&&URL.revokeObjectURL(u))}}if(S.on)v.play().catch(()=>{});S.onswap&&S.onswap()};
  v.addEventListener('loadeddata',go,{once:true});v.addEventListener('error',()=>{if(next===v){next=null;S.kind=''}},{once:true});file(k).then(u=>{if(next===v){v.src=u;v.load()}})}
const strip={},cells=k=>{if(!strip[k]){strip[k]=new Image();strip[k].src=`media/t-${k}.webp?r=4`}return strip[k]};
const set=o=>{const re='look'in o&&o.look!==S.look||'photos'in o;Object.assign(S,o);if(o.kind)load(o.kind);if(re&&cur)cur.currentTime=0;drawn=0};
const run=on=>{S.on=on;if(cur&&cur.paused===on)on?cur.play().catch(()=>{}):cur.pause()};
const time=()=>cur?cur.currentTime%9:0,seek=t=>{if(cur){cur.currentTime=t;drawn=0}};

/* text */
const fit=(s,max,size,w)=>{do{g.font=`${w} ${size}px ${F}`;size-=4}while(g.measureText(s).width>max&&size>24);return size+4};
const wrap=(s,max)=>{const o=[];let l='';for(const w of s.split(' ')){const t=l?l+' '+w:w;if(g.measureText(t).width>max&&l){o.push(l);l=w}else l=t}l&&o.push(l);return o};
const gold=(y,h)=>{const q=g.createLinearGradient(0,y-h/2,0,y+h/2);q.addColorStop(0,'#fffdf6');q.addColorStop(.42,'#fbe3ae');q.addColorStop(.56,'#dca24a');q.addColorStop(1,'#f7dca4');return q};
const cover=(im,iw,ih,z,ox=0,oy=0)=>{const k=Math.max(W/iw,H/ih)*z,w=iw*k,h=ih*k;g.drawImage(im,(W-w)/2+ox*(w-W)/2,(H-h)/2+oy*(h-H)/2,w,h)};
const shade=(a,y0,y1)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,'rgba(5,6,11,0)');q.addColorStop(1,`rgba(5,6,11,${a})`);g.fillStyle=q;g.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0))};
const soft=(x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};

/* three looks, one edit */
const LOOK={
 film:{
  hook(l,u,left){const s=l.length>2?104:122;l.forEach((x,i)=>{const e=out((u-.1-i*.16)/.7),y=700+(i-(l.length-1)/2)*s*1.12;g.globalAlpha=e*left;g.save();g.translate(W/2,y+(1-e)*50);const f=1.12-.12*e+u*.012;g.scale(f,f);fit(x,610,s,700);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=26;g.fillStyle=gold(0,s);g.fillText(x,0,0);g.restore()})},
  word(x,u,left){const e=out(u/.5),k=1.6-.6*e+u*.05;g.globalAlpha=clamp(u/.16)*left;g.save();g.translate(W/2,727);g.scale(k,k);const s=fit(x,560,210,700);g.shadowColor='rgba(231,170,80,.55)';g.shadowBlur=50;g.fillStyle=gold(0,s);g.fillText(x,0,0);g.restore();const w=250*out((u-.2)/.6);g.fillStyle='#efcb8b';g.fillRect(W/2-w,870,w*2,3)},
  tag(l,u,left){shade(.8,760,H);l.forEach((x,i)=>{const e=out((u-.05-i*.14)/.55);g.globalAlpha=e*left;fit(x,600,72,500);g.fillStyle='#fff8ea';g.fillText(x,W/2,1120+i*86+(1-e)*36)})},
  bars(){g.fillStyle='#050508';g.fillRect(0,0,W,84);g.fillRect(0,H-84,W,84)},
  end(n,cta,u){g.globalAlpha=1;g.fillStyle=`rgba(6,7,13,${.72*out(u/.5)})`;g.fillRect(0,0,W,H);soft(W/2,690,620*out(u/.9),'rgba(214,150,62,.42)');
   const e=out((u-.12)/.8),l=lines(n,2);l.forEach((x,i)=>{g.save();g.globalAlpha=e;g.translate(W/2,680+(i-(l.length-1)/2)*142);const k=1.3-.3*e+u*.014;g.scale(k,k);const s=fit(x,590,l.length>1?128:150,700);g.shadowColor='rgba(231,170,80,.6)';g.shadowBlur=46;g.fillStyle=gold(0,s);g.fillText(x,0,0);g.restore()});
   const w=270*out((u-.4)/.6);g.globalAlpha=1;g.fillStyle='#efcb8b';g.fillRect(W/2-w,680+l.length*76+20,w*2,3);pill(cta,680+l.length*76+140,out((u-.65)/.5),gold(0,100),'#1c1204',50);sweep((u-.5)/.9)}},
 punch:{
  hook(l,u,left){g.save();g.translate(W/2,727);g.rotate(-.07);l.forEach((x,i)=>{const e=out((u-.05-i*.13)/.28),s=fit(x,600,134,900),w=g.measureText(x).width+56,y=(i-(l.length-1)/2)*(s*1.24);g.globalAlpha=(e>0?1:0)*left;const dx=(1-e)*(i%2?-W:W);g.fillStyle=i%2?'#fff':'#ff5a1f';g.fillRect(-w/2+dx,y-s*.6,w,s*1.18);g.fillStyle=i%2?'#0b0b0f':'#fff';g.fillText(x,dx,y+s*.05)});g.restore()},
  word(x,u,left){const e=out(u/.22),k=2.6-1.6*e+u*.09,s=fit(x,640,300,900),j=Math.max(0,1-u/.35)*18;g.save();g.translate(W/2,727);g.rotate(-.07);g.scale(k,k);g.globalAlpha=left*clamp(u/.06);g.lineWidth=4;g.strokeStyle='rgba(255,255,255,.75)';for(const d of[-1,1])g.strokeText(x,0,d*s*.82);g.fillStyle='#19c3ff';g.fillText(x,-j,0);g.fillStyle='#ff5a1f';g.fillText(x,j,0);g.fillStyle='#fff';g.fillText(x,0,0);g.restore()},
  tag(l,u,left){g.save();g.translate(0,1130);g.rotate(-.07);const h=l.length*96+44;g.globalAlpha=left;const e=out(u/.3);g.fillStyle='#ff5a1f';g.fillRect(-60+(1-e)*W,-70,W+120,h);l.forEach((x,i)=>{fit(x,620,80,800);g.fillStyle='#fff';g.fillText(x,W/2+(1-out((u-.1-i*.08)/.3))*W,i*96)});g.restore()},
  bars(){},
  end(n,cta,u){g.globalAlpha=1;const e=out(u/.35);g.save();g.translate(W/2,H/2);g.rotate(-.07);g.fillStyle='#ff5a1f';g.fillRect(-W,-H*.62*e,2*W,H*1.24*e);g.fillStyle='rgba(255,255,255,.13)';for(let i=-8;i<9;i++)g.fillRect(-W,i*150+((u*70)%150),2*W,26);g.restore();
   const l=lines(n,2);g.save();g.translate(W/2,660);g.rotate(-.07);l.forEach((x,i)=>{const q=out((u-.16-i*.1)/.3),k=2-q+u*.02;g.save();g.globalAlpha=q;g.translate(0,(i-(l.length-1)/2)*160);g.scale(k,k);fit(x,610,l.length>1?158:180,900);g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.35)';g.shadowOffsetY=9;g.shadowOffsetX=9;g.fillText(x,0,0);g.restore()});g.restore();
   const b=1+Math.max(0,Math.sin(u*7))*.035;g.save();g.translate(W/2,1010);g.scale(b,b);g.translate(-W/2,-1010);pill(cta,1010,out((u-.5)/.3),'#0b0b0f','#fff',14);g.restore()}},
 luxe:{
  hook(l,u,left){l.forEach((x,i)=>{const e=out((u-.15-i*.25)/1.1);g.globalAlpha=e*left;fit(x,560,108,300);g.fillStyle='#fffaf0';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=22;g.fillText(x,W/2,720+(i-(l.length-1)/2)*124);g.shadowBlur=0});},
  word(x,u,left){const e=out(u/.9);g.globalAlpha=e*left;const s=fit(x,540,170,200);g.fillStyle='#fffaf0';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=22;g.fillText(x,W/2,727+(1-e)*24);g.shadowBlur=0;const h=120*out(u/.8);g.fillStyle='rgba(243,217,164,.9)';g.fillRect(W/2-.75,560-h,1.5,h);g.fillRect(W/2-.75,890,1.5,h)},
  tag(l,u,left){shade(.66,820,H);l.forEach((x,i)=>{const e=out((u-.05-i*.18)/.8);g.globalAlpha=e*left;fit(x,540,62,300);g.fillStyle='#fffaf0';g.fillText(x,W/2,1140+i*78)})},
  bars(u){g.globalAlpha=1;g.strokeStyle='rgba(243,217,164,.85)';g.lineWidth=2;g.strokeRect(46,104,W-92,H-178)},
  end(n,cta,u){g.globalAlpha=1;g.fillStyle=`rgba(9,9,12,${.66*out(u/.8)})`;g.fillRect(0,0,W,H);const l=lines(n,2);l.forEach((x,i)=>{g.globalAlpha=out((u-.2-i*.2)/1.1);fit(x,540,l.length>1?116:132,300);const y=690+(i-(l.length-1)/2)*128;g.fillStyle=gold(y,120);g.fillText(x,W/2,y)});
   const w=60*out((u-.6)/.7),y=690+l.length*68+26;g.globalAlpha=1;g.fillStyle='#e9c583';g.fillRect(W/2-w,y,w*2,2);g.globalAlpha=out((u-.8)/.8);fit(cta,520,46,300);g.fillStyle='#f3d9a4';g.fillText(cta,W/2,y+76)}}
};
const lines=(n,max)=>{g.font=`700 150px ${F}`;if(g.measureText(n).width<760||!n.includes(' '))return[n];const w=n.split(' ');let b=1,d=1e9;for(let i=1;i<w.length;i++){const q=Math.abs(w.slice(0,i).join(' ').length-w.slice(i).join(' ').length);if(q<d){d=q;b=i}}return[w.slice(0,b).join(' '),w.slice(b).join(' ')]};
function pill(t,y,e,bg,fg,r){g.save();g.globalAlpha=clamp(e);g.translate(W/2,y+(1-e)*40);const s=fit(t,440,50,700),w=g.measureText(t).width+110;g.fillStyle=bg;g.beginPath();if(g.roundRect)g.roundRect(-w/2,-50,w,100,r);else g.rect(-w/2,-50,w,100);g.fill();g.fillStyle=fg;g.fillText(t,0,4);g.restore()}
function sweep(k){if(k<=0||k>=1)return;g.save();g.globalCompositeOperation='overlay';g.translate(-300+k*(W+600),0);g.rotate(.3);const q=g.createLinearGradient(-110,0,110,0);q.addColorStop(0,'rgba(255,240,210,0)');q.addColorStop(.5,'rgba(255,240,210,.65)');q.addColorStop(1,'rgba(255,240,210,0)');g.fillStyle=q;g.fillRect(-110,-600,220,2700);g.restore()}

function draw(now){
  if(now-drawn<31)return false;drawn=now;
  g.setTransform(K,0,0,K,0,0);g.globalAlpha=1;g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0;g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
  if(!cur||cur.readyState<2||!S.copy){g.fillStyle='#090b14';g.fillRect(0,0,W,H);soft(W/2,700,520,'rgba(214,150,62,.34)');const r=now*.004;g.strokeStyle='#efcb8b';g.lineWidth=5;g.beginPath();g.arc(W/2,727,44,r,r+4.2);g.stroke();return true}
  if(next){const c=cells(next.k);if(c.naturalWidth){const w=c.naturalWidth/5,h=c.naturalHeight,k=Math.max(W/w,H/h);g.filter='blur(9px)';g.drawImage(c,0,0,w,h,(W-w*k)/2,(H-h*k)/2,w*k,h*k);g.filter='none'}else{g.fillStyle='#090b14';g.fillRect(0,0,W,H)}g.fillStyle='rgba(6,7,13,.42)';g.fillRect(0,0,W,H);const r=now*.006;g.strokeStyle='#efcb8b';g.lineWidth=5;g.beginPath();g.arc(W/2,727,44,r,r+4.2);g.stroke();return true}
  const t=time();let s=0;while(s<4&&t>=CUT[s+1])s++;const u=t-CUT[s],d=CUT[s+1]-CUT[s],left=clamp((d-u)/.12),L=LOOK[S.look],fast=S.look==='punch';
  /* picture: a small push on every shot, a snap on the cut */
  const snap=(S.look==='luxe'?.02:fast?.3:.14)*(1-out(u/(fast?.25:.45)))*(s?1:.4),z=1.02+u*.018+snap;
  const P=S.photos,p=P.length&&s>0&&s<4?P[(s-1)%P.length]:null;
  g.fillStyle='#000';g.fillRect(0,0,W,H);
  if(p){const r=p.width/p.height;if(r>.95){g.filter='blur(26px) brightness(.5)';cover(p,p.width,p.height,1.25);g.filter='none';const w=W*(1+.05*u),h=w/r,q=Math.max(1,860/h);g.save();g.beginPath();g.rect(0,727-430,W,860);g.clip();g.drawImage(p,(W-w*q)/2+(s%2?-1:1)*(u-.7)*26,727-h*q/2,w*q,h*q);g.restore()}else cover(p,p.width,p.height,z,(s%2?-.4:.4)*(u-.7),0);
    g.fillStyle='rgba(255,170,80,.07)';g.fillRect(0,0,W,H);sweep(u/1.1)}
  else cover(cur,cur.videoWidth,cur.videoHeight,z);
  if(!p){g.globalCompositeOperation='color-dodge';g.fillStyle='rgb(68,66,62)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  g.fillStyle='rgba(6,7,13,.05)';g.fillRect(0,0,W,H);
  if(s===0){g.font=`700 120px ${F}`;L.hook(wrap(S.copy.hook,fast?500:580),u,left)}
  else if(s<3)L.word(S.copy.words[s-1],u,left);
  else if(s===3){g.font=`500 72px ${F}`;L.tag(wrap(S.copy.tag,580),u,left)}
  if(s<4){g.globalAlpha=1;L.bars(t);g.globalAlpha=.94;const top=S.look==='film'?178:182;fit(S.name,440,40,S.look==='luxe'?300:600);g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=14;g.fillText(S.name,W/2,top);g.shadowBlur=0}
  else{L.end(S.name,S.copy.cta,u);g.globalAlpha=1;L.bars(t)}
  if(s&&u<.16&&S.look!=='luxe'){g.globalAlpha=1;g.fillStyle=`rgba(255,${fast?255:226},${fast?255:180},${(1-u/.16)*(fast?.65:.38)})`;g.fillRect(0,0,W,H)}
  if(s===4&&u>d-.18){g.globalAlpha=clamp((u-d+.18)/.18);g.fillStyle='#000';g.fillRect(0,0,W,H)}
  const w=now-stamp;if(w<260){g.globalAlpha=1-w/260;g.fillStyle='#fff3d9';g.fillRect(0,0,W,H)}
  g.globalAlpha=.72;g.font=`500 25px ${F}`;g.fillStyle='#fff';g.fillText('הדגמה',W/2,H-42);g.globalAlpha=1;
  return true;
}
window.AD={warm:file,canvas:cv,draw,set,run,time,seek,CUT,state:S};
})();
