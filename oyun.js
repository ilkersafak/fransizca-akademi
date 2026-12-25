/* Kelime Ordusu: top + kelime kapıları oyunu. Çizimlerin ve seslerin tamamı kodla üretilir.
   Ana uygulamaya window.APP üzerinden bağlanır. */
window.OYUN=(()=>{
const A=()=>window.APP,TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- SORULAR ---------- soru: {p: üstte yazan, a: doğru kapı, w: yanlış kapı adayları, s: okunacak metin} */
const fits=s=>s.length<=18&&!/[\/(]/.test(s);
const parts=tr=>tr.toLocaleLowerCase("tr").split(/[,;]/).map(x=>x.trim());
function words(list){
  const l=list.filter(([f,t])=>fits(f)&&t.length<=34);
  return l.map(([f,t])=>{const p=parts(t);return{p:t,a:f,s:f,w:shuf(l.filter(([g,u])=>g!==f&&!parts(u).some(x=>p.includes(x)))).slice(0,6).map(x=>x[0])}});
}
const cat=(...c)=>words(A().W.filter(w=>c.includes(w[0])).map(w=>[w[1],w[2]]));
const unit=ks=>words(ks.flatMap(k=>shuf((window.KW||{})[k]||[]).slice(0,40)));
const PR=["je","tu","il / elle","nous","vous","ils / elles"],TN={0:"şimdiki zaman",4:"gelecek zaman"};
const strip=f=>f.replace(/^(je |j’|tu |il\/elle |nous |vous |ils\/elles )/,"");
function verbs(vs,t){
  return vs.flatMap(v=>{const c=window.CONJ.find(x=>x[0]===v);if(!c)return[];const f=c[2][t],b=f.map(strip);
    return b.map((a,i)=>({p:`${/^j’/.test(f[i])?"j’":PR[i]} ___ `,n:`${v} (${c[1]}), ${TN[t]}`,a,s:f[i].replace(/^il\/elle/,"il").replace(/^ils\/elles/,"ils"),w:[...new Set(b)].filter(x=>x!==a)}))});
}
const NOUN={un:"livre kitap|stylo kalem|sac çanta|train tren|vélo bisiklet|pain ekmek|fromage peynir|café kahve|jardin bahçe|lit yatak|film film|billet bilet|parc park|bureau büro|téléphone telefon|gâteau pasta|chapeau şapka|bateau gemi|musée müze|marché pazar",une:"maison ev|voiture araba|table masa|chaise sandalye|porte kapı|fenêtre pencere|clé anahtar|pomme elma|ville şehir|rue sokak|gare gar|montre kol saati|valise bavul|robe elbise|chemise gömlek|lettre mektup|plage plaj|cuisine mutfak|banque banka|fleur çiçek"};
const genre=()=>Object.entries(NOUN).flatMap(([g,l])=>l.split("|").map(x=>{const i=x.indexOf(" "),n=x.slice(0,i);return{p:`___ ${n}`,n:x.slice(i+1),a:g,s:`${g} ${n}`,w:[g==="un"?"une":"un"]}}));
const PLACE={"au":"cinéma sinemaya|marché pazara|parc parka|restaurant restorana|musée müzeye|bureau büroya","à la":"plage plaja|gare gara|banque bankaya|poste postaneye|maison eve|pharmacie eczaneye","à l’":"école okula|hôpital hastaneye|aéroport havalimanına|hôtel otele|université üniversiteye","aux":"toilettes tuvalete|États-Unis Amerika’ya"};
const place=()=>Object.entries(PLACE).flatMap(([g,l])=>l.split("|").map(x=>{const i=x.indexOf(" "),n=x.slice(0,i);return{p:`Je vais ___ ${n}.`,n:x.slice(i+1)+" gidiyorum",a:g,s:`Je vais ${g}${g==="à l’"?"":" "}${n}.`,w:Object.keys(PLACE).filter(k=>k!==g)}}));
const AUX={est:"allé gitti|venu geldi|parti ayrıldı|arrivé vardı|né doğdu|mort öldü|tombé düştü|resté kaldı|devenu oldu",a:"mangé yedi|parlé konuştu|fini bitirdi|fait yaptı|vu gördü|pris aldı|bu içti|dormi uyudu|travaillé çalıştı|regardé baktı"};
const aux=()=>Object.entries(AUX).flatMap(([g,l])=>l.split("|").map(x=>{const [n,t]=x.split(" ");return{p:`il ___ ${n}`,n:t,a:g,s:`il ${g} ${n}`,w:[g==="a"?"est":"a"]}}));
const IRR=["aller","faire","venir","prendre","pouvoir","vouloir","boire","dire","mettre","savoir"];

/* t: başlık, d: açıklama, q: sorular, b: boss, hp, e: saniyede düşman, k: çarpan, br: hareketli köprü, sos: kurtarma */
const LV=[
 {t:"Günler ve zaman",d:"lundi, demain, le soir",q:()=>cat("günler","zaman"),b:0,hp:420,e:1.1,k:3},
 {t:"Yerler",d:"la gare, le marché",q:()=>cat("yer"),b:1,hp:520,e:1.4,k:3},
 {t:"un mu, une mü?",d:"İsimlerin cinsiyeti",q:genre,b:2,hp:600,e:1.7,k:3},
 {t:"être ve avoir",d:"Şimdiki zaman",q:()=>verbs(["être","avoir"],0),b:3,hp:680,e:1.9,k:3,sos:1},
 {t:"Hareket fiilleri",d:"Kayan köprüye dikkat",q:()=>cat("hareket"),b:0,hp:560,e:1.8,k:4,br:1},
 {t:"-ER fiilleri",d:"je parle, nous parlons",q:()=>verbs(["parler","manger","habiter","travailler","écouter","regarder"],0),b:1,hp:820,e:2.2,k:4},
 {t:"au, à la, à l’, aux",d:"Arkadaşını çamurdan çıkar",q:place,b:2,hp:1000,e:2.4,k:4,sos:1},
 {t:"Düzensiz fiiller",d:"aller, faire, prendre…",q:()=>verbs(IRR,0),b:3,hp:1000,e:2.2,k:4},
 {t:"Édito A1 kelimeleri",d:"Kayan köprü, karışık kelime",q:()=>unit(["a1:1","a1:2","a1:3","a1:4","a1:5","a1:6"]),b:0,hp:850,e:2.4,k:5,br:1},
 {t:"est mi, a mı?",d:"Passé composé yardımcı fiili",q:aux,b:1,hp:1250,e:2.300,k:5},
 {t:"Gelecek zaman",d:"Futur simple",q:()=>verbs([...IRR,"être","avoir"],4),b:2,hp:1500,e:2.8,k:5,sos:1},
 {t:"Büyük final",d:"Bütün konulardan karışık",q:()=>[cat("yer","hareket","zaman"),genre(),place(),aux(),verbs([...IRR,"être","avoir"],0)].flatMap(l=>shuf(l).slice(0,12)),b:3,hp:1500,e:3,k:5,br:1,sos:1}
];
const BN=["İskelet Kral","Lav Devi","Yeşil Ejderha","Ahtapot"],BC=["#e8e2d0","#ff7a2e","#4cc417","#a355e6"];

/* ---------- SAYFA ---------- */
const stars=i=>(A().S.game||{})[i]||0;
const st3=n=>[1,2,3].map(i=>`<i class="${i<=n?"on":""}">★</i>`).join("");
const card=()=>{const n=LV.reduce((s,_,i)=>s+stars(i),0);return`<button class="oycard" data-gogo="game"><span class="oyb">×3</span><span><small>OYUN</small><b>Kelime Ordusu</b><em>Doğru kapıdan geç, ordunu büyüt</em></span><span class="oys">★ ${n}/${LV.length*3}</span></button>`};
function page(){
  const nx=Math.max(0,LV.findIndex((_,i)=>!stars(i)));
  return `<h2>Kelime Ordusu</h2><p class="lead">Topu sürükle. Doğru cevabın yazdığı kapıdan geçen askerler çoğalır, yanlış kapı onları yutar. Boss’un canını sıfırla.</p>
  <div class="oygrid">${LV.map((l,i)=>`<button class="oylv${i===nx?" nx":""}" data-oylv="${i}" style="--c:${BC[l.b]}" aria-label="Bölüm ${i+1}: ${l.t}, ${stars(i)} yıldız"><span class="no">${i+1}</span><canvas width="180" height="150" data-oyb="${l.b}"></canvas><b>${l.t}</b><small>${l.d}</small><span class="st">${st3(stars(i))}</span></button>`).join("")}</div>`;
}
const paint=()=>document.querySelectorAll("canvas[data-oyb]").forEach(c=>{const g=c.getContext("2d");g.clearRect(0,0,180,150);g.save();g.translate(90,140);boss(g,+c.dataset.oyb,118,0,0);g.restore()});

/* ---------- ÇİZİM ---------- */
const el=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()};
const rr=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
/* asker: ayak hizası (0,0), boy h */
function mob(g,h,c,dark,beret,face){
  const u=h/10;
  el(g,0,0,3*u,.9*u,"rgba(20,30,60,.22)");
  rr(g,-2*u,-2.4*u,1.6*u,2.4*u,.7*u,dark);rr(g,.4*u,-2.4*u,1.6*u,2.4*u,.7*u,dark);
  rr(g,-2.4*u,-5.6*u,4.800*u,4*u,2*u,c);
  el(g,-2.6*u,-3.8*u,.8*u,1.4*u,dark);el(g,2.6*u,-3.8*u,.8*u,1.4*u,dark);
  el(g,0,-7*u,2.500*u,2.400*u,c);el(g,-.8*u,-7.900*u,.9*u,.6*u,"rgba(255,255,255,.45)");
  if(face){el(g,-.9*u,-6.800*u,.55*u,.7*u,"#fff");el(g,.9*u,-6.800*u,.55*u,.7*u,"#fff");el(g,-.8*u,-6.600*u,.28*u,.4*u,"#222");el(g,.8*u,-6.600*u,.28*u,.4*u,"#222");
    g.strokeStyle="#5a0d0d";g.lineWidth=.45*u;g.beginPath();g.moveTo(-1.700*u,-8*u);g.lineTo(-.4*u,-7.400*u);g.moveTo(1.700*u,-8*u);g.lineTo(.4*u,-7.400*u);g.stroke()}
  if(beret){el(g,.2*u,-9*u,2.700*u,1*u,beret);el(g,.2*u,-10*u,.35*u,.5*u,beret)}
}
/* boss: ayak hizası (0,0), boy h */
function boss(g,k,h,t,hit){
  const u=h/100,sw=Math.sin(t*2.2)*2*u;
  el(g,0,0,40*u,8*u,"rgba(20,30,60,.28)");
  g.save();g.translate(0,sw*.4);
  const eye=(x,y,r,c="#ffe14a")=>{el(g,x*u,y*u,r*u,r*u,"#1d1420");el(g,x*u,y*u,r*.55*u,r*.55*u,c)};
  if(k===0){
    const c="#f1ecdc",d="#c9c0a6";
    rr(g,-16*u,-30*u,8*u,30*u,4*u,d);rr(g,8*u,-30*u,8*u,30*u,4*u,d);rr(g,-18*u,-34*u,36*u,9*u,4*u,c);
    rr(g,-3.5*u,-62*u,7*u,32*u,3*u,d);[-58,-50,-42].forEach((y,i)=>rr(g,-(21-i*3)*u,y*u,(42-i*6)*u,5*u,2.500*u,c));
    g.save();g.translate(-21*u,-57*u);g.rotate(.35+sw*.02/u);rr(g,-4*u,0,8*u,34*u,4*u,c);g.restore();g.save();g.translate(21*u,-57*u);g.rotate(-.35-sw*.02/u);rr(g,-4*u,0,8*u,34*u,4*u,c);g.restore();
    el(g,0,-77*u,19*u,16*u,c);rr(g,-10*u,-68*u,20*u,10*u,4*u,c);el(g,-7*u,-77*u,5*u,6*u,"#2a2230");el(g,7*u,-77*u,5*u,6*u,"#2a2230");el(g,-7*u,-76*u,2*u,2.500*u,"#ff4b4b");el(g,7*u,-76*u,2*u,2.500*u,"#ff4b4b");
    poly(g,"#2a2230",[0,-71*u],[-2.500*u,-66*u],[2.500*u,-66*u]);[-6,-2,2,6].forEach(x=>rr(g,(x-.5)*u,-63*u,1.200*u,5*u,0,"#8d8468"));
    poly(g,"#ffc800",[-14*u,-89*u],[-16*u,-102*u],[-7*u,-95*u],[0,-106*u],[7*u,-95*u],[16*u,-102*u],[14*u,-89*u]);
  }else if(k===1){
    rr(g,-24*u,-22*u,18*u,22*u,6*u,"#4b2a2a");rr(g,6*u,-22*u,18*u,22*u,6*u,"#4b2a2a");
    rr(g,-32*u,-70*u,64*u,52*u,18*u,"#5d3431");rr(g,-50*u,-66*u+sw,18*u,46*u,9*u,"#4b2a2a");rr(g,32*u,-66*u-sw,18*u,46*u,9*u,"#4b2a2a");
    g.strokeStyle="#ff8a2a";g.lineWidth=4*u;g.lineJoin="round";g.beginPath();g.moveTo(-20*u,-62*u);g.lineTo(-6*u,-48*u);g.lineTo(-14*u,-36*u);g.lineTo(2*u,-24*u);g.moveTo(-6*u,-48*u);g.lineTo(14*u,-54*u);g.lineTo(24*u,-40*u);g.stroke();
    rr(g,-20*u,-92*u,40*u,30*u,12*u,"#6b3d38");eye(-8,-78,5.500,"#ffb020");eye(8,-78,5.500,"#ffb020");rr(g,-10*u,-70*u,20*u,4*u,2*u,"#ffb020");
    [-14,-5,5,14].forEach((x,i)=>poly(g,i%2?"#ffc23a":"#ff6a1f",[(x-6)*u,-89*u],[x*u+sw*.6,-(104+i%2*6)*u],[(x+6)*u,-89*u]));
  }else if(k===2){
    poly(g,"#2f8f12",[-18*u,-52*u],[-58*u,-88*u-sw],[-52*u,-40*u],[-36*u,-46*u]);poly(g,"#2f8f12",[18*u,-52*u],[58*u,-88*u-sw],[52*u,-40*u],[36*u,-46*u]);
    rr(g,-22*u,-16*u,16*u,16*u,6*u,"#2f8f12");rr(g,6*u,-16*u,16*u,16*u,6*u,"#2f8f12");
    el(g,0,-34*u,26*u,28*u,"#4cc417");el(g,0,-30*u,16*u,21*u,"#d9f7a8");
    el(g,0,-74*u,21*u,18*u,"#4cc417");el(g,0,-66*u,17*u,10*u,"#6fdd2c");el(g,-6*u,-68*u,2*u,2*u,"#1f5f0a");el(g,6*u,-68*u,2*u,2*u,"#1f5f0a");
    eye(-9,-80,5.500);eye(9,-80,5.500);poly(g,"#fff",[-9*u,-60*u],[-6*u,-53*u],[-3*u,-60*u]);poly(g,"#fff",[9*u,-60*u],[6*u,-53*u],[3*u,-60*u]);
    poly(g,"#ffd43b",[-16*u,-86*u],[-20*u,-104*u],[-7*u,-91*u]);poly(g,"#ffd43b",[16*u,-86*u],[20*u,-104*u],[7*u,-91*u]);
  }else{
    g.lineCap="round";g.strokeStyle="#8a43cc";g.lineWidth=11*u;[-42,-25,-9,9,25,42].forEach((x,i)=>{g.beginPath();g.moveTo(x*.4*u,-36*u);g.quadraticCurveTo(x*1.100*u,-26*u+Math.sin(t*3+i)*4*u,x*u+Math.sin(t*3+i)*4*u,-4*u);g.stroke()});
    el(g,0,-64*u,33*u,36*u,"#b56cf5");el(g,-12*u,-84*u,9*u,6*u,"rgba(255,255,255,.35)");eye(-12,-62,8);eye(12,-62,8);
    g.strokeStyle="#4b1f78";g.lineWidth=3.500*u;g.beginPath();g.moveTo(-22*u,-76*u);g.lineTo(-6*u,-70*u);g.moveTo(22*u,-76*u);g.lineTo(6*u,-70*u);g.stroke();el(g,0,-43*u,7*u,4.500*u,"#4b1f78");
  }
  if(hit>0){g.globalCompositeOperation="source-atop"}
  g.restore();
}
function sprite(h,fn){const c=document.createElement("canvas");c.width=h*.9;c.height=h*1.200;const g=c.getContext("2d");g.translate(c.width/2,h*1.100);fn(g,h);return c}
let SP=null;
const sprites=()=>SP||(SP={b:sprite(96,(g,h)=>mob(g,h,"#2f8bff","#1c62d6","#ff4b4b")),r:sprite(96,(g,h)=>mob(g,h,"#ff4646","#c21f2c",null,1)),y:sprite(220,(g,h)=>mob(g,h,"#ffb020","#c97a00",null,1)),c:sprite(220,(g,h)=>mob(g,h,"#35c4ff","#1277d6","#ffc800"))});

/* ---------- SES ---------- */
let AC=null;
function beep(f,d=.08,type="square",v=.05,to){
  if(A().S.oymute)return;
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start();o.stop(t+d)}catch(e){}
}

/* ---------- OYUN ---------- dünya: x -1..1 (yol), z 0 (top) .. 1 (boss) */
const ZG=.34,Z1=.56,Z2=.69,CAP=260,BASE=20;
let R=null;
function make(i){
  const L=LV[i],pool=shuf(L.q().filter(q=>q.w.length));
  const r={i,L,pool,x:0,tx:0,t:0,blue:[],red:[],fx:[],bits:[],hp:L.hp,base:BASE,fire:0,sp:1.5,big:9,streak:0,right:0,wrong:0,miss:[],res:0,ally:!1,end:null,endT:0,hit:0,shake:0,half:!1,moved:!1,pause:!1};
  ask(r);return r;
}
function ask(r){
  const q=r.pool.shift(),left=Math.random()<.5,w=q.w[Math.random()*q.w.length|0];
  r.pool.push(q);
  r.G={q,side:left?0:1,lab:left?[q.a,w]:[w,q.a],st:"wait",t:Math.max(1.7,2.700-r.i*.07),n:0,bad:0};
  r.onAsk&&r.onAsk();
}
const alive=m=>!m.dead;
function add(r,x,z,g,v=1){if(r.blue.length>=CAP){const m=r.blue[Math.random()*r.blue.length|0];m.v+=v;return}r.blue.push({x:clamp(x,-.95,.95),z,g,v,j:rnd(-.05,.05),p:Math.random()*6})}
function pop(r,x,z,c,n=3){if(r.fx.length<160)for(let i=0;i<n;i++)r.fx.push({x,z,vx:rnd(-.5,.5),vy:rnd(40,130),y:8,c,t:.4})}
function enemy(r,n,giant){for(let i=0;i<n;i++)r.red.push({x:rnd(-.6,.6),z:rnd(.9,1),hp:giant?12:1,max:giant?12:1,big:giant,s:giant?.075:rnd(.11,.15),j:rnd(-.12,.12),p:Math.random()*6})}
function good(r){
  const G=r.G;G.st="done";G.ok=!0;G.t=.8;r.right++;r.streak++;
  if(r.L.sos&&!r.ally){r.res++;if(r.res>=4){r.ally=!0;r.say&&r.say("Merci !","Arkadaşın kurtuldu: ikinci top!")}}
  if(r.streak%3===0){r.blue.push({x:r.x,z:.05,g:!0,v:30,big:!0,j:0,p:0});r.say&&r.say("Super !","3 doğru üst üste: şampiyon geliyor!")}
  r.onGood&&r.onGood(G.q);
}
function bad(r){
  const G=r.G,q=G.q;G.st="done";G.ok=!1;G.t=2;r.wrong++;r.streak=0;if(!r.miss.includes(q))r.miss.push(q);
  const k=r.pool.indexOf(q);if(k>2){r.pool.splice(k,1);r.pool.splice(2,0,q)}
  enemy(r,7+r.i/2|0);r.onBad&&r.onBad(q);
}
const plank=r=>.5*Math.sin(r.t*.9);
function step(r,dt){
  r.t+=dt;r.hit=Math.max(0,r.hit-dt);r.shake=Math.max(0,r.shake-dt);
  for(const f of r.fx){f.t-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy-=420*dt}r.fx=r.fx.filter(f=>f.t>0);
  if(r.end){r.endT+=dt;return}
  r.x+=(r.tx-r.x)*Math.min(1,dt*16);
  r.fire-=dt;if(r.fire<=0){r.fire+=.16;add(r,r.x+rnd(-.05,.05),.03,!1);if(r.ally)add(r,r.x+rnd(-.12,.12),.01,!1);r.kick=.1;r.onFire&&r.onFire()}
  r.kick=Math.max(0,(r.kick||0)-dt);
  const G=r.G;
  if(G.st==="wait"){G.t-=dt;if(G.t<=0)G.st="on"}
  else if(G.st==="done"){G.t-=dt;if(G.t<=0)ask(r)}
  r.sp-=dt*r.L.e;while(r.sp<=0){r.sp+=1;enemy(r,1)}
  r.big-=dt;if(r.big<=0){r.big=Math.max(8,14-r.i*.4);enemy(r,1,!0)}
  const px=plank(r),born=[];
  for(const m of r.blue){
    if(m.fall){m.fall+=dt;if(m.fall>.5)m.dead=1;continue}
    const z0=m.z;m.z+=dt*(m.big?.2:.4);m.p+=dt*14;m.x=clamp(m.x+m.j*dt,-.95,.95);
    if(m.z>.78)m.x*=1-dt*2.500;
    if(!m.g&&z0<ZG&&m.z>=ZG){
      m.g=!0;const s=m.x<0?0:1,live=G.st==="on"||(G.st==="done"&&G.ok);
      if(live&&s===G.side){for(let i=1;i<r.L.k;i++)born.push([m.x+rnd(-.16,.16),m.z+rnd(-.035,.02),m.v]);if(G.st==="on"&&++G.n>=12)good(r)}
      else if(G.st==="on"){m.dead=1;pop(r,m.x,m.z,"#2f8bff",2);if(++G.bad>=6)bad(r)}
    }
    if(r.L.br&&!m.big&&m.z>Z1&&m.z<Z2&&Math.abs(m.x-px)>.52){m.fall=.01;continue}
    if(m.z>=.985&&!m.dead){m.dead=1;r.hp-=m.v;r.hit=.12;pop(r,m.x,.97,"#fff",m.big?14:1);r.onHit&&r.onHit(m.big)}
  }
  for(const b of born)add(r,b[0],b[1],!0,b[2]);
  for(const e of r.red){
    if(e.fall){e.fall+=dt;if(e.fall>.5)e.dead=1;continue}
    e.z-=e.s*dt;e.p+=dt*9;e.x=clamp(e.x+e.j*dt,-.88,.88);if(e.z<ZG+.04)e.x+=clamp(r.x-e.x,-1,1)*dt*1.050; /* top hattına yönelirler */
    if(r.L.br&&!e.big&&e.z>Z1&&e.z<Z2&&Math.abs(e.x-px)>.52){e.fall=.01;continue}
    if(e.z<.03){e.dead=1;r.base-=e.big?5:1;r.shake=.25;pop(r,e.x,.05,"#ff4646",6);r.onLeak&&r.onLeak()}
  }
  /* çarpışma: z dilimlerine ayırarak ara */
  const B=Array.from({length:42},()=>[]);
  for(const m of r.blue)if(!m.dead&&!m.fall&&m.z>=0)B[Math.min(40,m.z*40|0)].push(m);
  for(const e of r.red){
    if(e.dead||e.fall)continue;const c=clamp(e.z*40|0,0,40),rad=e.big?.2:.11;
    for(let k=Math.max(0,c-1);k<=c+1&&!e.dead;k++)for(const m of B[k]){
      if(m.dead||Math.abs(m.x-e.x)>rad+(m.big?.12:0)||Math.abs(m.z-e.z)>.022)continue;
      const d=Math.min(m.v,e.hp);e.hp-=d;m.v-=d;if(m.v<=0)m.dead=1;
      if(e.hp<=0){e.dead=1;pop(r,e.x,e.z,e.big?"#ffb020":"#ff4646",e.big?12:2);break}
    }
  }
  r.blue=r.blue.filter(alive);r.red=r.red.filter(alive);
  if(!r.half&&r.hp<r.L.hp/2){r.half=!0;enemy(r,8+r.i);r.shake=.4;r.onRoar&&r.onRoar()}
  if(r.hp<=0){r.hp=0;r.end="win"}else if(r.base<=0){r.base=0;r.end="lose"}
}
const score=r=>r.end!=="win"?0:r.base>=BASE*.7&&r.wrong<=1?3:r.base>=BASE*.4&&r.wrong<=4?2:1;

/* ---------- SAHNE ---------- */
function draw(r,g,W,H){
  const cx=W/2,yT=H*.335,yB=H*.86,hw=Math.min(W*.47,H*.34),s1=.4;
  const P=(x,z)=>{const s=1/(1+1.500*z);return[cx+x*hw*s,yT+(yB-yT)*(s-s1)/(1-s1),s]};
  r.P=P;r.hw=hw;
  const SPR=sprites(),still=r.still;
  g.save();
  if(r.shake>0&&!still)g.translate(rnd(-4,4),rnd(-4,4));
  /* gök, kum, kanyon */
  let gr=g.createLinearGradient(0,0,0,yT);gr.addColorStop(0,"#5cc3ff");gr.addColorStop(1,"#d3f1ff");g.fillStyle=gr;g.fillRect(-9,-9,W+18,yT+18);
  /* ufukta Paris */
  g.fillStyle="rgba(255,255,255,.75)";for(let i=0;i<9;i++)g.fillRect(i*W/8-12,yT-10-(i*37%23),W/11,40);
  const ex=W*.13;poly(g,"#fff",[ex-1.500,yT-74],[ex+1.500,yT-74],[ex+5,yT-34],[ex+17,yT+4],[ex+9,yT+4],[ex,yT-14],[ex-9,yT+4],[ex-17,yT+4],[ex-5,yT-34]);g.fillRect(ex-9,yT-32,18,4);
  gr=g.createLinearGradient(0,yT,0,H);gr.addColorStop(0,"#f3c985");gr.addColorStop(1,"#d99a4e");g.fillStyle=gr;g.fillRect(-9,yT,W+18,H-yT+9);
  for(let i=0;i<9;i++){const z=i/9+.03,sd=i%2?1:-1,[x,y,s]=P(sd*(1.32+(i%3)*.16),z);el(g,x,y,26*s,8*s,"rgba(120,70,20,.25)");el(g,x,y-7*s,20*s,14*s,i%3?"#b9783a":"#7cba4a");el(g,x-5*s,y-11*s,8*s,5*s,"rgba(255,255,255,.18)")}
  /* yol */
  const quad=(a,b,z0,z1,c)=>{const p=P(a,z0),q=P(b,z0),u=P(b,z1),v=P(a,z1);poly(g,c,p,q,u,v)};
  const road=(z0,z1)=>{const [,y0,s0]=P(0,z0),e=11*s0;const p=P(-1.060,z0),q=P(1.060,z0);poly(g,"#8b93a8",p,q,[q[0],y0+e],[p[0],y0+e]);quad(-1.060,1.060,z0,z1,"#c9d0df");quad(-1,1,z0,z1,"#eef1f7");for(let z=Math.ceil(z0*12)/12;z<z1;z+=1/12)quad(-1,1,z,Math.min(z1,z+.006),"rgba(120,135,170,.2)")};
  if(r.L.br){
    road(Z2,1.080);const a=P(-1.500,Z1),b=P(1.500,Z1),c=P(1.500,Z2),d=P(-1.500,Z2);poly(g,"#5b3a22",[-9,a[1]],[W+9,b[1]],[W+9,c[1]],[-9,d[1]]);poly(g,"#3a2415",[-9,a[1]],[W+9,b[1]],[W+9,b[1]-(b[1]-c[1])*.5],[-9,a[1]-(a[1]-d[1])*.5]);
    const px=plank(r);quad(px-.52,px+.52,Z1,Z2,"#c98a45");for(let i=0;i<5;i++){const z=Z1+(Z2-Z1)*i/5;quad(px-.52,px+.52,z,z+.004,"#7f5223")}
    road(-.13,Z1);
  }else road(-.13,1.080);
  /* boss */
  const [bx,by]=P(0,1.030),bh=Math.min(H*.16,hw*.95)*(r.end==="win"?Math.max(0,1-r.endT*1.200):1);
  if(bh>1){g.save();g.translate(bx+(r.hit>0&&!still?rnd(-2,2):0),by);if(r.end==="win")g.rotate(r.endT*.7);boss(g,r.L.b,bh,still?0:r.t,r.hit);g.restore()}
  /* çamurdaki arkadaş */
  if(r.L.sos&&!r.ally){
    const k=r.res/4,z=.2,[mx,my,ms]=P(1.180-k*.2,z),q=P(r.x,0);
    el(g,mx,my,34*ms,13*ms,"#6b4423");g.strokeStyle="#5a4632";g.lineWidth=3;g.beginPath();g.moveTo(q[0],q[1]-14);g.quadraticCurveTo((q[0]+mx)/2,Math.max(q[1],my)+6,mx,my-18*ms);g.stroke();
    g.save();g.beginPath();g.rect(mx-60,my-200,120,200);g.clip();g.translate(mx,my+(26-26*k)*ms+(still?0:Math.sin(r.t*7)*1.500));mob(g,60*ms,"#35c4ff","#1277d6","#ffc800");g.restore();el(g,mx,my+3*ms,30*ms,8*ms,"#7d5230");
    label(g,`À l’aide ! ${r.res}/4`,Math.min(mx,W-52),my-66*ms,12,"#fff","#d13b3b");
  }
  /* kapılar + herkes, arkadan öne */
  const all=[];for(const m of r.blue)all.push([m.z,0,m]);for(const e of r.red)all.push([e.z,1,e]);all.push([ZG,2]);all.sort((a,b)=>b[0]-a[0]);
  for(const [z,k,m] of all){
    if(k===2){gates(r,g,P,hw);continue}
    const [x,y,s]=P(m.x,z),im=k?(m.big?SPR.y:SPR.r):(m.big?SPR.c:SPR.b),h=(m.big?84:30)*s*hw/170*1.200,w=h*.75;
    const hop=still?0:Math.abs(Math.sin(m.p))*2.500*s,f=m.fall?m.fall*160*s:0;
    if(m.fall)g.globalAlpha=Math.max(0,1-m.fall*2);
    g.drawImage(im,x-w/2,y-h*.917-hop+f,w,h);g.globalAlpha=1;
    if(k&&m.big){rr(g,x-20*s,y-h-4,40*s,6*s,3*s,"rgba(0,0,0,.35)");rr(g,x-20*s,y-h-4,40*s*m.hp/m.max,6*s,3*s,"#ff4b4b")}
  }
  for(const f of r.fx){const [x,y,s]=P(f.x,f.z);g.globalAlpha=Math.min(1,f.t*4);el(g,x,y-f.y*s,4*s,4*s,f.c)}g.globalAlpha=1;
  /* boss canı */
  const bw=Math.min(180,W*.46),hy=H<700?by+4:by-bh-20;
  if(r.end!=="win"){rr(g,cx-bw/2-3,hy-3,bw+6,22,11,"rgba(20,28,60,.8)");if(r.hp>0)rr(g,cx-bw/2,hy,Math.max(16,bw*r.hp/r.L.hp),16,8,"#ff4b4b");txt(g,Math.ceil(r.hp)+"",cx,hy+8.500,13,"#fff")}
  /* top */
  const cannon=(x,big)=>{const [qx,qy]=P(x,0),u=hw/170*(big?1:.72),k=(r.kick||0)*50*u;g.save();g.translate(qx,qy+22*u);
    el(g,0,14*u,44*u,11*u,"rgba(20,30,60,.25)");rr(g,-40*u,-10*u,16*u,26*u,6*u,"#26304f");rr(g,24*u,-10*u,16*u,26*u,6*u,"#26304f");
    rr(g,-28*u,-16*u,56*u,30*u,12*u,"#1c62d6");rr(g,-28*u,-16*u,56*u,16*u,12*u,"#2f8bff");
    rr(g,-15*u,-50*u+k,30*u,44*u,12*u,"#1c62d6");rr(g,-15*u,-50*u+k,12*u,44*u,9*u,"#4aa0ff");rr(g,-19*u,-56*u+k,38*u,13*u,6.500*u,"#26304f");el(g,0,-51*u+k,12*u,4*u,"#0d142b");
    rr(g,-12*u,-2*u,8*u,11*u,1,"#2446c7");rr(g,-4*u,-2*u,8*u,11*u,1,"#fff");rr(g,4*u,-2*u,8*u,11*u,1,"#ff4b4b");g.restore()};
  if(r.ally)cannon(clamp(r.x+(r.x>0?-.42:.42),-1,1),!1);cannon(r.x,!0);
  g.restore();
}
const F=(px,w=900)=>`${w} ${px}px Nunito,system-ui,sans-serif`;
function txt(g,s,x,y,px,c,line){g.font=F(px);g.textAlign="center";g.textBaseline="middle";if(line){g.lineJoin="round";g.lineWidth=px*.26;g.strokeStyle=line;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)}
function label(g,s,x,y,px,c,bg){g.font=F(px);const w=g.measureText(s).width+16;rr(g,x-w/2,y-px*.95,w,px*1.900,px*.95,bg);txt(g,s,x,y,px,c)}
function gates(r,g,P,hw){
  const G=r.G;
  for(let i=0;i<2;i++){
    const a=P(i?.03:-.98,ZG),b=P(i?.98:-.03,ZG),x=a[0],w=b[0]-a[0],h=Math.max(64,hw*.44),y=a[1]-h,m=x+w/2;
    let c="#2f8bff",al=.8;if(G.st==="wait")al=.62;if(G.st==="done"){c=i===G.side?"#3fae00":G.ok?"#8b93a8":"#e23b3b"}
    g.globalAlpha=al;rr(g,x,y,w,h,10,c);g.globalAlpha=1;g.strokeStyle="#fff";g.lineWidth=3;g.beginPath();g.roundRect(x+1.500,y+1.500,w-3,h-3,9);g.stroke();
    const s=G.lab[i];let L=[s],px=25;g.font=F(px);
    if(g.measureText(s).width>w-14&&s.includes(" ")){const k=s.lastIndexOf(" ",Math.ceil(s.length/2)+2)>0?s.lastIndexOf(" ",Math.ceil(s.length/2)+2):s.indexOf(" ");L=[s.slice(0,k),s.slice(k+1)];px=21}
    g.font=F(px);const mw=Math.max(...L.map(l=>g.measureText(l).width));if(mw>w-14)px=Math.max(11,px*(w-14)/mw);
    const ty=y+h*.38;L.forEach((l,j)=>txt(g,l,m,ty+(j-(L.length-1)/2)*px*1.050,px,"#fff","rgba(10,30,80,.55)"));
    txt(g,G.st==="done"?(i===G.side?`✓ ×${r.L.k}`:"✗"):`×${r.L.k}`,m,y+h*.81,17,"#ffe14a","rgba(10,30,80,.55)");
  }
}

/* ---------- EKRAN ---------- */
let root=null,raf=0,last=0,keys={},toastT=0;
const $=s=>root.querySelector(s);
function open(i){
  close(!0);
  root=document.createElement("div");root.id="oy";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label","Kelime Ordusu, bölüm "+(i+1));
  root.innerHTML=`<div class="oyw"><canvas></canvas><div class="oyh"><div class="oyr"><button data-oy="pause" aria-label="Duraklat">❚❚</button><b>${i+1}. ${esc(LV[i].t)}</b><span class="oyl" role="img"></span><button data-oy="mute"></button></div><div class="oyq" aria-live="polite"></div></div><div class="oyt" hidden></div><div class="oyhint">◀ Topu sürükle ▶</div><div class="oym" hidden></div></div>`;
  document.body.append(root);document.documentElement.style.overflow="hidden";
  const r=R=make(i),still=matchMedia("(prefers-reduced-motion:reduce)").matches;r.still=still;
  r.onAsk=()=>{const G=r.G;$(".oyq").className="oyq";$(".oyq").innerHTML=`<b>${esc(G.q.p)}</b>${G.q.n?`<small>${esc(G.q.n)}</small>`:""}<span class="vh">Sol kapı: ${esc(G.lab[0])}. Sağ kapı: ${esc(G.lab[1])}.</span>`};
  const show=(q,c,m)=>{$(".oyq").className="oyq "+c;$(".oyq").innerHTML=`<b>${m} ${esc(q.s)}</b><small>${esc(q.n||q.p)}</small>`};
  r.onGood=q=>{show(q,"ok","✓");beep(660,.1,"triangle",.09);setTimeout(()=>beep(990,.16,"triangle",.09),90);if(!A().S.oymute)A().say(q.s)};
  r.onBad=q=>{show(q,"no","Doğrusu:");beep(200,.3,"sawtooth",.06,90)};
  r.onHit=big=>{const t=performance.now();if(big||t-(r.ht||0)>90){r.ht=t;beep(big?120:260,big?.3:.04,"square",big?.08:.018)}};
  r.onLeak=()=>{beep(130,.22,"sawtooth",.07,60);hearts()};r.onRoar=()=>beep(90,.6,"sawtooth",.09,45);
  r.say=(a,b)=>{const t=$(".oyt");t.innerHTML=`<b lang="fr">${a}</b>${b}`;t.hidden=!1;toastT=2};
  r.onAsk();hearts();mute();size();keys={};last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
  $('[data-oy="pause"]').focus({preventScroll:true});
}
function hearts(){const p=Math.max(0,R.base/BASE),e=$(".oyl");e.innerHTML=`♥<i><u style="width:${p*100}%"></u></i>`;e.setAttribute("aria-label",`Can: ${Math.max(0,R.base)} / ${BASE}`)}
function mute(){const m=A().S.oymute,b=$('[data-oy="mute"]');b.textContent=m?"🔇":"🔊";b.setAttribute("aria-label",m?"Sesi aç":"Sesi kapat")}
function size(){if(!root)return;const c=$("canvas"),b=c.parentElement.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);R.W=b.width;R.H=b.height;c.width=b.width*d;c.height=b.height*d;c.getContext("2d").setTransform(d,0,0,d,0,0)}
function loop(t){
  if(!root)return;
  const dt=Math.min(.05,(t-last)/1000);last=t;
  if(!R.pause){
    const k=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);if(k){R.tx=clamp(R.tx+k*dt*2.600,-.9,.9);moved()}
    step(R,dt);
    if(toastT>0&&(toastT-=dt)<=0)$(".oyt").hidden=!0;
    if(R.end&&R.endT>1.100&&!R.shown){R.shown=!0;finish()}
  }
  draw(R,$("canvas").getContext("2d"),R.W,R.H);
  raf=requestAnimationFrame(loop);
}
function moved(){if(!R.moved){R.moved=!0;$(".oyhint").remove()}}
function modal(h){const m=$(".oym");m.innerHTML=`<div>${h}</div>`;m.hidden=!1;m.querySelector("button")?.focus({preventScroll:true})}
function pause(on){if(!root||R.end)return;R.pause=on;if(on)modal(`<h3>Duraklatıldı</h3><button class="btn red" data-oy="resume">Devam et</button><button class="btn alt" data-oy="again">Baştan başla</button><button class="btn alt" data-oy="exit">Bölümlere dön</button>`);else{$(".oym").hidden=!0;last=performance.now()}}
function finish(){
  const n=score(R),S=A().S,win=R.end==="win",old=stars(R.i);
  if(win){S.game={...(S.game||{}),[R.i]:Math.max(old,n)};A().reward(!0);A().save();[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.18,"triangle",.09),i*120))}
  modal(`<h3>${win?"Bravo !":"Bu sefer olmadı"}</h3><div class="oybig" role="img" aria-label="${n} yıldız">${st3(n)}</div><p>${win?`${BN[R.L.b]} yenildi. +10 puan`:"Kırmızılar topa ulaştı."}<br>${R.right} doğru, ${R.wrong} yanlış</p>
  ${R.miss.length?`<ul>${R.miss.slice(0,6).map(q=>`<li><b lang="fr">${esc(q.s)}</b><span>${esc(q.n||q.p)}</span></li>`).join("")}</ul>`:""}
  ${win&&R.i<LV.length-1?`<button class="btn red" data-oy="next">Sonraki bölüm</button>`:""}<button class="btn ${win?"alt":"red"}" data-oy="again">Tekrar oyna</button><button class="btn alt" data-oy="exit">Bölümlere dön</button>`);
}
function close(quiet){if(!root)return;cancelAnimationFrame(raf);root.remove();root=null;document.documentElement.style.overflow="";A().stop();if(!quiet)A().render()}

