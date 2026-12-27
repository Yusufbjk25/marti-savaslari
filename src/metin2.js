/* ================= İKİNCİ PERDE: metinler ve küçük oyunlar ================= */
/* Konuşma setleri: a karşıdakinin sözü, s [cevap, işe yarar mı, tepki] */
const NOBET=[
 {a:"Dur. Bu yokuş kapalı, geri dön.",s:[["Komutanım, size kahvaltı ayırmışlar, soğuyor.",1,"Kahvaltı mı? Kim ayırmış?"],["Yokuş kapanır mı hiç?",0,"Ben kapattım, kapandı."],["Sadece bakıp çıkacağız.",0,"Bakmak da yasak."]]},
 {a:"Kim ayırmış dedim.",s:[["Okuldaki aşçı martı. Selamı var, \"beni bir o anlar\" dedi.",1,"Aşçı mı? İyi martıdır, geçen hafta bana tuz verdi."],["Bilmem, ben sadece taşıyorum.",0,"Taşıyan, kimden aldığını bilir."],["Akbaba ayırdı.",0,"Akbaba kahvaltı etmez. Yalan söylüyorsun."]]},
 {a:"Peki neredeymiş bu kahvaltı?",s:[["Rıhtımda. Yanında simit de var, sayılmamış.",1,"Sayılmamış simit mi? Siz burada durun, ben bir bakıp geleyim."],["Evde.",0,"Kimin evinde?"],["Şaka yapmıştım.",0,"Martılar şaka sevmez."]]}];
const NURI=[
 {a:"Üç yıl oldu. Hangi yüzle geldin buraya?",s:[["Yüzüm yok. Ama geldim.",1,"En azından bunu biliyorsun."],["Ben bir şey yapmadım.",0,"Yaptın! Kapı kapı gezip haraç topladın!"],["İş için geldim, eskiyi açmayalım.",0,"Bu çarşıda eskiyi açmadan iş olmaz."]]},
 {a:"Defteri sen tutuyordun. Benim adımın karşısına ne yazdın?",s:[["\"Ödeyemez\" yazdım. Yine de istediler.",1,"Demek o sendin. O ay bana kimse gelmedi."],["Hatırlamıyorum.",0,"Ben hatırlıyorum ama."],["Herkese ne yazdıysam onu.",0,"Herkes battı zaten."]]},
 {a:"Neden bıraktın peki?",s:[["Babamın dükkânı da o deftere girdi. O gün kalemi bıraktım.",1,"Babanı bilirim. Kepengi hâlâ kapalı duruyor."],["Az para veriyorlardı.",0,"Bak, hâlâ şaka yapıyor."],["Siz neden ödemeye devam ettiniz?",0,"Çünkü evde çocuk vardı."]]}];
/* Sorguda yanlış cevap yok, sadece huyunu gösterir */
const SORGU=[
 {a:"Adın?",s:[["Sana ne?",1,"Güzel. Deftere \"Sana Ne\" yazdım."],["Soran kim?",1,"Soran benim. Yazan da benim. Şimdiden yoruldum."],["Söylersem bırakacak mısın?",1,"Hayır. Ama yazım güzeldir, doğru yazarım."]]},
 {a:"Yanındakiler kimdi? Altı kişi saydık.",s:[["Ne altısı? Ben tektim.",1,"Tek başına bunca martıyı mı dövdün? Dur, dövmüş de olabilirsin."],["Daha yeni tanıştık, adlarını bilmiyorum.",1,"Adını bilmediğin insanlar için mi bu hale geldin?"],["Söylemem.",1,"Söylersin. Vapurda herkes konuşkan olur."]]},
 {a:"Sabaha karşı Haydarpaşa'ya gidiyorsun. O zamana kadar çalışacaksın.",s:[["Arkadaşlarım beni almaya gelir.",1,"Herkes öyle der. Sandıklar şurada."],["Haydarpaşa'da tanıdıklarım var zaten.",1,"Biliyorum. Listede onların da adı var."],["Sandıklar ağır mı?",1,"Sana ağır gelmez. Kaldır."]]}];
