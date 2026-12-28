/* ================= Ekranı kaplayan konuşma, kısa NPC'ler, sessiz defter, rütbeli kule martıları ================= */
/* Hangi konuşma hangi resimle anlatılır. Resim yoksa o anki sahnenin görüntüsü arkaya konur */
const RESM={avlu:"-",kapiac:"-",dukkan:"p2-anlat",plan:"p2-plan",oy1:"p2-plan",oy2:"p2-plan",cati:"p2-catison",harac1:"p2-harac",harac2:"p2-harac",harac3:"p2-harac",bosluk:"p2-bos",hey:"p2-safak",isksn1:"p2-safak",isksn2:"p2-safak"},
 RESF={yemek:"p2-yemek",donus:"p2-plan",bos:"p2-bos",balik:"p2-soba",iskele:"p2-safak",karga:"p2-anlat",toplan:"p2-toplan"};
const RUT=1.15;/* rütbeli martının boy çarpanı, telefonda da bundan tanınır */
{const s=document.createElement("style");s.textContent=`
#diy{position:fixed;inset:0;z-index:8;background:#070b12;overflow:hidden;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none}
#diy .r{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0;transform-origin:50% 0;image-rendering:pixelated;animation:diz 16s linear both}@keyframes diz{from{transform:scale(1.01)}to{transform:scale(1.1)}}
#diy .g{position:absolute;inset:0;background:linear-gradient(rgba(7,11,18,.1) 22%,rgba(7,11,18,.93) 74%)}#diy.kon .g{background:rgba(7,11,18,.88)}#diy.kon .r{animation:none}
#diy .k{position:absolute;left:max(26px,env(safe-area-inset-left));right:max(26px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));display:flex;gap:20px;align-items:center;max-width:860px;margin:0 auto}
#diy.kon .k{top:0;bottom:0}
#diy .k canvas{width:112px;height:112px;flex:none;background:#33445c;box-shadow:0 0 0 3px #a08a58,0 0 0 6px #140d12;image-rendering:pixelated}
#diy b{display:block;font-weight:400;font-size:22px;line-height:1;color:#ffd76a}#diy.kotu b{color:#ff9a7a}#diy p{margin-top:8px;font-size:29px;line-height:1.2;color:#f8f1de;min-height:3.6em;text-shadow:0 2px 0 #070b12}
#diy.kon .k canvas{width:138px;height:138px}#diy .n{position:absolute;top:max(14px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;gap:6px}#diy .n i{width:20px;height:7px;background:#26334a;box-shadow:0 0 0 2px #0a0e16}#diy .n i.d{background:#e8b03a}
#diy em{position:absolute;right:max(26px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));font-style:normal;font-size:17px;color:#ffd76a;animation:dye .9s steps(2) infinite}@keyframes dye{50%{opacity:.35}}
#diy.bek p{color:#b9c6d8}#diy.bek em{display:none}
@media(max-height:360px){#diy p{font-size:22px}#diy .k canvas{width:84px;height:84px}#diy.kon .k canvas{width:100px;height:100px}#diy b{font-size:19px}}
body.diy #hud,body.diy #soz,body.diy #ic,body.diy #tost{visibility:hidden}
#npc{inset:0;left:0;transform:none;width:auto;z-index:7;background:rgba(7,11,18,.975);box-shadow:none;border:0;padding:max(14px,env(safe-area-inset-top)) max(30px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(30px,env(safe-area-inset-left));grid-template-columns:auto minmax(0,1fr);--w:1;justify-content:center;align-content:center;gap:16px 22px}
#npc>div:first-of-type,#mini.secmeli>div:first-of-type{max-width:640px}#npc canvas{width:128px;height:128px;box-shadow:0 0 0 3px #a08a58,0 0 0 6px #140d12}#npc b{font-size:22px;line-height:1;color:#ffd76a}#npc span{font-size:26px;line-height:1.2;margin-top:8px;min-height:3.6em}#npc #nses{display:none}#nx{position:absolute;right:max(16px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));font-size:18px;padding:10px 14px}#nsec{grid-column:1/-1}#nsec .btn{font-size:20px;padding:12px 16px}
#mini.secmeli{inset:0;left:0;transform:none;width:auto;z-index:7;background:rgba(7,11,18,.975);box-shadow:none;border:0;padding:max(14px,env(safe-area-inset-top)) max(30px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(30px,env(safe-area-inset-left));grid-template-columns:auto minmax(0,1fr);--w:1;grid-template-areas:"y m" "c c" "s s" "b b";justify-content:center;align-content:center;gap:12px 22px}
#mini.secmeli #myz{width:120px;height:120px;box-shadow:0 0 0 3px #a08a58,0 0 0 6px #140d12}#mini.secmeli #mad{font-size:21px;line-height:1.1}#mini.secmeli #mac{font-size:25px;line-height:1.2;margin-top:8px;min-height:3.6em}#mini.secmeli #mx{position:absolute;right:max(16px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top))}#mini.secmeli #ms .btn{font-size:20px;padding:12px 14px}#mini.secmeli #mb{display:none}
@media(max-height:360px){#npc span,#mini.secmeli #mac{font-size:21px}#npc canvas{width:92px;height:92px}#mini.secmeli #myz{width:88px;height:88px}#nsec .btn,#mini.secmeli #ms .btn{font-size:17px;padding:9px 12px}}
#defb.yeni:after{content:"";position:absolute;right:-5px;top:-5px;width:11px;height:11px;background:#ffd23f;box-shadow:0 0 0 2px #140d12}
#dl .ekip span{color:#cfe9b8}#kcb.acil{background:#e8b03a!important;color:#2a1c0a!important;animation:dye .22s steps(2) infinite}`;document.head.append(s);}