document.addEventListener("click",e=>{
  const l=e.target.closest("[data-oylv]");if(l){open(+l.dataset.oylv);return}
  const b=root&&e.target.closest("[data-oy]");if(!b)return;const a=b.dataset.oy;
  if(a==="pause")pause(!0);else if(a==="resume")pause(!1);else if(a==="again")open(R.i);else if(a==="next")open(R.i+1);else if(a==="exit")close();
  else if(a==="mute"){A().S.oymute=!A().S.oymute;A().save();A().stop();mute()}
});
const drag=e=>{if(!root||R.pause||R.end||e.target.closest?.("button,.oym"))return;if(e.type==="pointermove"&&e.pointerType!=="mouse"&&!e.buttons)return;const b=$("canvas").getBoundingClientRect();if(!R.hw)return;R.tx=clamp((e.clientX-b.left-b.width/2)/(R.hw*.92),-.9,.9);moved()};
addEventListener("pointerdown",drag);addEventListener("pointermove",drag);
addEventListener("keydown",e=>{if(!root)return;if(e.key==="Escape"){if(R.end)close();else pause(!R.pause)}else if(/^Arrow(Left|Right)$|^[ad]$/.test(e.key)){keys[e.key]=1;e.preventDefault()}
  else if(e.key==="Tab"){const f=[...root.querySelectorAll(R.pause||R.shown?".oym button":".oyh button")],i=f.indexOf(document.activeElement);if(f.length){e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}}});