const HABER=[
 {a:"Gak. Pencereden geliyorum. Kısa konuş, kanadım yeni sarıldı. Ne diyeyim onlara?",s:[["Nöbetçiler iki saatte bir değişiyor. O sırada koğuş beş dakika boş.",1,"Beş dakika. Bir karga için ömür, bir insan için az. Söylerim."],["Arka kapının kilidi paslı, önünde kimse durmuyor.",1,"Paslı kilit, boş kapı. Bunu sevdim."],["İyiyim de. Yemek okuldakinden iyi.",1,"Yalan söylüyorsun. Yine de götürürüm."]]},
 {a:"Bir şey daha sığar. Gagam o kadar küçük değil.",s:[["Sabaha karşı beni vapura bindirecekler.",1,"Biliyorum. Ama senden duymaları başka."],["Kendilerini tehlikeye atmasınlar.",1,"Bunu söylersem daha hızlı gelirler. Söylerim."],["Gelirken simit getirsinler.",1,"Senin de aklın karnında. Tanıdık geldi."]]}];
/* Sahnelerdeki sıralı konuşmalar: [kim, söz]. rol adı ya da {kim:npc} */
const SOZ2={
 dukkan:[[{kim:"bilge"},"Altı kişisiniz. Geç kaldınız."],["elicabuk","Bizi mi bekliyordun?"],[{kim:"bilge"},"Seni bekliyordum. Ötekiler hediye."],["lafebesi","Arkadaşımızı Galata'ya götürdüler."],[{kim:"bilge"},"Biliyorum, penceresinden bakıyorlar şu an. Kaşı yarılmış, morali yerinde."],["cansimidi","Onu nasıl çıkarırız?"],[{kim:"bilge"},"Bilirim. Ama ben bedava konuşmam. Selim'in eczanesinde kilitli bir kutu var, onu getirin."],["cansimidi","Selim benim babam."],[{kim:"bilge"},"O zaman yolu biliyorsun. Kapı için de alet lazım, parçası Kapalıçarşı'da. Kule için göz lazım. Bölünün, akşama burada olun."]],
 donus:[["elicabuk","Kutu burada."],[{kim:"bilge"},"Mührü bile sağlam. Güzel el."],["firca","İçinde ne var?"],[{kim:"bilge"},"Benim olan bir şey. Şimdi dinleyin. Arkadaşınız sabaha karşı Karaköy'den vapura bindirilecek. Haydarpaşa'ya gidenden haber gelmiyor."],["haritaci","Nöbet saatleri bende. Arka tarafta kısa bir boşluk var."],["metalci","Alet hazır. Kilit paslıysa açar."],["firca","Belge de tamam. Damgası onlarınkinden güzel oldu."],["lafebesi","Bir parça simidim var. Kapıdakileri bana bırakın."],[{kim:"bilge"},"Güneş batınca çıkın. Kuledekiler hızlıdır, sakın kovalamaca oynamayın."]],
 selim:[["cansimidi","Baba, iyi misin?"],[{kim:"selim"},"İyiyim, sesini alçalt. Memur içeride, kutuları saydı, dolabı kilitledi."],["cansimidi","O dolaptan bir kutu lazım. Arkadaşım için."],[{kim:"selim"},"Dolap tam arkasında. Ihlamura dayanamaz, üç bardakta gözü kapanır."]],
 yuha:[[{kim:"nuri"},"Bakın kim gelmiş! Sen bizi sattın, sen!"],["metalci","Bunlar sana niye bağırıyor?"],["lafebesi","Anlatırım. Önce şu işi bitirelim."]],
 dert:[["metalci","Şimdi anlat."],["lafebesi","Haklılar. Üç yıl önce martılar için kapı kapı haraç topladım. İyi konuşuyordum, işe yarıyordu."],["metalci","Neden yaptın?"],["lafebesi","Babamın dükkânına dokunmayacaklardı. Öyle dediler."],["metalci","Dokundular mı?"],["lafebesi","İlk ona."],["metalci","Benim ustam da öyle gitti. Önce borç, sonra aletler."],["lafebesi","Ustan bana ne derdi?"],["metalci","\"Kırılan şey atılmaz\" derdi. Yürü, akşama yetişelim."]]};
/* Kavgacı sandık taşırken gördükleri */
const GORDU=["Arka kapının kilidi pas içinde. Önünde nöbetçi yok.","Nöbetçi iki saatte bir değişiyor. O sırada koğuş boş kalıyor."];