/* ---------- Oda sahibi: konuşmayı telefonlara yollar, herkes bitirince devam eder ---------- */
{const SOHBET0=Host.sohbet,SIM0=Host.sim,DATA0=Host.data,SAHNE0=Host.sahne,GOREV0=Host.gorev,DARBE0=Host.darbe,ATLA0=Host.atla;
Object.assign(Host,{ diy:[], dyn:0,
 /* Konuşan kim: [yüz, ad, düşman mı] */
 konusan(k){if(typeof k==="string"){const p=this.pl[k];return [k,ROLE[k].name+(p&&!p.bot&&p.name?" · "+p.name:""),0];}if(k&&k.kim){const n=NPCM[k.kim];return [k.kim,n.ad,n.boy===118?1:0];}if(k)return ["marti",k.n==="yemekhane"?"Aşçı martı":"Asker martı",1];return [0,"",0];},
 diyalog(L,{o,kim,res=0,son,kon=0}={}){const P=(kim?kim.map(r=>this.pl[r]):this.on().filter(p=>p.o===o)).filter(p=>p&&p.on&&!p.bot&&!p.kacti),S=L.map(([k,w])=>[...this.konusan(k),w]),i=++this.dyn;
  for(const p of P)p.dyO=1;const D={i,ph:this.ph,t:Date.now(),kal:P.map(p=>p.id),kim:P.map(p=>p.id),S,res,kon,top:S.reduce((t,s)=>t+sure(s[3])*1.7,14)*1000,son,bos:!P.length};this.diy.push(D);for(const r of D.kim)this.to(r,{t:"diy",i,L:S,res,kon});if(!P.length)D.top=1200;return 0;},
 diySim(now){if(!this.diy.length)return;for(const D of this.diy){if(D.ph!==this.ph){D.bit=1;for(const r of D.kim){this.to(r,{t:"diyson",i:D.i});if(this.pl[r])this.pl[r].dyO=0;}continue;}const n=D.kal.length;D.kal=D.kal.filter(r=>this.pl[r]&&this.pl[r].on&&!this.pl[r].bot);if((!D.kal.length&&!D.bos)||now-D.t>D.top){D.bit=1;for(const r of D.kim){this.to(r,{t:"diyson",i:D.i});if(this.pl[r])this.pl[r].dyO=0;}if(D.son)D.son();}else if(n!==D.kal.length||D.say!==D.kal.length){D.say=D.kal.length;for(const r of D.kim)if(!D.kal.includes(r))this.to(r,{t:"diyb",i:D.i,kal:D.kal});}}this.diy=this.diy.filter(D=>!D.bit);},
 /* Sahne konuşmaları. Kavga ortasındaki laflar ekrana girmez */
 soh2(ad,o,son,kim){const key=typeof ad==="string"?ad:"",L=(Array.isArray(ad)?ad:SOZ2[ad]).filter(([k])=>typeof k!=="string"||(this.pl[k]&&this.pl[k].on&&(this.pl[k].o===o||this.pl[k].bot&&o==="dukkan")));if(!son)return 0;if(!L.length||this.sav&&this.sav[o]){this.sonra(L.length?1:.2,son);return 0;}return this.diyalog(L,{o,kim,son,res:RESM[key]==="-"?0:RESM[key]||(kim?0:RESF[this.ph])||0,kon:kim&&!RESM[key]?1:0});},
 sohbet(gec,L,son){if(!son)return SOHBET0.call(this,gec,L.slice(0,1));const K=L.filter(([k])=>typeof k!=="string"||(this.pl[k]&&this.pl[k].on&&!this.pl[k].kacti)),bit=()=>{for(const l of L)if(l[2])l[2]();son();};if(this.ph==="rihtim"||K.length<2){if(K.length)SOHBET0.call(this,gec,K.slice(0,1));this.sonra(gec+(K.length?1.6:.1),bit);return 0;}this.sonra(gec,()=>this.diyalog(K,{kim:ROLES.map(r=>r.id),res:RESF[this.ph]||0,son:bit}));return 0;},
 data(c,d){const e=this.conns.get(c.peer);if(e&&d&&d.t==="diyok"){const D=this.diy.find(D=>D.i===d.i);if(D)D.kal=D.kal.filter(r=>r!==e.role);const p=this.pl[e.role];if(p){p.son=Date.now();}return;}if(e&&d&&d.t==="kaldir"){const p=this.pl[e.role];if(p&&!p.down&&Date.now()-(p.kalT||0)>330){p.kalT=Date.now();this.kaldir(p);}return;}
  DATA0.call(this,c,d);if(d&&d.t==="join"&&e&&e.role)for(const D of this.diy)if(D.kal.includes(e.role))this.to(e.role,{t:"diy",i:D.i,L:D.S,res:D.res,kon:D.kon});},
 sahne(ph){for(const p of Object.values(this.pl)){if(p.bay){p.bay=0;p.down=0;p.hp=Math.max(25,p.hp);}if(ph==="yemek")p.kon=1;}SAHNE0.call(this,ph);if(ph==="yemek")for(const p of Object.values(this.pl))p.kon=1;},
 atla(){for(const D of this.diy){for(const r of D.kim){this.to(r,{t:"diyson",i:D.i});if(this.pl[r])this.pl[r].dyO=0;}}const V=this.diy;this.diy=[];const ph=this.ph;ATLA0.call(this);if(this.ph===ph)for(const D of V)if(D.son)D.son();},
 sim(dt){const now=Date.now();SIM0.call(this,dt);this.diySim(now);this.baySim(now);},
 gorev(p){if(p.bay)return {q:"BAYILDIN",a:"Bir arkadaşın yanına gelip seni kaldırabilir"};if(!p.down&&!p.shT){const z=this.on().find(q=>q.bay&&q!==p&&q.o===p.o);if(z&&(p.bot||dist(z,p)<104)&&!(p.bot&&this.on().find(q=>q.bot&&!q.down&&q.o===z.o)!==p))return {q:(ROLE[z.id].name+" yerde").toLocaleUpperCase("tr"),a:"Yanına gir, kaldır. Martılara dikkat et",s:[z.o,z.x+(p.bot?34:0),z.y],b:p.bot?"KALDIR":undefined,f:p.bot?()=>this.kaldir(p):undefined};}return GOREV0.call(this,p);},
 /* ---------- Bayılma ve kaldırma ---------- */
 bayilt(p){p.hp=0;p.down=9999;p.bay=Date.now();p.kal=0;p.shT=p.shT||0;this.log(ROLE[p.id].name+" bayıldı: "+ROOMS[p.o].ad);for(const q of this.ins())if(q!==p&&!(q.id==="kavgaci"&&P2[this.ph]&&this.ph!=="iskele"))this.to(q.id,{t:"tost",z:1,a:"YARDIM ET!",w:ROLE[p.id].name+" bayıldı",id:p.id,alt:ROOMS[p.o].ad+". Yanına git, kaldır"});},
 kaldir(p){const z=this.on().find(q=>q.bay&&q!==p&&q.o===p.o&&dist(q,p)<115);if(!z)return;z.kal=(z.kal||0)+1;p.hit=.2;if(z.kal<3){this.ev({k:"iyi",r:z.id,w:"KALDIR "+z.kal+"/3"});return;}const s=p.id==="cansimidi"&&this.srg>0;if(s)this.srg--;Object.assign(z,{bay:0,down:0,hp:s?45:22,seen:Date.now(),grT:Date.now()+2500,kal:0});p.gorev++;p.sikke+=5;this.ev({k:"iyi",r:z.id,w:s?"SARILDI":"AYAĞA KALKTI"});},
 /* Kimse gelmezse yarım dakika sonra kapının yanında kendine gelir */
 baySim(now){for(const p of this.on())if(p.bay&&now-p.bay>(this.ins().some(q=>q!==p&&q.id!=="kavgaci")?32000:9000)){Object.assign(p,{bay:0,down:0,hp:15,grT:now+3000});const k=p.o==="kuleic"?[522,440]:FIN[this.ph]&&p.o==="kuleonu"?[430,530]:Object.values(ROOMS[p.o].kapi)[0].in;this.koy(p,p.o,...k);this.ev({k:"yazi",r:p.id,w:"KENDİNE GELDİN"});}},
 /* ---------- Rütbeli martı: çembere gireni kovalar, normal ve güçlü vurur ---------- */
 rutbe(m,gr){Object.assign(m,{rt:1,uysal:0,byk:RUT,hp:42,max:42,gr,gr0:gr,av:null,vr:null,yor:0,nv:0,cool:.4});return m;},
 darbe(m,n,ek={}){if(!m||!m.rt)return DARBE0.call(this,m,n,ek);if(m.hp<=0)return;const guc=(ek.sr||0)>=.9;DARBE0.call(this,m,n,{...ek,k:guc?(ek.k||180)*.55:0});if(guc){m.vr=null;m.yor=.8;}if(!m.av&&this.pl[ek.r]&&!this.pl[ek.r].bot){m.av=ek.r;m.avT=Date.now();m.bek=.2;}if(m.hp<=0){m.av=null;m.vr=null;this.ev({k:"yazi",r:ek.r,w:"YERE SERDİN! ÇABUK KAÇ"});}},
 bekci(m,dt,now){const don=FIN[this.ph]?now<(this.fn.don||0):now<(this.isT2||0);m.gr=!FIN[this.ph]&&don?34:m.gr0;if(don){m.av=null;m.vr=null;m.st="walk";m.back=true;return;}
  if(m.yor>0){m.yor-=dt;m.st="walk";return;}
  const gz=p=>FIN[this.ph]?this.gizliF(p):this.gizli(p),Y=this.yem;if(Y&&Y.o===m.o&&dist(m,Y)<420){m.av=null;m.vr=null;const l=dist(Y,m)||1;m.f=Y.x>m.x?1:-1;if(l>46)move(m,(Y.x-m.x)/l,(Y.y-m.y)*1.6/l,170,dt);return;}
  if(!m.av){const t=this.on().find(p=>p.o===m.o&&!p.bot&&!p.down&&!p.kacti&&!p.dyO&&now-(p.grT||0)>0&&dist(p,m)<m.gr&&!gz(p));if(t){m.av=t.id;m.avT=now;m.bek=.5;m.vr=null;m.nv=0;m.cool=.1;m.f=t.x>m.x?1:-1;m.back=false;this.ev({k:"dikkat",m:m.i});}}
  if(m.av){const t=this.pl[m.av],d=t?dist(t,m):1e9;if(!t||!t.on||t.bot||t.o!==m.o||t.down||t.dyO||d>330||now-m.avT>15000||(!m.vr&&gz(t)&&d>70)){m.av=null;m.vr=null;m.bek=0;m.dur=.8;return;}
   if(m.bek>0){m.bek-=dt;m.f=t.x>m.x?1:-1;return;}
   if(m.vr){m.vr.t-=dt;if(m.vr.t>0)return;const g=m.vr.g;m.vr=null;m.cool=g?1:.7;if(now<(t.kcT||0)||d>(g?132:100)){this.ev({k:"siy",r:t.id});m.yor=g?1.9:.8;m.avT=now;return;}
    const n=g?52:24;t.hp=Math.max(0,t.hp-n);if(g){t.itX=1;}if(!t.hp&&this.nazar(t)){t.hp=45;t.kcT=now+1500;m.yor=1.6;}this.ev({k:"hasar",r:t.id,hp:t.hp,n});if(g)this.ev({k:"gurultu",o:m.o,x:t.x,y:t.y-40,w:"GÜM!",g:10});if(!t.hp){this.bayilt(t);m.av=null;m.dur=1.4;}return;}
   m.cool-=dt;if(d>80){const l=d||1;move(m,(t.x-m.x)/l,(t.y-m.y)*1.6/l,206,dt);return;}
   m.f=t.x>m.x?1:-1;m.back=false;if(m.cool<=0){const g=m.nv>=2||Math.random()<(m.nv?.6:.35);m.nv=g?0:m.nv+1;m.vr={g,t:g?1.05:.5};this.ev({k:"cop",m:m.i,f:m.f,g:g?1:0,s:m.vr.t});}return;}
  if(!m.yolu)return;if(m.dur>0){m.dur-=dt;return;}const [x,y]=m.yolu[m.yi],l=Math.hypot(x-m.x,(y-m.y)*1.6);if(l<10){m.yi=(m.yi+1)%m.yolu.length;m.dur=1;}else move(m,(x-m.x)/l,(y-m.y)*1.6/l,92,dt);}
});}