addEventListener("keyup",e=>{delete keys[e.key]});addEventListener("blur",()=>{keys={}});
addEventListener("resize",size);document.addEventListener("visibilitychange",()=>{if(document.hidden)pause(!0)});

const css=document.createElement("style");css.textContent=`
.oycard{display:flex;align-items:center;gap:12px;width:100%;max-width:640px;margin:0 auto 14px;padding:12px 14px;border:0;border-radius:22px;text-align:left;color:#fff;background:linear-gradient(120deg,#1c62d6,#35a4ff);box-shadow:0 5px 0 #174fa8;font-family:inherit;cursor:pointer}
.oycard>span:nth-child(2){flex:1;min-width:0}.oycard small{display:block;font-size:11px;font-weight:900;letter-spacing:.08em}.oycard b{font-size:19px;font-weight:900}.oycard em{display:block;font-style:normal;font-size:13px}
.oyb{flex:none;display:grid;place-items:center;width:54px;height:46px;border-radius:12px;border:3px solid #fff;background:#3fae00;font-weight:900;font-size:21px}.oys{font-weight:900;white-space:nowrap}
.oygrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:18px 12px;margin-top:18px}
.oylv{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:20px 8px 12px;border:0;border-radius:22px;background:var(--card);color:var(--ink);box-shadow:0 0 0 2px var(--line),0 5px 0 var(--line);font-family:inherit;text-align:center;cursor:pointer}
.oylv.nx{box-shadow:0 0 0 3px #3fae00,0 6px 0 #318800}.oylv canvas{width:108px;height:90px;border-radius:16px;background:color-mix(in srgb,var(--c) 22%,transparent);margin-bottom:6px}
.oylv .no{position:absolute;top:-10px;min-width:44px;padding:2px 10px;border-radius:99px;background:#318800;color:#fff;font-weight:900}.oylv b{font-size:15px;font-weight:900;line-height:1.200}.oylv small{color:var(--mute);font-size:12px;flex:1}
.oylv .st i,.oybig i{font-style:normal;color:var(--line);font-size:20px}.oylv .st i.on,.oybig i.on{color:#f5b400}
#oy{position:fixed;inset:0;z-index:90;background:#0e1630;display:flex;justify-content:center;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.oyw{position:relative;width:100%;max-width:560px;height:100%;overflow:hidden}.oyw canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.oyh{position:absolute;left:0;right:0;top:0;padding:calc(8px + env(safe-area-inset-top)) 10px 0}.oyr{display:flex;align-items:center;gap:8px;color:#fff}
.oyr button{flex:none;width:44px;height:44px;border:0;border-radius:14px;background:rgba(14,22,48,.72);color:#fff;font-size:16px;font-weight:900}.oyr>b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:900;color:#10244f}
.oyl{display:flex;align-items:center;gap:5px;padding:6px 10px;border-radius:99px;background:rgba(14,22,48,.72);color:#ff7a7a;font-weight:900}.oyl i{width:62px;height:9px;border-radius:9px;background:rgba(255,255,255,.25);overflow:hidden}.oyl u{display:block;height:100%;background:#58cc02;transition:width .2s}
.oyq{position:relative;margin:6px auto 0;width:fit-content;max-width:100%;padding:6px 18px 7px;border-radius:18px;background:#fff;color:#16213f;text-align:center;box-shadow:0 4px 0 rgba(14,22,48,.25)}.oyq b{display:block;font-size:21px;font-weight:900;line-height:1.150}.oyq small{display:block;font-size:13px;font-weight:700;color:#4d5875}
.oyq.ok{background:#d7ffb8;color:#235200}.oyq.no{background:#ffdfe0;color:#8f1414}.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.oyt{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:max-content;max-width:88%;padding:10px 18px;border-radius:18px;background:#ffc800;color:#3d2c00;text-align:center;font-weight:800;font-size:14px;pointer-events:none}.oyt b{display:block;font-size:24px;font-weight:900}
.oyhint{position:absolute;left:0;right:0;bottom:calc(10px + env(safe-area-inset-bottom));text-align:center;color:#3d2206;font-weight:900;font-size:16px;pointer-events:none}
.oym{position:absolute;inset:0;display:grid;place-items:center;padding:16px;background:rgba(14,22,48,.6);overflow:auto;touch-action:auto}.oym>div{width:min(330px,100%);padding:20px;border-radius:26px;background:var(--card);color:var(--ink);text-align:center}
.oym h3{font-size:26px;font-weight:900;margin:0 0 8px}.oym .btn{width:100%;margin-top:10px;justify-content:center}.oybig i{font-size:46px}.oym ul{list-style:none;margin:10px 0 0;padding:0;text-align:left;font-size:14px}.oym li{display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-bottom:1px solid var(--line)}.oym li span{color:var(--mute);text-align:right}
[hidden].oym,[hidden].oyt{display:none}
@media(max-height:560px){.oyq{margin-top:-44px}.oyr>b{visibility:hidden}}`;
document.head.append(css);
return{page,card,paint,LV,make,step,score,get run(){return R}};
})();