/* ---------- Yeni küçük oyunlar ---------- */
MINI.laf.R=LAF;
const lafYap=(ad,yuz,R,ek)=>({...MINI.laf,ad,yuz,R,...ek});
MINI.nobet=lafYap("Nöbetçi martı","marti",NOBET); MINI.nuri=lafYap("Nuri Usta","nuri",NURI); MINI.sorgu=lafYap("Subay martı","marti",SORGU); MINI.haber=lafYap("Genç Karga","karga",HABER);
/* ihlamur doldur: basılı tut, çizgide bırak */
MINI.dok={...MINI.sargi,ad:"Ihlamur doldur",yar:"Basılı tut, çizgiye gelince bırak.",
 birak(s){if(!s.bs)return;s.bs=0;if(s.v>=.62&&s.v<=.9)this.tamam(s);else{mSoz(s,s.v<.62?"YARIM KALDI":"TAŞTI","#ff9a7a");s.don=.5;SES.cal("dalga",.5);}},
 tamam(s){mSoz(s,["BİR BARDAK","İKİ BARDAK","GÖZÜ KAPANDI"][s.i]||"TAMAM");SES.cal("is");s.don=.5;s.v=.76;mGonder(s);},
 ciz(q,s,W,H,dt){s.don=Math.max(0,(s.don||0)-dt);if(s.bs){s.v+=dt/1.5;if(s.v>1.04)this.birak(s);}else if(!s.don)s.v=Math.max(0,s.v-dt*3);
  const y0=H-10,h=H-26;for(let i=0;i<s.n;i++){const x=W/2+(i-(s.n-1)/2)*96,v=i<s.i?.76:i===s.i?Math.min(1,s.v):0;q.fillStyle="#b5651d";if(v>0){const u=h*v;q.beginPath();q.moveTo(x-14-8*v,y0-u);q.lineTo(x+14+8*v,y0-u);q.lineTo(x+14,y0);q.lineTo(x-14,y0);q.fill();}q.strokeStyle="#cfe3ef";q.lineWidth=3;q.beginPath();q.moveTo(x-23,y0-h);q.lineTo(x-14,y0);q.lineTo(x+14,y0);q.lineTo(x+23,y0-h);q.stroke();if(i===s.i){q.fillStyle="rgba(79,174,106,.55)";q.fillRect(x-26,y0-h*.9,52,h*.28);if(s.bs){q.fillStyle="#d98a3a";q.fillRect(x-2,0,5,y0-h*v);}}if(i<s.i)mYazi(q,"✓",x,y0-h*.35,18,"#7fd69a");}}};
/* kilit: pimler tek tek oturtulur */
MINI.kilit={...MINI.dov,ad:"Kilidi aç",yar:"Pim yeşile gelince bas.",btn:"OTURT",
 tamam(s){s.don=.45;SES.cal("dugme",1);mSoz(s,s.i>=s.n-1?"AÇILDI!":"PİM OTURDU");s.z=.25+Math.random()*.5;mGonder(s);},
 ciz(q,s,W,H,dt){s.don=Math.max(0,(s.don||0)-dt);if(!s.don)s.t+=dt*(2.6+s.i*.5);const k=H-14;q.fillStyle="#6a5430";q.fillRect(W/2-120,6,240,k);q.fillStyle="#8a7040";q.fillRect(W/2-120,6,240,5);for(let i=0;i<s.n;i++){const x=W/2+(i-(s.n-1)/2)*62;q.fillStyle="#1a1410";q.fillRect(x-15,14,30,k-16);const p=i<s.i?s.oz&&s.oz[i]||.5:i===s.i?this.poz(s):.08;if(i===s.i){q.fillStyle="rgba(79,174,106,.75)";q.fillRect(x-15,14+(k-34)*(s.z-.12),30,(k-34)*.24+14);}q.fillStyle=i<s.i?"#7fd69a":"#d8c48a";q.fillRect(x-11,14+(k-34)*p,22,14);q.fillStyle="#b9a468";q.fillRect(x-3,14+(k-34)*p+14,6,Math.max(0,k-34-(k-34)*p+4));}}};
