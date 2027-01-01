/* ================= Ekip birbirini tanıyor: motor ================= */
/* tn: 49 haneli yazı (16'lık). i. kişinin j. kişi hakkında bildikleri: 1 tanışma, 2 derdi, 4 asıl hikâye, 8 bir şey daha */
const TNI=r=>ROLES.findIndex(x=>x.id===r), tnBak=(Y,i,j)=>parseInt((Y&&Y.tn||"")[TNI(i)*7+TNI(j)]||"0",16), SBIT=(s,r)=>s==="A"?2:r==="lafebesi"?8:4;
const OGR={dert:[["metalci","lafebesi",6],["lafebesi","metalci",2]],cati:[["haritaci","firca",2],["firca","haritaci",2]],harac3:[["cansimidi","elicabuk",2]]};
{const SH=Host.sahne,GR=Host.gorev,SM=Host.sim,S2=Host.soh2,AT=Host.atla;
const ad=r=>ROLE[r].name, HK=Host.herkese,SN=Host.sonra,DT=Host.data;
Object.assign(Host,{
 /* Resimli anlatım: herkes izledi ya da geçtiyse kalan süre beklenmez */
 herkese(m,f){HK.call(this,m,f);if(m&&m.t==="slayt"){const A=this.ins().filter(p=>!f||f(p)).map(p=>p.id);this.slB={tum:A,kal:[...A],ph:this.ph,top:sTop(m.l),t:Date.now(),f:null};}},
 sonra(s,f){const B=this.slB;if(!B||B.f||Date.now()-B.t>40||s<B.top-.01||s>B.top+1.5)return SN.call(this,s,f);let d=0;B.ek=s-B.top;B.f=()=>{if(d)return;d=1;if(this.slB===B)this.slB=null;f();};return SN.call(this,s,B.f);},
 slBak(r){const B=this.slB;if(!B||!B.kal.length)return;B.kal=B.kal.filter(k=>k!==r&&this.pl[k]&&this.pl[k].on&&!this.pl[k].bot);if(!B.kal.length&&B.f)SN.call(this,Math.max(.3,B.ek),()=>{if(this.slB===B&&this.ph===B.ph)B.f();});},
 data(c,d){if(d&&d.t==="slyok"){const e=this.conns.get(c.peer);if(e&&e.role)this.slBak(e.role);return;}DT.call(this,c,d);},
 ogren(i,j,b){if(i===j)return;const Y=this.y2,t=(Y.tn||"0".repeat(49)).split(""),k=TNI(i)*7+TNI(j);t[k]=(parseInt(t[k],16)|b).toString(16);Y.tn=t.join("");},
 hepsiOgren(j,b){for(const r of ROLES)this.ogren(r.id,j,b);},
 sahne(ph){this.slB=null;SH.call(this,ph);if(!P2[ph]||!this.y2)return;const Y=this.y2;if(!Y.tn)for(const r of ROLES)this.hepsiOgren(r.id,1);
  /* Sonraki bölümlerden başlayan da arada konuşulanları bilir */
  if(FIN[ph]||FTH[ph])for(const k in OGR)for(const o of OGR[k])this.ogren(...o);if(FTH[ph])this.hepsiOgren("kavgaci",2);
  if(ph==="balik"||ph==="fates"||ph==="fdam")for(const p of Object.values(this.pl)){p.shN=0;p.tep=0;}},
 soh2(a,o,son,kim){const L=OGR[a];return S2.call(this,a,o,L&&son?()=>{for(const q of L)this.ogren(...q);son();}:son,kim);},
 /* Yanındaki arkadaşına bir şey sor */
 sohG(p,s){if(p.shT)return {q:"DİNLE",a:""};const H=this.on(),L=H.filter(q=>q!==p&&q.o===p.o&&!q.down&&SOHB[s][q.id]&&!(tnBak(this.y2,p.id,q.id)&SBIT(s,q.id))).sort((a,c)=>dist(a,p)-dist(c,p)),t=L[0],B=H.filter(q=>!q.bot&&q!==p&&!q.shN&&q.o===p.o).map(q=>ad(q.id)).join(", ");if(!t){p.shN=p.shN||1;return {q:"HERKESLE KONUŞTUN",a:B?"Hâlâ konuşan: "+B:""};}
  return {q:p.shN?"İSTERSEN BİRİYLE DAHA KONUŞ":"BİR ARKADAŞINLA KONUŞ",a:p.shN?(B?"Hâlâ konuşan: "+B:"Birazdan kalkacaksınız"):ad(t.id)+(s==="A"?" hakkında az şey biliyorsun":" daha her şeyi anlatmadı"),s:[t.o,t.x+(p.x>=t.x?40:-40),t.y+6],b:ad(t.id).toLocaleUpperCase("tr")+" İLE KONUŞ",f:()=>this.sohK(p,t,s)};},
 sohK(p,t,s){if(p.shT||dist(p,t)>150)return;p.shT=1;const L=(SOHO[s+":"+p.id+">"+t.id]||SOHB[s][t.id]).map(([k,w])=>[k==="S"?p.id:t.id,w]);this.soz(t.id,L[1][1]);this.diyalog(L,{kim:[p.id],kon:1,son:()=>{p.shT=0;p.shN=(p.shN||0)+1;this.ogren(p.id,t.id,s==="A"?2:SBIT(s,t.id)|2);this.log(ad(p.id)+", "+ad(t.id)+" ile konuştu");}});},
 gorev(p){const ph=this.ph,k=this.fn&&this.fn.k,B=this.slB;if(B&&B.kal.length&&B.tum.includes(p.id)&&!B.kal.includes(p.id))return {q:"BEKLE",a:"Hâlâ izleyen: "+B.kal.map(ad).join(", ")};
  if(ph==="balik"&&k===3&&!p.bot&&!p.hzr&&p.id!=="kavgaci"&&!p.bay&&(!p.shN||p.shT||this.on().some(q=>!q.bot&&q.id!=="kavgaci"&&!q.shN))){const g=this.sohG(p,"A");if(g.f||p.shT)return g;}
  if(ph==="fates"&&k===5){if(p.bot)return {q:"",a:"",s:["carsi",520+TNI(p.id)*46,540+(TNI(p.id)%2)*40]};return this.sohG(p,"B");}
  if(ph==="fdam"&&k===3){if(p.tep)return {q:"BEKLE",a:"Düşünen: "+(this.on().filter(q=>!q.tep).map(q=>ad(q.id)).join(", ")||"yok")};const l=p.id==="lafebesi",z=this.pl.lafebesi;return {q:l?"SON BİR ŞEY SÖYLE":"LAF EBESİ SUSTU",a:l?"Herkes sana bakıyor":"Ne diyeceğini sen seç, herkes duyacak",s:l||!z?["damlar",620,540]:["damlar",z.x+(p.x>=z.x?40:-40),z.y+6],b:l?"KONUŞ":"CEVAP VER",m:"tepki_"+p.id,i:0,n:1,f:d=>{p.tep=1+Math.max(0,Math.min(2,p.bot?0:d.r|0));this.y2["l_"+p.id]=p.tep;}};}
  return GR.call(this,p);},
 sim(dt){SM.call(this,dt);if(this.slB)this.slBak();const ph=this.ph,F=this.fn,now=Date.now();if(!F||!P2[ph])return;const H=this.on(),I=H.filter(p=>!p.bot);
  if(ph==="karga"&&F.k>=1&&!F.og){F.og=1;this.hepsiOgren("kavgaci",2);}
  /* Sobanın başında: konuşan varken vapur beklesin */
  if(ph==="balik"&&F.k===3){F.t0=F.t0||now;if(now-F.t0<100000&&I.some(p=>p.id!=="kavgaci"&&(!p.shN||p.shT)))F.t=now;}
  if(ph==="fdam"&&F.k===3){const t=now-F.t;if(H.every(p=>p.tep||p.bot&&t>4000)||t>70000){F.k=4;const L=ROLES.map(r=>r.id).filter(r=>r!=="lafebesi"&&this.pl[r]&&this.pl[r].on).map(r=>[r,TEPKI[r][(this.pl[r].tep||1)-1]]),z=this.pl.lafebesi;this.sonra(.8,()=>this.soh2([...L,["lafebesi",TEPKI.lafebesi[(z&&z.tep||1)-1]],...SOZ2.fbaca],"damlar",()=>this.sahne("fates")));}}
  if(ph==="fates"&&F.k===5){const t=now-F.t,b=I.every(p=>p.shN)&&!I.some(p=>p.shT);if(b&&!F.bt)F.bt=now;if(!b)F.bt=0;if(!I.length&&t>1500||F.bt&&now-F.bt>9000||t>110000&&!I.some(p=>p.shT)||t>150000){F.k=6;for(const p of H)p.shT=0;this.sonra(.3,()=>this.soh2("fyat","carsi",()=>this.sahne("fson")));}}},
 /* Damda oturup dinleme: önce herkes bulduğunu söyler, sonra Laf ebesi anlatır */
 lafAnlat(){const Y=this.y2;this.yerles("damlar",620,540,this.on());this.soh2([...(SOZ2["fmes"+(Y.k_mesaj||1)]||[]),...SOZ2.fizler],"damlar",()=>{this.herkese({t:"slayt",l:"flaf"});this.sonra(sTop("flaf")+.5,()=>{this.hepsiOgren("lafebesi",6);this.fn.k=3;this.fn.t=Date.now();});});},
 atla(){this.slB=null;if(this.ph==="fdam")this.hepsiOgren("lafebesi",6);AT.call(this);}
});}

