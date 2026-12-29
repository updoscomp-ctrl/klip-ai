/* One WebGL canvas behind the whole page: dark silk, a chrome ribbon, orbiting videos and the phone */
(()=>{
const $=s=>document.querySelector(s), cv=$('#gl'), T=window.THREE;
const calm=!!window.STILL, lite=innerWidth<760;
let R; try{ if(!T)throw 0; R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'}) }catch(e){ document.body.classList.add('no3d'); cv.remove(); [...document.querySelectorAll('.lay')].forEach((l,i)=>l.style.top=28+i*14+'%'); return }
R.outputEncoding=T.sRGBEncoding; R.toneMapping=T.ACESFilmicToneMapping; R.toneMappingExposure=1.1;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ease=x=>x*x*(3-2*x), mix=(a,b,t)=>a+(b-a)*t;
const C=h=>new T.Color(h).convertSRGBToLinear();
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]};
const texOf=c=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};

/* coloured studio lights: these are what the metal reflects */
const mkEnv=()=>{const s=new T.Scene();s.background=C('#05060a');
  const p=(x,y,z,w,h,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:C(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  p(-7,4,6,.7,9,'#ffffff',12);p(8,3,5,.8,9,'#ffbf73',14);p(0,9,1,12,.7,'#ffffff',9);p(5,-7,4,7,1,'#e2a552',11);p(-9,-3,1,1.4,7,'#24408a',10);p(1,2,-9,9,.8,'#ffd9a0',8);p(3,5,8,.35,6,'#ffffff',8);
  const g=new T.PMREMGenerator(R);return g.fromScene(s,0).texture},env=mkEnv();

const mkEnvP=()=>{const s=new T.Scene();s.background=C('#0b0c0f');
  const p=(x,y,z,w,h,i,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:C(c||'#ffffff').multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  p(-9,1,3,2.2,14,5);p(9,2,2,1.1,14,7);p(0,10,3,13,1.6,5);p(0,-9,4,10,1,1.6,'#ffcf94');p(-5,5,9,1.2,6,2.2);p(6,-4,8,.7,6,1.2,'#ffc98a');
  const g=new T.PMREMGenerator(R);return g.fromScene(s,.015).texture},envP=mkEnvP();
const scene=new T.Scene(); scene.environment=env; scene.background=new T.Color('#06070d');
const FOV=30, Z=20, cam=new T.PerspectiveCamera(FOV,1,4,90); cam.position.z=Z;
const WH=2*Z*Math.tan(FOV*Math.PI/360);
const sun=new T.DirectionalLight(0xffffff,1.1); sun.position.set(-6,8,12); scene.add(sun,new T.AmbientLight(0xffe2bd,.25));

/* silk */
const silkU={t:{value:0},a:{value:new T.Color('#1f3a78')},b:{value:new T.Color('#e2a552')},m:{value:new T.Vector2()},s:{value:0},k:{value:1},l:{value:document.documentElement.dataset.theme==='light'?1:0}};
const silk=new T.Mesh(new T.PlaneGeometry(96,64,lite?110:200,lite?80:140),new T.ShaderMaterial({uniforms:silkU,depthWrite:false,vertexShader:`
uniform float t,s;uniform vec2 m;varying vec3 vN,vP;varying vec2 vU;
float h(vec2 p){p.y+=s;float w=1.6*sin(.085*p.x+.17*t+m.x)+.7*sin(.19*p.x-.13*t);return 1.7*sin(.3*p.y+w+.1*t)+.75*sin(.62*p.y-.16*p.x+1.3*w-.16*t+m.y)+.2*sin(1.25*p.y+.3*p.x+2.*w+.2*t);}
void main(){vU=uv;vec3 p=position;float e=.12,z=h(p.xy);p.z+=z;vec3 n=normalize(vec3(z-h(position.xy+vec2(e,0.)),z-h(position.xy+vec2(0.,e)),e));vN=normalize(normalMatrix*n);vec4 q=modelViewMatrix*vec4(p,1.);vP=q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:`
uniform vec3 a,b;uniform float k,l;varying vec3 vN,vP;varying vec2 vU;
void main(){vec3 n=normalize(vN),v=normalize(-vP);
vec3 l1=normalize(vec3(-.35,.95,-.1)),l2=normalize(vec3(.5,.1,.9));
vec3 h1=normalize(l1+v),h2=normalize(l2+v);float s1=pow(max(dot(h1,n),0.),26.),s2=pow(max(dot(h2,n),0.),22.);
float f=pow(1.-max(dot(n,v),0.),2.4),d=max(dot(n,l1),0.);
vec3 c=vec3(.022,.025,.042)+(a*(.06*d+.6*s1)+b*(.42*s2)+a*f*.16+vec3(1.,.86,.62)*pow(s1,5.)*.38)*k;
float e=smoothstep(0.,.2,vU.x)*smoothstep(1.,.8,vU.x)*smoothstep(0.,.12,vU.y)*smoothstep(1.,.62,vU.y);
c=mix(vec3(.0235,.0275,.051),c,e);
/* the light version: pearl silk, folds in shadow blue, gold where the light runs along them */
vec3 pearl=vec3(.933,.941,.957);float sh=smoothstep(.2,.95,d);
vec3 w=mix(vec3(.800,.826,.880),vec3(.965,.968,.975),sh);w=mix(w,vec3(.890,.742,.455),clamp(s2*.62+pow(f,1.2)*.16,0.,.74));w=mix(w,vec3(1.),pow(s1,3.)*.85);
w=mix(pearl,w,e*mix(.34,.78,k));
gl_FragColor=vec4(mix(c,w,l),1.);}`}));
silk.position.set(0,-6,-20);silk.rotation.x=-.82;silk.renderOrder=-5;
/* the soft background is drawn at half size into a texture; the device gets the pixels */
const sScene=new T.Scene();sScene.add(silk);
const plain={minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,stencilBuffer:false};
const silkRT=new T.WebGLRenderTarget(4,4,{...plain,depthBuffer:false});
const quad=(tex,blend)=>{const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{t:{value:tex},r:{value:new T.Vector4(0,0,1,1)},k:{value:new T.Vector2(1,1)}},depthTest:false,depthWrite:false,transparent:!!blend,premultipliedAlpha:true,toneMapped:false,vertexShader:'uniform vec4 r;uniform vec2 k;varying vec2 v;void main(){v=uv*k;gl_Position=vec4(r.xy*2.-1.+uv*r.zw*2.,0.,1.);}',fragmentShader:'uniform sampler2D t;varying vec2 v;void main(){gl_FragColor=texture2D(t,v);}'}));m.frustumCulled=false;return m};
const back=quad(silkRT.texture);back.renderOrder=-9;scene.add(back);

/* fine dust */
const dn=lite?160:380,dp=new Float32Array(dn*3);for(let i=0;i<dn;i++){dp[i*3]=(Math.random()-.5)*44;dp[i*3+1]=(Math.random()-.5)*26;dp[i*3+2]=-14+Math.random()*22}
const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(dp,3));
const [oc,o2]=canvas(64,64);const og=o2.createRadialGradient(32,32,0,32,32,32);og.addColorStop(0,'#fff');og.addColorStop(.3,'rgba(255,255,255,.5)');og.addColorStop(1,'rgba(255,255,255,0)');o2.fillStyle=og;o2.fillRect(0,0,64,64);
const dust=new T.Points(dg,new T.PointsMaterial({size:lite?.13:.15,map:texOf(oc),color:0xffcf8a,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending}));scene.add(dust);

const root=new T.Group(); scene.add(root);
/* phone */
const W=3.1,H=6.3;
const round=(w,h,r,S=T.Shape)=>{const s=new S(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
const flat=(w,h,r)=>{const g=new T.ShapeGeometry(round(w,h,r),48),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g};
const smooth=g=>{const p=g.attributes.position,n=g.attributes.normal,m=new Map(),k=i=>Math.round(p.getX(i)*2e3)+'_'+Math.round(p.getY(i)*2e3)+'_'+Math.round(p.getZ(i)*2e3),N=[];
  for(let i=0;i<p.count;i++){const v=new T.Vector3().fromBufferAttribute(n,i);N.push(v);const q=k(i);m.has(q)?m.get(q).push(i):m.set(q,[i])}
  const o=new T.Vector3();for(const l of m.values())for(const i of l){o.set(0,0,0);for(const j of l)if(N[i].dot(N[j])>.55)o.add(N[j]);o.normalize();n.setXYZ(i,o.x,o.y,o.z)}return g};
const slab=(w,h,d,r,b=.02,hole)=>{const s=round(w,h,r);if(hole)s.holes.push(round(...hole,T.Path));const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:40});g.translate(0,0,-d/2+b);return g};
const std=(c,o={})=>new T.MeshStandardMaterial({color:C(c),roughness:.4,metalness:.1,...o});
const phone=new T.Group();root.add(phone);
const L=[]; const layer=()=>{const g=new T.Group();phone.add(g);L.push(g);return g};
const add=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
const steel=std('#b2925f',{metalness:1,roughness:.3,envMapIntensity:.95}), gold=std('#e9b765',{metalness:1,roughness:.24,envMapIntensity:1.6}), black=std('#0a0c12',{roughness:.22,metalness:.7,envMapIntensity:1.3});

/* 0 screen */
const g0=layer();
add(g0,slab(W-.09,H-.09,.07,.47,.025),std('#030304',{roughness:.08,metalness:.2,envMap:envP,envMapIntensity:.8}));
const vid=$('#flat'), vt=new T.VideoTexture(vid);vt.encoding=T.sRGBEncoding;if(R.capabilities.isWebGL2){vt.minFilter=T.LinearMipmapLinearFilter;vt.generateMipmaps=true}else vt.minFilter=T.LinearFilter;vt.anisotropy=8;
const SW=2.925,SH=6.07,cut=(16/9)/(SH/SW);vt.repeat.set(cut<1?cut:1,1);vt.offset.set((1-vt.repeat.x)/2,0);
const poster=new T.TextureLoader().load('media/mix.jpg?r=4');poster.encoding=T.sRGBEncoding;poster.repeat.copy(vt.repeat);poster.offset.copy(vt.offset);
const scrM=new T.MeshBasicMaterial({map:poster,toneMapped:false});
const scr=add(g0,flat(SW,SH,.41),scrM,0,0,.062);
const eye=add(g0,new T.CircleGeometry(.074,64),new T.MeshBasicMaterial({color:0x020204}),0,SH/2-.2,.085);
const eye2=add(g0,new T.CircleGeometry(.03,40),new T.MeshBasicMaterial({color:0x1b2740}),.01,SH/2-.192,.1);
add(g0,slab(.5,.022,.02,.01,.002),new T.MeshBasicMaterial({color:0x1a1b1f}),0,SH/2+.043,.03);
const glass=add(g0,flat(W-.09,H-.09,.47),new T.MeshStandardMaterial({color:0x000000,roughness:.06,metalness:0,envMap:envP,envMapIntensity:.55,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),0,0,.12);

/* 1 cameras */
const g1=layer();
add(g1,slab(2.7,.86,.16,.4),std('#1b1812',{metalness:.9,roughness:.25,envMapIntensity:1.5}),0,2.2,0);
[-.86,-.1,.6].forEach((x,i)=>{const q=i===2?.8:1,ring=add(g1,new T.CylinderGeometry(.31*q,.31*q,.2,48),steel,x,2.2,.06);ring.rotation.x=Math.PI/2;const l=add(g1,new T.CylinderGeometry(.255*q,.255*q,.21,48),std('#05080c',{roughness:.05,metalness:.6,envMapIntensity:2}),x,2.2,.07);l.rotation.x=Math.PI/2;const e=add(g1,new T.CircleGeometry(.13*q,32),std('#b5792a',{roughness:.05,metalness:.9,envMapIntensity:3}),x,2.2,.185)});
add(g1,new T.CylinderGeometry(.085,.085,.18,24),std('#fff1c9',{emissive:C('#ffdf9a'),emissiveIntensity:.8}),1.07,2.2,.04).rotation.x=Math.PI/2;

/* 2 logic board */
const g2=layer();
const [bc,b2]=canvas(512,1024);b2.fillStyle='#120e09';b2.fillRect(0,0,512,1024);
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
b2.lineWidth=3;for(let i=0;i<110;i++){b2.strokeStyle=rnd()>.35?'rgba(232,184,102,.85)':'rgba(150,104,46,.8)';let x=rnd()*512,y=rnd()*1024;b2.beginPath();b2.moveTo(x,y);for(let k=0;k<4;k++){rnd()>.5?x+=(rnd()-.5)*190:y+=(rnd()-.5)*230;b2.lineTo(x,y)}b2.stroke();b2.fillStyle='#ffe9c2';b2.beginPath();b2.arc(x,y,6,0,7);b2.fill()}
add(g2,slab(1.42,4.3,.07,.1),std('#120e09'),.78,.55,0);
const bf=add(g2,flat(1.42,4.3,.1),std('#ffffff',{map:texOf(bc),roughness:.45,metalness:.35}),.78,.55,.037);
[[.78,1.75,.82,.82],[.6,.7,.6,.5],[1.18,.72,.32,.52],[.78,-.35,.9,.55],[.5,-1.05,.36,.36],[1.1,-1.05,.42,.3],[.45,2.42,.4,.26],[1.15,2.42,.36,.3]].forEach(([x,y,w,h],i)=>add(g2,slab(w,h,.1,.04,.012),i%3===1?steel:black,x,y,.085));
const [cc,c2]=canvas(256,256);c2.fillStyle='#15110b';c2.fillRect(0,0,256,256);c2.fillStyle='#f3dcae';c2.textAlign='center';c2.font='800 104px Arial';c2.fillText('AI',128,148);c2.font='600 26px Arial';c2.fillText('KLIP AI',128,196);
add(g2,flat(.76,.76,.04),std('#ffffff',{map:texOf(cc),roughness:.5}),.78,1.75,.137);

/* 3 voice */
const g3=layer();
add(g3,slab(2.5,.62,.17,.12),std('#17130d',{metalness:.8,envMapIntensity:1.4}),.05,-2.62,0);
for(let i=0;i<13;i++){const h=.12+.3*Math.abs(Math.sin(i*1.3));add(g3,slab(.075,h,.06,.035,.01),gold,-.92+i*.16,-2.62,.1)}

/* 4 battery */
const g4=layer();
const [ac,a2]=canvas(384,1024);a2.fillStyle='#121718';a2.fillRect(0,0,384,1024);
const cols=['#e2a552','#f6eee1','#8f642b','#c9a064'];for(let r=0;r<7;r++){let x=30+rnd()*40;while(x<350){const w=26+rnd()*110;a2.fillStyle=cols[(r+(x>180))%4];a2.fillRect(x,120+r*112,Math.min(w,352-x),66);x+=w+9}}a2.fillStyle='#fff';a2.fillRect(214,70,5,890);
add(g4,slab(1.5,4.3,.17,.14),std('#121718',{roughness:.55}),-.76,-.32,0);
add(g4,flat(1.44,4.24,.12),std('#ffffff',{map:texOf(ac),roughness:.6}),-.76,-.32,.088);

/* 5 body */
const g5=layer();
const ti=std('#b69a72',{metalness:1,roughness:.24,envMap:envP,envMapIntensity:1.15}),tiD=std('#6e5a3c',{metalness:.6,roughness:.5,envMap:envP});
{const s=round(W-.2,H-.2,.46);s.holes.push(round(W-.34,H-.34,.4,T.Path));const g=new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:14,curveSegments:60});g.translate(0,0,-.1);add(g5,smooth(g),ti)}
add(g5,slab(W-.12,H-.12,.06,.5,.025),std('#15171c',{roughness:.3,metalness:.4,envMap:envP}),0,0,-.17);
[[-1,1.62,.34],[-1,.98,.56],[-1,.28,.56],[1,.92,.92]].forEach(([d,y,h])=>add(g5,smooth(slab(.085,h,.15,.04,.03)),ti,d*(W/2-.004),y,0));
[[-1,2.35],[1,2.35],[-1,-2.35],[1,-2.35]].forEach(([d,y])=>add(g5,new T.BoxGeometry(.012,.055,.3),tiD,d*(W/2+.0015),y,0));
/* soft dark halo that lifts the device off the background */
const [hc,hx]=canvas(256,256);{const q=hx.createRadialGradient(128,128,20,128,128,128);q.addColorStop(0,'rgba(4,5,8,.95)');q.addColorStop(.55,'rgba(4,5,8,.62)');q.addColorStop(1,'rgba(4,5,8,0)');hx.fillStyle=q;hx.fillRect(0,0,256,256)}
const halo=new T.Mesh(new T.PlaneGeometry(7.4,10.4),new T.MeshBasicMaterial({map:texOf(hc),transparent:true,depthWrite:false,toneMapped:false}));halo.position.set(.35,-.35,-1.2);halo.renderOrder=2;root.add(halo);
let day=silkU.l.value;const dayHalo=(()=>{const [q,x]=canvas(256,256),y=x.createRadialGradient(128,128,20,128,128,128);y.addColorStop(0,'rgba(74,84,112,.5)');y.addColorStop(.5,'rgba(96,106,134,.24)');y.addColorStop(1,'rgba(120,130,156,0)');x.fillStyle=y;x.fillRect(0,0,256,256);return texOf(q)})(),nightHalo=halo.material.map;
const paint=()=>{const L=document.documentElement.dataset.theme==='light'&&!document.documentElement.classList.contains('a-hc');day=L?1:0;halo.material.map=L?dayHalo:nightHalo;dust.material.blending=L?T.NormalBlending:T.AdditiveBlending;dust.material.color.set(L?0xb07d1e:0xffcf8a);dust.material.opacity=L?.5:.7;dust.material.needsUpdate=true;scene.background.set(L?'#eef0f4':'#06070d');R.toneMappingExposure=L?1.22:1.1;};
paint();silkU.l.value=day;addEventListener('klip-theme',()=>{paint();silkU.l.value=day});new MutationObserver(()=>{const w=day;paint();if(w!==day)silkU.l.value=day}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
[1,2,3,4].forEach(i=>L[i].scale.x=.93);
const base=[.185,-.15,-.07,-.07,-.07,0];


/* chrome ribbon */
const ribbon=(()=>{const n=lite?260:420,k=10,pos=[],ix=[],P=u=>{const a=u*Math.PI*2,r=4.3+.75*Math.cos(3*a);return new T.Vector3(Math.cos(a)*r,Math.sin(a)*r*1.02,Math.sin(2*a+.5)*2.1)};
  for(let i=0;i<=n;i++){const u=i/n,p=P(u),q=P(u+.002),t=q.clone().sub(p).normalize(),r=p.clone().normalize(),s=new T.Vector3().crossVectors(t,r).normalize(),c=new T.Vector3().crossVectors(s,t).normalize(),w=u*Math.PI*4,h=.34+.16*Math.sin(u*Math.PI*6);
    for(let j=0;j<=k;j++){const v=(j/k-.5)*2,b=.1*(1-v*v),A=Math.cos(w),B=Math.sin(w);const d=s.clone().multiplyScalar(A*v*h-B*b).add(c.clone().multiplyScalar(B*v*h+A*b)).add(p);pos.push(d.x,d.y,d.z)}}
  for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+k+1;ix.push(a,b,a+1,b,b+1,a+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{t:silkU.t,a:silkU.a,b:silkU.b,l:silkU.l},side:T.DoubleSide,depthWrite:false,vertexShader:`varying vec3 n,p;void main(){n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:`
uniform vec3 a,b;uniform float t,l;varying vec3 n,p;
void main(){vec3 N=normalize(n),v=normalize(-p);if(dot(N,v)<0.)N=-N;vec3 r=reflect(-v,N);float f=pow(1.-max(dot(N,v),0.),3.);
float k=r.y*4.2+r.x*2.6+r.z*1.4,s1=smoothstep(.72,.98,sin(k*1.5+.4)),s2=smoothstep(.55,1.,sin(k*2.3+2.1+t*.25)),s3=smoothstep(.6,1.,sin(k*.9-1.2));
vec3 c=vec3(.045,.032,.018)+vec3(1.,.83,.55)*s1*1.0+a*s2*.75+b*s3*.5+mix(a,vec3(1.,.86,.6),.6)*f*.7;
vec3 w=mix(vec3(.60,.41,.16),vec3(.86,.67,.36),smoothstep(-.9,.9,sin(k*1.1+.6)));w=mix(w,vec3(1.,.95,.82),clamp(s1*.9+s2*.45+f*.5,0.,1.));gl_FragColor=vec4(mix(c,w,l),1.);}`}));m.renderOrder=-3;return m})();
const rib=new T.Group();rib.add(ribbon);scene.add(rib);

/* the real videos, orbiting */
const names='track prodrive mom mavrik theft storage miwho city gaming gaming vs notme pov ps5 skin site'.split(' '),orbit=new T.Group(),cards=[];scene.add(orbit);
const cg=flat(1.75,3.11,.16),tl=new T.TextureLoader();
names.forEach((n,i)=>{const t=tl.load('media/w-'+n+'.jpg');t.encoding=T.sRGBEncoding;const m=new T.Mesh(cg,new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true}));orbit.add(m);cards.push(m)});
const live=[];if(!lite&&!calm)[0,1,8].forEach(i=>{const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.preload='none';v.src='media/'+names[i]+'-p.mp4';v.onplaying=()=>{const t=new T.VideoTexture(v);t.encoding=T.sRGBEncoding;t.minFilter=T.LinearFilter;cards[i].material.map=t;v.onplaying=null};live.push(v)});
const run=(v,on)=>{if(on!==v.paused)return;if(!on)return v.pause();if(v.no>performance.now())return;v.play().catch(()=>{v.no=performance.now()+2000})};