/* nöbet sayma: nöbetçi dönerken bas */
MINI.say={ad:"Nöbeti say",yar:"Nöbetçi geri döndüğü anda bas.",btn:"DÖNDÜ",
 kur(s){s.x=.5;s.y=1;s.h=.34;},
 bas(s){if(mBek(s)||s.don>0)return;if(s.x<.12||s.x>.88)this.tamam(s);else{s.don=.5;mSoz(s,"DAHA DÖNMEDİ","#ff9a7a");SES.cal("dugme");}},
 tamam(s){s.don=.6;SES.cal("not");mSoz(s,"NOT ALINDI");mGonder(s);s.h=.3+Math.random()*.28;},
 ciz(q,s,W,H,dt){s.don=Math.max(0,(s.don||0)-dt);s.x+=s.y*s.h*dt;if(s.x>.98){s.x=.98;s.y=-1;s.h=.3+Math.random()*.3;}if(s.x<.02){s.x=.02;s.y=1;s.h=.3+Math.random()*.3;}s.d=(s.d||0)+dt*s.h*24;
  q.fillStyle="#33404f";q.fillRect(0,0,W,H);q.fillStyle="#4d5a68";for(let i=0;i<W/40+1;i++)for(let j=0;j<3;j++)q.fillRect(i*40+(j%2)*20-18,8+j*22,36,18);q.fillStyle="#232b36";q.fillRect(0,H-14,W,14);for(const x of [.12,.88]){q.fillStyle="rgba(79,174,106,.35)";q.fillRect(x<.5?0:W*x,0,W*.12,H);}
  const x=20+(W-40)*s.x,k=H/CH*.98;q.save();q.translate(x,H-4);q.scale(s.y*k,k);q.imageSmoothingEnabled=false;const f=Math.floor(s.d)%6;q.drawImage(IM.marti,f*CW,0,CW,CH,-CW/2,-CH,CW,CH);q.restore();}};
/* parça bul: boşluğa uyan parçaya dokun */
const PRC=[[[-16,-16],[-4,-16],[-4,6],[16,6],[16,16],[-16,16]],[[-16,-6],[-6,-6],[-6,-16],[6,-16],[6,-6],[16,-6],[16,6],[6,6],[6,16],[-6,16],[-6,6],[-16,6]],[[-16,-14],[16,-14],[16,-4],[5,-4],[5,16],[-5,16],[-5,-4],[-16,-4]],[[-16,16],[0,-16],[16,16],[6,16],[0,2],[-6,16]],[[-16,-16],[16,-16],[16,16],[6,16],[6,-6],[-6,-6],[-6,16],[-16,16]],[[-14,-16],[14,-6],[2,0],[14,8],[-14,16],[-4,0]]];
const prcCiz=(q,i,x,y,k,c,a=0)=>{q.save();q.translate(x,y);q.rotate(a);q.scale(k,k);q.beginPath();for(const p of PRC[i])q.lineTo(...p);q.closePath();q.fillStyle="#0a0e16";q.lineWidth=5;q.strokeStyle="#0a0e16";q.stroke();q.fillStyle=c;q.fill();q.restore();};
MINI.parca={ad:"Uyan parçayı bul",yar:"Soldaki boşluğa hangisi uyar? Üstüne dokun.",btn:"",dugmesiz:1,
 kur(s){const L=[0,1,2,3,4,5].sort(()=>Math.random()-.5).slice(0,3);s.L=L;s.d=L[Math.floor(Math.random()*3)];s.a=L.map(()=>Math.floor(Math.random()*4)*1.57);},
 sur(s,x,y,ilk){if(!ilk||mBek(s)||s.don>0)return;const i=Math.floor((x-.34)/.22);if(i<0||i>2)return;if(s.L[i]===s.d)this.tamam(s);else{s.don=.5;mSoz(s,"UYMADI","#ff9a7a");SES.cal("dugme");}},birak(){},
 tamam(s){s.don=.6;SES.cal("metal",.7);mSoz(s,"TAM OTURDU");s.yeni=.55;mGonder(s);},
 ciz(q,s,W,H,dt){s.don=Math.max(0,(s.don||0)-dt);if(s.yeni&&(s.yeni-=dt)<=0){s.yeni=0;this.kur(s);}const k=H/52;q.fillStyle="#3a2f24";q.fillRect(10,6,W*.26,H-12);prcCiz(q,s.d,10+W*.13,H/2,k*.85,"#0d0a08");for(let i=0;i<3;i++){const x=W*(.34+.22*i);q.fillStyle="#1d2738";q.fillRect(x+4,6,W*.22-8,H-12);prcCiz(q,s.L[i],x+W*.11,H/2,k*.72,"#b9c4d2",s.a[i]);}}};