/* ---------- Telefon ---------- */
const diyEl=()=>{let K=$("diy");if(!K){K=document.createElement("div");K.id="diy";K.className="hide";K.innerHTML='<div class="z"></div><div class="g"></div><div class="n"></div><div class="k"><canvas width="48" height="48"></canvas><div style="flex:1"><b></b><p></p></div></div><em>DOKUN ▸</em>';K.onpointerdown=e=>{e.preventDefault();Client.diyIleri();};document.body.append(K);}return K;};
/* Arkadaki görüntü: varsa çizim, yoksa o an oyunda ne görünüyorsa */
const diyRes=(K,res)=>{const z=K.querySelector(".z");z.textContent="";if(res&&SPL[res]){const i=new Image();i.src=SPL[res].src;i.className="r";z.append(i);return;}const c=document.createElement("canvas");c.className="r";c.width=Math.round(cv.width/2);c.height=Math.round(cv.height/2);const q=c.getContext("2d");q.imageSmoothingEnabled=false;try{q.drawImage(cv,0,0,c.width,c.height);}catch(e){}z.append(c);};
const yazBit=e=>{if(!e._w||e.textContent===e._w)return false;clearInterval(e._y);e.textContent=e._w;return true;};
{const DATA0=Client.data,TICK0=Client.tick,DEF0=Client.defter,TOST0=Client.tost;
Object.assign(Client,{ dq:[], dya:null,
 data(d){if(d.t==="diy"){if(!this.dq.some(q=>q.i===d.i)&&!(this.dya&&this.dya.i===d.i))this.dq.push(d);return;}if(d.t==="diyb"){if(this.dya&&this.dya.i===d.i)this.diyBek(d.kal);return;}if(d.t==="diyson"){this.dq=this.dq.filter(q=>q.i!==d.i);if(this.dya&&this.dya.i===d.i)this.diyKapat();return;}
  /* Başkasının lafı ekrana girmez: sadece kendi sözün ve dibindeki martı */
  if(d.t==="ev"&&d.k==="soz"&&this.me){const m=d.m!==undefined?this.gl.get(d.m):null;if(d.r?d.r!==this.role:!(m&&m.o===this.me.o&&dist(m,this.me)<230))return;}
  if(d.t==="tost"&&!d.z&&!["GELİYOR","HABER GİTTİ","YANINDA","ULAŞILAMIYOR","ŞİMDİ GELEMİYOR"].includes(d.a)&&!/şimdi gelemiyor$/.test(d.a||""))return;if(d.t==="tost"){TOST0.call(this,d.a,d.w,d.id,d.alt);return;}
  if(d.t==="ev"&&d.k==="dikkat"){const m=this.gl.get(d.m);if(m){m.dk=performance.now();if(m.o===this.me.o)SES.cal("acit",.6);}return;}
  DATA0.call(this,d);},
 /* Haberler ekrana değil deftere */
 tost(a,w,id,alt){if(a==="SES")TOST0.call(this,a,w,id,alt);},
 tanis(){},
 diyAc(d){this.kapat();this.miniKapat();$("map").classList.add("hide");$("defter").classList.add("hide");this.touch=null;this.dya={i:d.i,L:d.L,n:-1,t:0};const K=diyEl();K.className=d.kon?"kon":"";diyRes(K,d.res);K.querySelector(".n").textContent="";for(const _ of d.L)K.querySelector(".n").append(document.createElement("i"));document.body.classList.add("diy");this.diyIleri(1);},
 diyIleri(ilk){const D=this.dya,K=diyEl(),p=K.querySelector("p");if(!D||D.bek)return;const now=performance.now();if(!ilk&&now-D.t<140)return;D.t=now;if(!ilk&&yazBit(p))return;D.n++;if(D.n>=D.L.length){D.bek=1;this.send({t:"diyok",i:D.i});this.diyBek([]);return;}
  const [y,ad,kt,w]=D.L[D.n],c=K.querySelector(".k canvas");K.classList.toggle("kotu",!!kt);c.style.display=y?"":"none";if(y)face(c,IM[y]?y:"marti");K.querySelector("b").textContent=ad;p._w=w;yaz(p,w,17);[...K.querySelectorAll(".n i")].forEach((e,i)=>e.classList.toggle("d",i<=D.n));if(!ilk)SES.cal("dugme",.5);},
 diyBek(L){const K=diyEl(),p=K.querySelector("p");if(!this.dya||!this.dya.bek)return;K.classList.add("bek");clearInterval(p._y);p._w="";K.querySelector("b").textContent="BEKLE";p.textContent=L.length?"Hâlâ okuyan: "+L.map(r=>{const o=this.pl.get(r);return ROLE[r].name+(o&&o.name?" · "+o.name:"");}).join(", "):"Arkadaşların okuyor";K.querySelector(".k canvas").style.display="none";},
 diyKapat(){this.dya=null;clearInterval(diyEl().querySelector("p")._y);diyEl().className="hide";document.body.classList.remove("diy");},
 tick(dt,now){if(!this.dya&&this.dq.length&&!this.sly&&!document.getElementById("afisler"))this.diyAc(this.dq.shift());if(this.dya||this.nk){this.touch=null;for(const k in keys)if(/^(w|a|s|d|arrow.*)$/.test(k))keys[k]=0;}
  const me=this.me;this.kld=me&&!me.down&&!me.kacti&&P2[this.ph]&&!this.savC()?[...this.pl.values()].find(p=>p.down&&p.hp<=0&&p.o===me.o&&dist(p,me)<108)||null:null;this.bky=me&&!me.down?[...this.gl.values()].some(m=>m.byk===RUT&&m.o===me.o&&m.hp>0&&dist(m,me)<300):false;TICK0.call(this,dt,now);},
 /* Bu kişide bana ait, henüz alınmamış bilgi */
 bilgi(n){const d=this.df,Y=this.yanda(n);if(!d)return [];return n.s.map((q,i)=>[q,i]).filter(([q,i])=>!this.sorulan[n.id+i]&&sorGor(q,this.role,Y,this.ph)&&(q.ip||q.ver||q.rol===this.role)&&(!q.ister||d.br[q.ister]===1)&&(!q.du)&&!(q.ip&&(d.ben.includes(q.ip)||d.takim.some(t=>t[0]===q.ip)))).slice(0,2);},
 konus(n){this.miniKapat();this.me.f=n.x>=this.me.x?1:-1;const S=n.ac[this.ph==="serbest"?"son":this.ph]||n.ac._,ozel=n.id==="arda"&&this.role==="kavgaci"&&P2[this.ph]&&!FIN[this.ph],B=ozel?n.s.map((q,i)=>[q,i]).filter(([q,i])=>!this.sorulan[n.id+i]).slice(0,2):this.bilgi(n),ar=this.ph==="serbest"&&this.aranan(n);
  this.send({t:"konustu",n:n.id});if(!B.length&&!ar){const w=(S.match(/^.*?[.!?…]+(?=\s|$)/)||[S])[0];const e=n.e||(n.e={id:n.id,x:n.x,y:n.y,o:n.o});say(e,w);return;}
  this.nk=n;$("map").classList.add("hide");$("calls").classList.add("hide");document.body.classList.add("sohbet");face($("npc").querySelector("canvas"),n.id);$("npc").querySelector("b").textContent=n.ad;$("npc").classList.remove("hide");this.soyle([S]);},
 soyle(L){const p=$("npc").querySelector("span"),son=L.length<2;p._w=L[0];yaz(p,L[0],15);this.acik=son;this.sira=L;if(son)this.sorular();else{$("nsec").textContent="";this.dug("DEVAM",()=>this.soyle(L.slice(1)),"gold");}this.nf=0;},
 sorular(){const n=this.nk;if(!n)return;$("nsec").textContent="";const ozel=n.id==="arda"&&P2[this.ph],B=ozel?n.s.map((q,i)=>[q,i]).filter(([q,i])=>!this.sorulan[n.id+i]).slice(0,2):this.bilgi(n),Y=this.yanda(n),ar=this.ph==="serbest"&&this.aranan(n);
  if(ozel&&(this.ozl=(this.ozl||0)+1)>3)B.length=0;for(const [q,i] of B){const al=sorAl(q,this.role,Y,this.ph);this.dug(q.q,()=>{this.sorulan[n.id+i]=1;this.send({t:"npc",n:n.id,i});const c=al?q.c:q.red;this.soyle(c.length>2?[c[0],c[c.length-1]]:c);},al?"":"kilit");}
  if(ar&&!Y.includes(ar[0]))this.dug(ROLI[ar[0]]+" çağır",()=>this.cagir(ar[0],n.id),"cag");this.dug(B.length?"KAPAT":"TAMAM",()=>this.kapat(),B.length?"az":"gold");if($("nsec").children.length%2)$("nsec").lastChild.classList.add("tam");},
 defter(){DEF0.call(this);const L=$("dl"),Y=this.y2||{},K=this.kt||{},S=[];for(const k in SONUC2)if(Y[k]&&SONUC2R[k]&&SONUC2R[k]!==this.role)S.push([SONUC2R[k],...SONUC2[k]]);if(!P2[this.ph])for(const k in K)if(KATKI[k]&&k!==this.role)S.push([k,KATKI[k][0],KATKI[k][1]]);for(const [r,a,b] of S.slice(-12).reverse()){const e=document.createElement("div"),s=document.createElement("span"),m=document.createElement("em");e.className="ekip";s.textContent=a+". "+b;m.textContent=ROLE[r].name;e.append(s,m);L.append(e);}this.dfn=this.dfs();$("defb").classList.remove("yeni");this.dok();},
 dfs(){return Object.keys(this.y2||{}).filter(k=>this.y2[k]&&SONUC2[k]&&SONUC2R[k]!==this.role).length+(this.df?this.df.takim.length:0);}
});
/* Ekip haberleri gelince sadece defter düğmesinde küçük bir nokta yanar */
Client.sonuclar=function(Y){this.y2=Y;const n=this.dfs();if(this.dfn===undefined)this.dfn=n;$("defb").classList.toggle("yeni",n>this.dfn);};
Client.katkilar=function(K){this.kt=K;};
$("npc").addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;const p=$("npc").querySelector("span");if(yazBit(p))return;if(Client.sira&&Client.sira.length>1)Client.soyle(Client.sira.slice(1));});
$("mini").addEventListener("pointerdown",e=>{const s=Client.mini;if(!s||!MINI[s.k].secmeli||e.target.closest("button"))return;if(yazBit($("mac")))return;if(s.gecF){clearTimeout(s.gecT);const f=s.gecF;s.gecF=null;f();}});
}
/* Seçmeli konuşmalar: cevap dokununca geçer, acelesi olmayan okuyabilir */
/* Oda sahibine ulaşmayan bir hamle küçük oyunu kilitlemesin */
{const MT0=Client.miniTik;Client.miniTik=function(dt,now){const s=this.mini;if(s&&s.bek&&(s.bit2||s.bt2)){if(s.bkI!==s.i){s.bkI=s.i;s.bkT=now;}else if(now-Math.max(s.bek,s.bkT||0)>2200){s.bit2=0;s.bt2=0;s.bek=0;}}MT0.call(this,dt,now);};}
const secBek=(s,f,ms)=>{s.gecF=()=>{s.gecF=null;if(Client.mini===s)f();};clearTimeout(s.gecT);s.gecT=setTimeout(()=>{const g=s.gecF;if(g)g();},ms);};
for(const k in MINI){const M=MINI[k];if(M.sor&&M.sec&&M.secmeli)M.sec=function(s,i){if(mBek(s)||s.sus)return;const c=this.R[s.sr].s[i],son=c[1]&&s.sr>=s.n-1;s.sus=1;mGonder(s,{r:i});Client.miniSec([]);Client.miniMetin("Sen: "+c[0]);secBek(s,()=>{Client.miniMetin(c[2]);SES.cal(c[1]===1?"not":"dugme");secBek(s,()=>{s.sus=0;if(son)return Client.miniKapat();if(this.R[s.i])this.sor(s);else Client.miniKapat();},sure(c[2])*1000+1500);},900);};}
/* Rütbeli martı: altın rütbe, güçlü vuruştan önce kabarma ve kapanan halka */
function bekciCiz(oda,now,ents){for(const m of ents)if(m.id==="marti"&&m.byk===RUT&&m.hp>0){const t=m.y-PH*RUT-6;g.fillStyle="#140d12";g.fillRect(m.x-17,t-13,34,15);for(const a of [0,6]){g.strokeStyle="#ffd23f";g.lineWidth=3;g.beginPath();g.moveTo(m.x-12,t-9+a-1);g.lineTo(m.x,t-5+a-1);g.lineTo(m.x+12,t-9+a-1);g.stroke();}
  if(m.hp<m.max){g.fillStyle="#140d12";g.fillRect(m.x-27,t-24,54,8);g.fillStyle="#d9482f";g.fillRect(m.x-25,t-22,50*m.hp/m.max,4);}
  if(m.dk&&now-m.dk<900)label("!",m.x,t-26-Math.sin((now-m.dk)/900*3.14)*10,44,"#ff5a44");
  if(m.gc){const q=(now-m.gc.t)/(m.gc.s*1000);if(q>1.15){m.gc=null;continue;}const u=Math.max(0,Math.min(1,q)),R=m.gc.g?132:88;g.save();g.translate(m.x,m.y);g.scale(1,1/1.6);g.globalAlpha=m.gc.g?.9:.5;g.strokeStyle=m.gc.g?"#ff3b2a":"#ffb52e";g.lineWidth=m.gc.g?6:4;g.beginPath();g.arc(0,0,R,0,7);g.stroke();if(m.gc.g){g.fillStyle="rgba(255,50,30,.28)";g.beginPath();g.arc(0,0,R*u,0,7);g.fill();}g.restore();if(m.gc.g)label(u>.5?"SIYRIL!":"GERİLİYOR",m.x,m.y+R/1.6+24,u>.5?30:19,u>.5?"#ffe06a":"#ff9a7a");}}
 const b=$("kcb"),a=MODE!=="host"&&ents.some(m=>m.gc&&m.gc.g&&Client.me&&dist(m,Client.me)<170&&now-m.gc.t>m.gc.s*420);if(b.classList.contains("acil")!==a)b.classList.toggle("acil",a);}
const YERDE=(ents)=>{for(const p of ents)if(ROLE[p.id]&&p.down&&!p.npc&&p.hp<=0)etk("BAYILDI",p.x,p.y-66,"#ff9a7a",1);};