/* visitor's screen: ad.js draws it, this only uploads new pictures */
const ut=texOf(window.AD.canvas);if(R.capabilities.isWebGL2){ut.minFilter=T.LinearMipmapLinearFilter;ut.generateMipmaps=true}else ut.minFilter=T.LinearFilter;ut.anisotropy=16;
const drawUser=now=>{if(window.AD.draw(now))ut.needsUpdate=true};

/* layout */
const keep=/[?&]hq/.test(location.search);let q=1,lvl=0,VW=0,VH=0,dpr=Math.min(devicePixelRatio,lite?2.6:2);
const size=()=>{VW=cv.clientWidth;VH=cv.clientHeight;R.setPixelRatio(q*Math.min(dpr,Math.sqrt((lite?3.2e6:8.4e6)/(VW*VH))));R.setSize(VW,VH,false);{const k=R.getPixelRatio()*[.55,.42,.32,.3][lvl];silkRT.setSize(Math.max(2,VW*k|0),Math.max(2,VH*k|0))}cam.aspect=VW/VH;cam.updateProjectionMatrix()};
let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth!==lw||Math.abs(innerHeight-lh)>140){lw=innerWidth;lh=innerHeight;size()}});size();
const ptr={x:0,y:0,X:0,Y:0};addEventListener('pointermove',e=>{ptr.x=e.clientX/innerWidth-.5;ptr.y=e.clientY/innerHeight-.5},{passive:true});
const st=$('#stage'),tr=$('#try'),en=$('#end'),hero=$('#hero'),ap=$('#apart'),gap=$('#try .gap'),lays=[...document.querySelectorAll('.lay')],wires=$('#wires');
const ln=lays.map(()=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML='<line/><circle r="4"/>';wires.append(g);return g});
const anc=[[1.45,1.2],[1.2,2.2],[1.45,.4],[1.2,-2.6],[-.05,-1.4]],v3=new T.Vector3();
const X=f=>(f-.5)*WH*VW/VH, Y=f=>(.5-f)*WH, on=r=>r.bottom>0&&r.top<VH;
let ready=false;vid.addEventListener('playing',()=>{ready=true});
const pal=[['#e0a044','#22407f'],['#c98a36','#1b3468'],['#a98350','#b9792e'],['#e6ad5c','#2a4684']].map(p=>p.map(c=>new T.Color(c)));
let last=0,slow=0,sy=scrollY,spin=0;
const film=$('#dlg');
function frame(now){
  requestAnimationFrame(frame);if(film.open){live.forEach(v=>run(v,false));run(vid,false);return} if(document.hidden||now-last<(root.visible?6.7:12.9))return;
  const dt=Math.min(60,now-last);last=now;
  if(dt>26&&!keep){if(++slow>70&&lvl<3){lvl++;q=lvl<3?1:.85;slow=0;size()}}else slow=Math.max(0,slow-1);
  const a=st.getBoundingClientRect(),c=tr.getBoundingClientRect(),z=en.getBoundingClientRect(),small=VW<760,tt=calm?4:now*.001;
  ptr.X+=(ptr.x-ptr.X)*.05;ptr.Y+=(ptr.y-ptr.Y)*.05;
  const v=scrollY-sy;sy=scrollY;spin+=calm?0:dt*.00012+v*.0006;
  silkU.t.value=tt*.9;silkU.s.value=scrollY*.0035;silkU.k.value+=((on(a)?(a.top<-VH*.45?.45:.9):on(c)?.6:scrollY<VH*1.5?.95:.45)-silkU.k.value)*.04;silkU.m.value.set(ptr.X*1.6,ptr.Y*1.6);
  const pi=on(c)&&c.top<VH*.5?3:on(z)&&z.top<VH*.5?0:on(a)?0:(scrollY/VH|0)%2+1;silkU.a.value.lerp(pal[pi][0],.025);silkU.b.value.lerp(pal[pi][1],.025);
  dust.rotation.y=tt*.012+ptr.X*.12;dust.position.y=((scrollY*.0016)%4)-2;
  cam.position.x=ptr.X*.7;cam.position.y=-ptr.Y*.5;cam.lookAt(0,0,0);

  const A=on(a),K=on(c),E=on(z);let lim=9,low=-9,ox=0,oy=0,oS=0,oR=5.4,fade=1;root.visible=A||K;rib.visible=A||K&&c.bottom>VH*.55;
  if(A){
    const p=clamp(-a.top/VH),e=0,dn=clamp(a.top/VH,0,1.2),lift=clamp((innerHeight-a.bottom)/VH,0,1.2)-dn;
    scrM.map=ready?vt:poster;glass.material.envMapIntensity=.42;
    const pr0=hero.querySelector('p').getBoundingClientRect(),ac=hero.querySelector('.acts').getBoundingClientRect(),tp=pr0.bottom-Math.min(0,a.bottom-innerHeight)-Math.max(0,a.top)+14,bt=ac.top-Math.min(0,a.bottom-innerHeight)-Math.max(0,a.top)-14,fitS=Math.min((bt-tp)/VH*WH/6.62,.84*WH*VW/VH/3.5);
    const S=small?mix(fitS,.42,e):clamp(VW/VH*.86,.9,1.42),px=X(small?.5:.5-Math.min(.23,560/VW)),py=Y((small?mix((tp+bt)/2/VH,.72,e):mix(.535,.83,e))-lift);
    root.position.set(px,py+(calm?0:Math.sin(tt*.7)*(small?.03:.06)),0);root.scale.setScalar(S);
    root.rotation.set(mix(-.03,-1.02,e)+ptr.Y*.14,(small?.1:.36)+ptr.X*(small?.15:.35)+(calm?0:Math.sin(tt*.5)*(small?.12:.16)),mix(.015,.5,e));
    halo.material.opacity=1-e;halo.visible=e<.98;L.forEach((g,i)=>g.position.z=base[i]+e*(5-i)*1.24+(calm?0:e*Math.sin(tt+i)*.035));
    rib.position.set(px,mix(small?py-1.1:py,py+1.4,e),mix(-3.4,-4.5,e));rib.rotation.set(mix(.5,1.35,e)+ptr.Y*.3,tt*.16+p*3.2,tt*.1);rib.scale.setScalar(S*mix(small?.8:.98,1.1,e)*(1-ease(clamp((e-.35)/.45))));rib.visible=e<.79;
    lim=Y(tp/VH);low=Y((bt+6)/VH);ox=px;oy=py;oS=small?0:1.05;oR=mix(5.6,8,e);fade=1;
  }else if(K){
    drawUser(now);scrM.map=ut;glass.material.envMapIntensity=.3;halo.visible=true;halo.material.opacity=1;
    const g=gap.getBoundingClientRect(),q=clamp((VH-c.top)/(VH+c.height)),px=X(small?.5:(g.left+g.width*.46)/VW),py=small?Y((g.top+g.height*.5)/VH):Y(clamp(.54+Math.max(0,c.top)/VH-Math.max(0,VH-c.bottom)/VH,-1,2)),S=small?Math.min(g.height*.93/VH*WH/6.62,.78*WH*VW/VH/3.5):clamp(VW/VH*.72,.8,1.22);
    L.forEach((g,i)=>g.position.z=base[i]);root.scale.setScalar(S);root.position.set(px,py+(calm?0:Math.sin(tt)*.1),0);
    root.rotation.set((small?-.02:-.08)+ptr.Y*.25*(small?.4:1),small?mix(-.4,.4,q)+ptr.X*.2:mix(-.95,.55,q)+ptr.X*.5,(small?.3:1)*.05+(calm?0:Math.sin(tt*.6)*.03));
    rib.position.set(px,py,-3.4);rib.rotation.set(.55,tt*.2+q*2,tt*.12);rib.scale.setScalar(S*1.12);
  }
  /* the ring of clips belongs to its own screen and leaves before the next text arrives */
  if(A&&!K){const cv=ease(clamp(((Math.min(a.bottom,VH)-Math.max(a.top,0))/VH-.62)/.3));oS*=cv;rib.scale.multiplyScalar(cv);if(cv<.02)rib.visible=false;if(!cv)oS=0}
  orbit.visible=oS>0&&fade>.05;live.forEach(v=>run(v,orbit.visible));if(vid.muted)run(vid,A);
  if(orbit.visible){orbit.position.set(ox,oy,-6.5);orbit.scale.setScalar(oS);orbit.rotation.z=.14;
    const N=cards.length;cards.forEach((m,i)=>{const f=((i/N+spin*.35)%1+1)%1,th=f*Math.PI*6,h=(f-.5)*17;m.position.set(Math.sin(th)*oR,h,Math.cos(th)*oR*.8);m.rotation.y=Math.sin(th)*.75;const dz=(Math.cos(th)+1)/2,ed=Math.min(1,f*9,(1-f)*9);const wy=oy+h*oS,hi=small?(A?clamp((lim-wy-1.6*oS)/.7)*clamp((wy-1.6*oS-low)/.5):1):clamp((X(.485)-ox-m.position.x*oS)/1.5);m.material.opacity=fade*ed*hi*mix(.35,1,dz);m.material.color.setScalar(mix(.32,.95,dz))})}
  R.setRenderTarget(silkRT);R.render(sScene,cam);R.setRenderTarget(null);
  phone.visible=false;R.render(scene,cam);phone.visible=true;
  if(root.visible)device();
}
/* the phone is drawn in its own picture, twice the size of its place on the page, then laid down: clean edges, sharp screen */
const pScene=new T.Scene();pScene.environment=env;pScene.add(new T.DirectionalLight(0xffffff,1.1),new T.AmbientLight(0xffe2bd,.25));pScene.children[0].position.copy(sun.position);
const lay=quad(null,1),lScene=new T.Scene();lScene.add(lay);const holder=new T.Group();pScene.add(holder);
let pRT=null,rw=0,rh=0;const box=new T.Box3(),c8=new T.Vector3(),maxT=R.capabilities.maxTextureSize;
function device(){
  scene.updateMatrixWorld();box.setFromObject(phone);let x0=9,x1=-9,y0=9,y1=-9;
  for(let i=0;i<8;i++){c8.set(i&1?box.max.x:box.min.x,i&2?box.max.y:box.min.y,i&4?box.max.z:box.min.z).project(cam);x0=Math.min(x0,c8.x);x1=Math.max(x1,c8.x);y0=Math.min(y0,c8.y);y1=Math.max(y1,c8.y)}
  const pr=R.getPixelRatio(),BW=VW*pr,BH=VH*pr,px=n=>(n*.5+.5);
  let l=Math.max(0,Math.floor(px(x0)*BW)-3),r=Math.min(BW,Math.ceil(px(x1)*BW)+3),b=Math.max(0,Math.floor(px(y0)*BH)-3),t=Math.min(BH,Math.ceil(px(y1)*BH)+3);const w=r-l,h=t-b;if(w<4||h<4)return;
  const ss=lite?(pr>=1.7?1.25:1.6):Math.min([2,1.6,1.3,1][lvl],Math.sqrt(9e6/(w*h))),W2=Math.min(maxT,Math.round(w*ss)),H2=Math.min(maxT,Math.round(h*ss));
  /* storage only grows, the used corner changes each frame */
  if(!pRT||W2>rw||H2>rh){rw=Math.max(rw,Math.ceil(W2/128)*128);rh=Math.max(rh,Math.ceil(H2/128)*128);pRT&&pRT.dispose();pRT=R.capabilities.isWebGL2?new T.WebGLMultisampleRenderTarget(rw,rh,plain):new T.WebGLRenderTarget(rw,rh,plain);pRT.texture.encoding=T.sRGBEncoding;lay.material.uniforms.t.value=pRT.texture}
  pRT.viewport.set(0,0,W2,H2);pRT.scissor.set(0,0,W2,H2);
  cam.setViewOffset(BW,BH,l,BH-t,w,h);
  holder.matrixAutoUpdate=false;holder.matrix.copy(root.matrixWorld);holder.matrixWorldNeedsUpdate=true;holder.add(phone);
  const ca=R.getClearAlpha();R.setClearColor(0x000000,0);R.setRenderTarget(pRT);R.clear();R.render(pScene,cam);R.setRenderTarget(null);
  cam.clearViewOffset();root.add(phone);
  const u=lay.material.uniforms;u.r.value.set(l/BW,b/BH,w/BW,h/BH);u.k.value.set(W2/rw,H2/rh);
  R.autoClear=false;R.render(lScene,cam);R.autoClear=true;
}
cv.addEventListener('webglcontextrestored',()=>{const a=mkEnv(),b=mkEnvP();scene.environment=pScene.environment=a;scene.traverse(o=>{const m=o.material;if(m&&m.envMap){m.envMap=b;m.needsUpdate=true}})});
requestAnimationFrame(frame);
document.fonts&&document.fonts.load('700 60px Heebo','שלום').catch(()=>{});
})();