/* evrak kap: rüzgarda uçan kağıtlardan damgalı olana dokun */
MINI.evrak={ad:"Damgalı evrakı kap",yar:"Rüzgarda uçan kağıtlardan kırmızı damgalı olana dokun.",btn:"",dugmesiz:1,
 kur(s){s.kg=[];s.z=0;},
 sur(s,x,y,ilk){if(!ilk||mBek(s))return;const W=s.W,H=s.H,b=s.kg.filter(k=>Math.hypot(k.x-x*W,k.y-y*H)<34).sort((a,b)=>b.d-a.d)[0];if(!b)return;s.kg=s.kg.filter(k=>k!==b);if(b.d)this.tamam(s);else{mSoz(s,"BU BOŞ KAĞIT","#ff9a7a");SES.cal("dugme");}},birak(){},
 tamam(s){SES.cal("is");mSoz(s,"KAPTIN!");mGonder(s);},
 ciz(q,s,W,H,dt){q.fillStyle="#2b3a4a";q.fillRect(0,0,W,H);q.fillStyle="#3a4b5e";for(let i=0;i<5;i++)q.fillRect((i*137+performance.now()*.12)%(W+80)-80,14+i*18,60,2);s.z-=dt;if(s.z<=0){s.z=.62;const dolu=s.kg.some(k=>k.d);s.kg.push({x:-24,y:24+Math.random()*(H-48),v:95+Math.random()*70,f:Math.random()*6,d:!dolu&&Math.random()<.55?1:0});}
  s.kg=s.kg.filter(k=>k.x<W+30);for(const k of s.kg){k.x+=k.v*dt;k.y+=Math.sin(performance.now()/260+k.f)*26*dt;q.save();q.translate(k.x,k.y);q.rotate(Math.sin(performance.now()/300+k.f)*.4);q.fillStyle="#0a0e16";q.fillRect(-15,-19,30,38);q.fillStyle="#f0e6cc";q.fillRect(-13,-17,26,34);q.fillStyle="#a89c7c";for(let i=0;i<4;i++)q.fillRect(-9,-12+i*5,18-(i%2)*6,2);if(k.d){q.fillStyle="#c2281e";q.beginPath();q.arc(4,9,6,0,7);q.fill();}q.restore();}}};
/* damgayı çiz: parmağınla noktaların üstünden geç */
const DMG=(()=>{const L=[];for(let i=0;i<14;i++){const a=i/14*6.283-1.57;L.push([.5+Math.cos(a)*.4,.5+Math.sin(a)*.4]);}for(const p of [[.3,.45],[.4,.36],[.5,.5],[.6,.36],[.7,.45],[.5,.64]])L.push(p);return L;})();
MINI.damga={ad:"Damgayı çiz",yar:"Parmağını kaldırmadan soluk çizgilerin üstünden geç.",btn:"YARDIM",dik:1,
 kur(s){s.ok=DMG.map((_,i)=>s.kolay&&i%3===0?1:0);s.iz=[];},
 sur(s,x,y){if(s.bit2)return;s.iz.push([x,y]);DMG.forEach((p,i)=>{if(!s.ok[i]&&Math.hypot(p[0]-x,(p[1]-y)*1.25)<.075){s.ok[i]=1;SES.cal("tik",1);}});if(s.ok.every(v=>v))this.tamam(s);},
 birak(s){s.iz.push(null);},bas(s){const i=s.ok.findIndex(v=>!v);if(i>=0){s.ok[i]=1;SES.cal("tik",1);}if(s.ok.every(v=>v)&&!s.bit2)this.tamam(s);},
 tamam(s){if(s.bit2)return;s.ok=s.ok.map(()=>1);s.bit2=1;SES.cal("pat",.5);mSoz(s,"AYNISI OLDU");mGonder(s);},
 ciz(q,s,W,H){q.fillStyle="#f0e6cc";q.fillRect(0,0,W,H);const r=(c,w)=>{q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.ellipse(W/2,H/2,W*.4,H*.4,0,0,7);q.stroke();q.beginPath();[[.3,.45],[.4,.36],[.5,.5],[.6,.36],[.7,.45]].forEach(p=>q.lineTo(p[0]*W,p[1]*H));q.stroke();q.beginPath();q.moveTo(W*.5,H*.5);q.lineTo(W*.5,H*.66);q.stroke();};r("rgba(194,40,30,.22)",7);q.strokeStyle="#c2281e";q.lineWidth=6;q.lineCap="round";q.lineJoin="round";q.beginPath();let m=1;for(const p of s.iz){if(!p){m=1;continue;}m?q.moveTo(p[0]*W,p[1]*H):q.lineTo(p[0]*W,p[1]*H);m=0;}q.stroke();if(s.bit2)r("#c2281e",7);else DMG.forEach((p,i)=>{q.fillStyle=s.ok[i]?"#c2281e":"rgba(90,30,20,.45)";q.beginPath();q.arc(p[0]*W,p[1]*H,s.ok[i]?4:3,0,7);q.fill();});}};