/* ---------- Telefon: defterin EKİP sayfası ---------- */
{const DF=Client.defter,DS=Client.dfs;
const say=(Y,r)=>ROLES.reduce((t,q)=>t+[...tnBak(Y,r,q.id).toString(2)].filter(c=>c==="1").length,0)+(IZLAF[r]&&Y&&Y[IZLAF[r][0]]?1:0);
{const s=document.createElement("style");s.textContent=`#dtab{display:flex;gap:8px;flex:none}#dtab .btn{position:relative}#dtab .btn.sec{background:#e8b03a;color:#241505}#dtab .btn.yeni:after{content:"";position:absolute;right:-5px;top:-5px;width:11px;height:11px;background:#ffd23f;box-shadow:0 0 0 2px #140d12}#defter h1{display:none}
#dl>div.kart{display:grid;grid-template-columns:58px minmax(0,1fr);gap:2px 11px;align-content:start;border-left-color:#a08a58}#dl .kart canvas{width:58px;height:58px;background:#33445c;grid-row:1/9;image-rendering:pixelated}#dl .kart b{font-weight:400;font-size:18px;line-height:1.1;color:#ffd76a}#dl .kart span{font-size:16px;line-height:1.16;margin-top:3px}#dl .kart em{font-size:14px;line-height:1.15;color:#8b98aa}#dl>div.kart.ben{grid-column:1/-1;background:#2c2817;border-left-color:#ffd23f}#dl .kart span.hik{color:#ffe7a6}`;document.head.append(s);}
const TK=Client.tick;
Object.assign(Client,{dsk:0,
 tick(dt,now){TK.call(this,dt,now);if(this.sly)this.slo=1;else if(this.slo){this.slo=0;this.send({t:"slyok"});}},
 dfs(){return DS.call(this)+say(this.y2,this.role);},
 defter(){DF.call(this);let T=$("dtab");if(!T){T=document.createElement("div");T.id="dtab";T.innerHTML='<button class="btn fr">İPUÇLARI</button><button class="btn fr">EKİP</button>';$("defter").firstElementChild.prepend(T);[...T.children].forEach((b,i)=>b.onpointerdown=()=>{SES.cal("dugme");this.dsk=i;this.defter();});}
  if(!P2[this.ph])this.dsk=0;T.style.display=P2[this.ph]?"":"none";const n=say(this.y2,this.role);if(this.tns===undefined)this.tns=0;if(this.dsk)this.tns=n;[...T.children].forEach((b,i)=>{b.classList.toggle("sec",i===this.dsk);b.classList.toggle("yeni",i===1&&!this.dsk&&n>this.tns);});
  if(!this.dsk)return;const L=$("dl"),Y=this.y2||{},el=(k,t,w,c)=>{const e=document.createElement(t);e.textContent=w;if(c)e.className=c;k.append(e);return e;};L.textContent="";L.classList.remove("iki");$("dis").textContent="";
  const kart=r=>{const d=document.createElement("div"),c=document.createElement("canvas"),q=this.pl.get(r),a=r===this.role?this.me&&this.me.name:q&&q.name;d.className="kart"+(r===this.role?" ben":"");c.width=c.height=48;try{face(c,r);}catch(e){}d.append(c);el(d,"b",ROLE[r].name+(r===this.role?" · sen":a?" · "+a:""));L.append(d);return d;};
  {const d=kart(this.role),B=ROLES.filter(r=>r.id!==this.role&&tnBak(Y,r.id,this.role)&6).map(r=>ROLE[r.id].name);el(d,"span",HIK[this.role].sen);el(d,"em",B.length?"Bunu bilen: "+B.join(", "):"Bunu daha kimseye anlatmadın");}
  for(const r of ROLES)if(r.id!==this.role){const d=kart(r.id),b=tnBak(Y,this.role,r.id),f=HIK[r.id].f;if(b&1)el(d,"span",f[0]);if(r.id==="lafebesi"&&!(b&4)&&IZLAF[this.role]&&Y[IZLAF[this.role][0]])el(d,"span",IZLAF[this.role][1]);if(b&2&&!(r.id==="lafebesi"&&b&4))el(d,"span",f[1]);if(b&4)el(d,"span",f[2],"hik");if(b&8)el(d,"span",f[3],"hik");if(b&4);else el(d,"em",b&2?"Gerisini daha anlatmadı":"Daha az tanıyorsun");}
  this.dfn=this.dfs();$("defb").classList.remove("yeni");this.dok();}
});}
