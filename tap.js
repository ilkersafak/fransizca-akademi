/* Kelimeye dokun: anlamı ve (fiilse) çekimleri aşağıdaki kutuda göster */
(()=>{
const FW={je:"ben",j:"ben (je)",tu:"sen",il:"o (eril)",elle:"o (dişil)",on:"biz / insan (genel)",nous:"biz; bizi, bize",vous:"siz; sizi, size",ils:"onlar (eril)",elles:"onlar (dişil)",
moi:"ben, bana",toi:"sen, sana",lui:"ona; o (vurgulu)",eux:"onlar (vurgulu)",me:"beni, bana; kendimi",te:"seni, sana; kendini",se:"kendini, birbirini",m:"beni, bana (me)",t:"seni, sana (te)",s:"kendini (se) / eğer (si)",
le:"eril belirli artikel; onu",la:"dişil belirli artikel; onu",les:"çoğul belirli artikel; onları",l:"le / la’nın kısalmış hali; onu",leur:"onlara; onların",un:"bir (eril)",une:"bir (dişil)",des:"birkaç (belirsiz çoğul); de + les",du:"de + le; biraz (eril)",au:"à + le (-e, -de)",aux:"à + les",
de:"-den, -in; miktar ve olumsuzda “de”",d:"de’nin kısalmış hali",à:"-e, -de",en:"-de, -e; ondan, ondan biraz",y:"oraya, orada; ona",ne:"olumsuzluk (ne … pas)",n:"olumsuzluk (ne)",pas:"değil; adım",plus:"daha; (ne … plus) artık değil",
qui:"kim; -en, -an (özne)",que:"ne; -dığı (nesne); -den (karşılaştırma)",qu:"que’nin kısalmış hali",où:"nerede; -dığı yer / zaman",ou:"ya da",et:"ve",mais:"ama",donc:"bu yüzden",car:"çünkü",si:"eğer; (olumsuz soruya) evet",c:"bu, şu (ce)",ce:"bu, şu",cet:"bu (eril, ünlü önünde)",cette:"bu (dişil)",ces:"bunlar",ça:"bu, şu (şey)",
mon:"benim",ma:"benim (dişil)",mes:"benim (çoğul)",ton:"senin",ta:"senin (dişil)",tes:"senin (çoğul)",son:"onun; ses",sa:"onun (dişil)",ses:"onun (çoğul)",notre:"bizim",nos:"bizim (çoğul)",votre:"sizin",vos:"sizin (çoğul)",leurs:"onların (çoğul)",
dans:"içinde",sur:"üstünde; hakkında",sous:"altında",avec:"ile",sans:"-sız, -meden",pour:"için",par:"tarafından; ile",chez:"…-in evinde / yanında",est:"être: o … -dir; doğu",a:"avoir: onda var"};
"chocolat=çikolata|photo=fotoğraf|photos=fotoğraflar|droite=sağ|gauche=sol|matinée=sabah vakti|internet=internet|bain=banyo|zéro=sıfır|un=bir (eril)|deux=iki|trois=üç|quatre=dört|cinq=beş|six=altı|sept=yedi|huit=sekiz|neuf=dokuz; yepyeni|dix=on|onze=on bir|douze=on iki|treize=on üç|quatorze=on dört|quinze=on beş|seize=on altı|vingt=yirmi|trente=otuz|quarante=kırk|cinquante=elli|soixante=altmış|cent=yüz|mille=bin|an=yıl|ans=yıl; yaş (j’ai … ans = … yaşındayım)|grand=büyük, uzun boylu|grande=büyük, uzun boylu (dişil)|petit=küçük, kısa boylu|petite=küçük (dişil)|petits=küçükler|bon=iyi, güzel|bonne=iyi, güzel (dişil)|bonnes=iyi (dişil çoğul)|bien=iyi (zarf)|mal=kötü; ağrı|tout=her, bütün|toute=bütün (dişil)|tous=hepsi|toutes=hepsi (dişil)|beau=güzel, yakışıklı|belle=güzel (dişil)|nouveau=yeni|nouvelle=yeni (dişil); haber|vieux=yaşlı, eski|vieille=yaşlı, eski (dişil)|jeune=genç|gros=iri, şişman|long=uzun|longue=uzun (dişil)|longues=uzun (dişil çoğul)|court=kısa|courts=kısa (çoğul)|gentil=nazik, iyi kalpli|content=memnun|heureux=mutlu|fatigué=yorgun|cher=pahalı; sevgili|libre=boş, özgür|seul=yalnız; tek|même=aynı; bile|autre=başka, diğer|chaque=her|quel=hangi|quelle=hangi (dişil)|combien=kaç, ne kadar|comment=nasıl|quand=ne zaman; …-dığında|pourquoi=neden|quoi=ne|très=çok|trop=fazla|beaucoup=çok|peu=az|assez=yeterince; oldukça|aussi=de, da; kadar|moins=daha az|encore=hâlâ; yine|toujours=her zaman|jamais=asla|souvent=sık sık|parfois=bazen|déjà=zaten, çoktan|tard=geç|tôt=erken|ici=burada|là=orada|puis=sonra|alors=o zaman, öyleyse|après=sonra|avant=önce|depuis=-den beri|pendant=boyunca, sırasında|jusqu=-e kadar (jusque)|vers=-e doğru; sularında|entre=arasında|devant=önünde|derrière=arkasında|contre=karşı|hier=dün|demain=yarın|aujourd'hui=bugün|maintenant=şimdi|vraiment=gerçekten|voilà=işte|voici=işte (burada)|oui=evet|non=hayır|merci=teşekkürler|bonjour=merhaba, günaydın|bonsoir=iyi akşamlar|salut=selam|d'accord=tamam|pardon=affedersiniz".split("|").forEach(x=>{const [k,v]=x.split("=");if(!FW[k])FW[k]=v});
const NAMES=["Şimdiki zaman","Passé composé","Imparfait","Yakın gelecek","Gelecek zaman","Koşul kipi","Emir kipi"];
const WHO=["je","tu","il / elle","nous","vous","ils / elles"],IMPW=["tu","nous","vous"];
const norm=s=>s.toLocaleLowerCase("fr").replace(/’/g,"'").trim();
const say=t=>`<button class="say" data-say="${t.replace(/"/g,"&quot;")}" aria-label="Dinle">🔊</button>`;
const bare=f=>norm(f).replace(/^(un |une |le |la |les |des |du |de la |l'|se |s')/,"").trim();
let WM=null,CM=null,CF=null,st=null;
function words(){
  if(WM)return WM;WM=new Map();
  for(const x of dict()){if(x.s)continue;
    for(const part of x.fr.split(/ \/ |, /)){const k=bare(part),full=norm(part);
      for(const key of new Set([k,full])){if(!key)continue;const l=WM.get(key)||WM.set(key,[]).get(key);if(l.length<4&&!l.some(y=>y.tr===x.tr))l.push(x)}}}
  return WM;
}
function verbs(){
  if(CM)return CM;CM=new Map();CF=new Map();
  for(const v of window.CONJ){
    const name=norm(v[0]),bare=name.replace(/^(se |s')/,"");
    if(!CM.has(bare)||name===bare)CM.set(bare,v);CM.set(name,v);
    v[2].forEach((forms,t)=>forms.forEach((f,i)=>{
      const k=norm(f).split(/[ ']/).pop().replace(/-(toi|nous|vous)$/,"").replace(/\/elles?|\(e\)|\(es\)|\(s\)/g,"");
      if(t===3||!k)return;
      const who=t===6?IMPW[i]:forms.length===1?"il":WHO[i],label=t===1?"geçmiş ortaç (passé composé)":NAMES[t]+" · "+who;
      const l=CF.get(k)||CF.set(k,[]).get(k);
      if(t===1&&l.some(h=>h.v===v&&h.t===1))return;
      l.push({v,t,label});
    }));
  }
  return CM;
}
function lookup(w){
  const out={means:[],verbs:[]};
  if(FW[w])out.means.push([w,FW[w]]);
  const M=words();
  const exact=M.get(w)||[];
  exact.forEach(x=>out.means.push([x.fr,x.tr]));
  verbs();
  const add=(v,label)=>{let r=out.verbs.find(r=>r.v===v);if(!r){if(out.verbs.length>=3)return;out.verbs.push(r={v,labels:[]})}if(label&&!r.labels.includes(label))r.labels.push(label)};
  if(!FW[w]||/^(est|a|court|long|content|mal|son)$/.test(w)){
    if(CM.has(w))add(CM.get(w),"mastar");
    (CF.get(w)||[]).forEach(h=>add(h.v,h.label));
    try{verbHits(w).forEach(([,inf,tense,person])=>{const v=CM.get(norm(inf));if(v&&tense!=="mastar")add(v,out.verbs.some(r=>r.v===v)?"":tense+(person?" · "+person:""))})}catch(e){}
  }
  if(!exact.length&&!out.verbs.length&&!FW[w]){
    for(const c of baseForms(w)){const l=M.get(c);if(l){l.forEach(x=>out.means.push([x.fr,x.tr+" (kök hali)"]));break}}
  }
  return out;
}
function phrases(w,ctx){
  const c=" "+norm(ctx).replace(/[^\p{L}'\- ]+/gu," ").replace(/\s+/g," ")+" ",out=[];
  for(const [k,l] of words()){if(out.length>=3)break;
    if(k!==w&&k.includes(" ")&&k.split(/[ ']/).includes(w)&&!/^(un|une|le|la|les|des|du|l'|se|s')[ ']?\S+$/.test(k)&&c.includes(" "+k+" "))out.push([l[0].fr,l[0].tr])}
  return out;
}
const css=document.createElement("style");
css.textContent=`#wpop{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));width:min(560px,calc(100% - 20px));max-height:62vh;overflow:auto;z-index:60;background:var(--card);color:var(--ink);border:2px solid var(--line);border-radius:18px;box-shadow:0 10px 36px rgba(0,0,0,.28);padding:14px 16px;box-sizing:border-box}
@media(min-width:900px){#wpop{bottom:20px}}
#wpop .wh{display:flex;gap:10px;align-items:center;margin-bottom:6px}#wpop .wh b{font-size:22px;flex:1;overflow-wrap:anywhere}
#wpop .wm{padding:5px 0;border-bottom:1px solid var(--line)}#wpop .hitf{background:rgba(28,176,246,.2);font-weight:700}
#wpop table{width:100%}#wpop td{padding:4px 8px}`;
document.head.appendChild(css);
window.tapLookup=lookup;
function close(){document.getElementById("wpop")?.remove();st=null}
function draw(){
  let p=document.getElementById("wpop");
  if(!p){p=document.createElement("div");p.id="wpop";p.setAttribute("role","dialog");p.setAttribute("aria-label","Kelime anlamı");document.body.appendChild(p)}
  const {w,res,ph}=st;
  const table=r=>{const forms=r.v[2][st.t]||[];
    return `<div class="chips" style="margin:8px 0">${NAMES.map((n,t)=>r.v[2][t]?.length?`<button class="chip" data-wt="${t}" aria-pressed="${st.t===t}">${n}</button>`:"").join("")}</div>
    <table><tbody>${forms.map(f=>`<tr><td class="fr${norm(f).split(/[ ']/).pop().replace(/\/elles?|\(e\)|\(es\)|\(s\)/g,"")===w?" hitf":""}">${f}</td></tr>`).join("")}</tbody></table>
    <div class="row" style="margin-top:8px">${say(forms.map(f=>f.replace(/\/elles?|\(e\)|\(es\)|\(s\)/g,"")).join(", ")+".")}<span class="note">bu zamanı dinle</span></div>`};
  p.innerHTML=`<div class="wh"><b class="fr">${w}</b>${say(w)}<button class="chip" data-wx aria-label="Kapat">✕</button></div>
  ${res.means.slice(0,5).map(([f,t])=>`<div class="wm"><b>${f}</b> — ${t}</div>`).join("")}
  ${ph.map(([f,t])=>`<div class="wm"><span class="note">Kalıp:</span> <b>${f}</b> — ${t}</div>`).join("")}
  ${res.verbs.map((r,i)=>`<div class="wm"><span class="note">Fiil:</span> <b>${r.v[0]}</b> — ${r.v[1]}<br><span class="note">${r.labels.slice(0,4).join(" · ")}</span><br><button class="btn alt" data-wc="${i}" style="margin:6px 0">${st.open===i?"Çekimleri gizle":"Çekimleri gör"}</button>${st.open===i?table(r):""}</div>`).join("")}
  ${res.means.length||ph.length||res.verbs.length?"":`<p class="note">Bu kelime uygulamanın sözlüğünde yok.</p>`}`;
}
function wordAt(x,y){
  let node,off;
  if(document.caretPositionFromPoint){const c=document.caretPositionFromPoint(x,y);if(c){node=c.offsetNode;off=c.offset}}
  if(!node&&document.caretRangeFromPoint){const r=document.caretRangeFromPoint(x,y);if(r){node=r.startContainer;off=r.startOffset}}
  if(!node||node.nodeType!==3)return null;
  const s=node.data,isW=ch=>/[\p{L}\p{M}'’\-]/u.test(ch||"");
  let a=off,b=off;while(a>0&&isW(s[a-1]))a--;while(b<s.length&&isW(s[b]))b++;
  if(a===b)return null;
  const rg=document.createRange();rg.setStart(node,a);rg.setEnd(node,b);
  if(![...rg.getClientRects()].some(r=>x>=r.left-4&&x<=r.right+4&&y>=r.top-4&&y<=r.bottom+4))return null;
  let w=norm(s.slice(a,b)).replace(/^[-']+|[-']+$/g,"");
  if(!w)return null;
  /* j'habite, allez-vous: dokunulan parçayı al */
  if(!words().has(w)&&!FW[w]&&/['-]/.test(w)){
    const raw=s.slice(a,b),parts=raw.split(/(?<=['’\-])/);let pos=a,pick=parts[parts.length-1];
    for(const part of parts){if(off<pos+part.length){pick=part;break}pos+=part.length}
    w=norm(pick).replace(/^[-']+|[-']+$/g,"");
  }
  return w||null;
}
document.addEventListener("click",e=>{
  const pop=e.target.closest("#wpop");
  if(pop){const b=e.target.closest("button");if(!b)return;const d=b.dataset;
    if(d.wx!=null)close();
    else if(d.wc!=null){const i=+d.wc;st.open=st.open===i?-1:i;if(st.open===i){const r=st.res.verbs[i],hit=(CF.get(st.w)||[]).find(h=>h.v===r.v);st.t=hit?hit.t:0}draw()}
    else if(d.wt!=null){st.t=+d.wt;draw()}
    return}
  if(!e.target.isConnected)return;
  const box=e.target.closest(".fr,.q,.prompt,td,[lang=fr]");
  if(!box||e.target.closest("button,a,input,textarea,select,label,summary,.blur")){if(st)close();return}
  if(String(getSelection()).trim().includes(" "))return;
  const w=wordAt(e.clientX,e.clientY);
  if(!w){close();return}
  const res=lookup(w),ph=phrases(w,box.textContent);
  if(!res.means.length&&!res.verbs.length&&!ph.length&&!e.target.closest(".fr")){close();return}
  st={w,res,ph,open:-1,t:0};draw();
});
/* sayfa değişince kutuyu kapat */
new MutationObserver(()=>{if(st)close()}).observe(document.getElementById("app"),{childList:true});
})();