/* ritim: önce dinle, sonra aynı aralıklarla vur */
const RTM=[.35,1.05,1.35];
MINI.ritim={ad:"Duvara vur",yar:"Önce dinle. Sonra aynı aralıklarla sen vur.",btn:"VUR",
 kur(s){s.t=-.4;s.sen=0;s.hv=[];s.cl=-1;},
 bas(s){if(!s.sen||s.bit2)return;SES.cal("duvar",.7);s.vz=.18;const i=RTM.findIndex((t,j)=>!s.hv[j]&&Math.abs(t-s.t)<.24);if(i>=0)s.hv[i]=1;else s.yn=1;},
 tamam(s){if(s.bit2)return;s.bit2=1;SES.cal("not");mSoz(s,"İÇERİDEN SES GELDİ");mGonder(s);},
 ciz(q,s,W,H,dt){s.t+=dt;s.vz=Math.max(0,(s.vz||0)-dt);if(!s.sen){const i=RTM.findLastIndex(t=>s.t>=t);if(i>s.cl){s.cl=i;s.vz=.18;SES.cal("duvar",.5);}}
  if(s.t>1.95&&!s.bit2){if(s.sen){if(s.hv.filter(Boolean).length===3&&!s.yn)this.tamam(s);else mSoz(s,"BİR DAHA DİNLE","#ff9a7a");s.sen=0;}else s.sen=1;s.t=-.45;s.hv=[];s.yn=0;s.cl=-1;}
  const X=t=>40+(W-80)*(t+.1)/1.8;mYazi(q,s.sen?"ŞİMDİ SEN":"DİNLE",W/2,24,20,s.sen?"#7fd69a":"#ffd76a");q.fillStyle="#26334a";q.fillRect(40,H/2+10,W-80,6);RTM.forEach((t,i)=>{q.fillStyle="#0a0e16";q.beginPath();q.arc(X(t),H/2+13,15,0,7);q.fill();q.fillStyle=s.sen?(s.hv[i]?"#7fd69a":"#4a5a78"):(s.cl>=i?"#ffd23f":"#4a5a78");q.beginPath();q.arc(X(t),H/2+13,11,0,7);q.fill();});if(s.t>-.1){q.fillStyle="#fff";q.fillRect(X(Math.min(1.7,s.t))-2,H/2-8,4,42);}if(s.vz){q.strokeStyle="rgba(255,255,255,.6)";q.lineWidth=3;q.beginPath();q.arc(X(Math.max(0,Math.min(1.7,s.t))),H/2+13,20+(.18-s.vz)*120,0,7);q.stroke();}}};
/* işarete bak: duvardaki karga büyütülür */
MINI.isaret={ad:"Karga işareti",yar:"",btn:"TAMAM",
 kur(s){const w=Client.isaretSoz();Client.miniMetin(w);},bas(s){if(mBek(s))return;this.tamam(s);},tamam(s){SES.cal("not");mGonder(s);},
 ciz(q,s,W,H){q.fillStyle="#b9a88c";q.fillRect(0,0,W,H);q.fillStyle="#a8967a";for(let i=0;i<30;i++)q.fillRect((i*83)%W,(i*47)%H,26,3);const L=Client.isaretler();L.forEach((m,i)=>{const x=W*(i+1)/(L.length+1);kargaCiz(q,x,H-8,H*.86,m.f,m.sahte?.8:1);if(m.sahte&&Client.role==="firca"){q.fillStyle="#d9a21e";q.fillRect(x+m.f*H*.3-5,H*.32,10,6);}});}};
/* gözleme: bakan kim, neye uzanıyorsun */
MINI.dolap={...MINI.cal,ad:"Dolapları yokla",yar:"Memur bakmıyorken çekmeceleri yokla.",btn:"YOKLA",ok:["BOŞ","KUTU BURADA"]};
MINI.sandik={...MINI.cal,ad:"Sandığın içi",yar:"Nöbetçi bakmıyorken kapağı arala.",btn:"ARALA",ok:["KAPAK KIPIRDADI","İÇİNDE BİR ŞEY PARLIYOR"]};
