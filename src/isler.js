/* ---------- Kişisel işler, ekibe katkılar, küçük oyunlar ---------- */
/* Seçim ekranı ve ilk karşılaşma: ne yapar, kime yarar */
const BILGI={
 kavgaci:{oz:"Önce o öne atılır.",yet:"Yumruk, itme, sıyrılma. Martılar önce ona saldırır.",ekip:"Ekibi aynı rıhtımda buluşturur.",yer:"Yemekhane",kisa:"Kavgada öne geçer"},
 metalci:{oz:"Elinden her iş gelir.",yet:"Demiri tavında döver, atölye kapısına sürgü yapar.",ekip:"Sürgü, baskında kapıyı tutar.",yer:"Atölye",kisa:"Kapıya sürgü yapar"},
 cansimidi:{oz:"Çantası hep hazır.",yet:"Sargı hazırlar, yaralıyı sarar.",ekip:"Kavgada düşeni ayağa kaldırır.",yer:"Rıhtım",kisa:"Yaralıyı sarar"},
 haritaci:{oz:"Yolu bir kere görse yeter.",yet:"Üç noktadan rıhtımı gözler, not alır.",ekip:"Paylaştığı güzergâh herkesin yerinde görünür.",yer:"Rıhtım",kisa:"Yolu herkese gösterir"},
 lafebesi:{oz:"Susturana ödül var.",yet:"Doğru lafla martıları oyalar.",ekip:"Kantincinin başını çevirir, Eli çabuk'a zaman kazandırır.",yer:"Yemekhane",kisa:"Martıları lafa tutar"},
 elicabuk:{oz:"Gördüğün an yok.",yet:"Kimse bakmazken aşırır, eski kilitleri açar.",ekip:"Aşırdığı simit kavgada martıları peşine takar.",yer:"Kantin",kisa:"Simit aşırır, kilit açar"},
 firca:{oz:"Duvarları konuşturur.",yet:"Tuvalini bitirir, resimdeki işareti okur.",ekip:"Martılar bu tuvale yaklaşamaz.",yer:"Atölye",kisa:"Karga işaretini çizer"}};
/* Ekibe katkılar: [ad, ekip ne kazanır] */
const KATKI={kavgaci:["İlk itiraz","Hepiniz aynı rıhtımda buluştunuz"],metalci:["Kapı sürgüsü","Baskında atölye kapısını tutar"],cansimidi:["Sargılar","Yaralıyı ayağa kaldırır"],haritaci:["Güzergâh","Yolun artık yerde noktalarla görünür"],lafebesi:["Aşçıyı oyalama","Kantinci de dönüp baktı, Eli çabuk rahatladı"],elicabuk:["Cepteki simit","Kavgada martıların aklını çeler"],firca:["Karga tuvali","Martılar bu tuvale yaklaşamaz"]};
const YARADI={kavgaci:"Hepiniz tanıştınız",haritaci:"Haritacı'nın yolu herkesi rıhtıma getirdi",metalci:"Metalci'nin sürgüsü kapıyı tutuyor",cansimidi:"Can simidi'nin sargısı ayağa kaldırdı",lafebesi:"Laf ebesi oyaladı, vitrin boşaldı",elicabuk:"Eli çabuk'un simidi martıları peşine taktı",firca:"Martı, Fırça'nın işaretinden ürktü"};
/* Aynı an, işi yapanın kendi ekranında */
const SENIN={kavgaci:"Senin itirazın herkesi topladı",haritaci:"Senin yolun herkesi rıhtıma getirdi",metalci:"Senin sürgün kapıyı tutuyor",cansimidi:"Senin sargın ayağa kaldırdı",lafebesi:"Senin lafın sayesinde vitrin boşaldı",elicabuk:"Senin simidin martıları peşine taktı",firca:"Martı senin işaretinden ürktü"};
/* Bekleyene gösterilen kısa durum */
const ISI={metalci:"sürgü dövüyor",firca:"tuvale çiziyor",haritaci:"rıhtımı gözlüyor",cansimidi:"sargı hazırlıyor",lafebesi:"aşçıyı lafa tutuyor",elicabuk:"vitrine bakıyor"};
/* Rıhtımdaki tanışma: [işi bittiyse, bitmediyse] */
const EKIPTE={kavgaci:["İlk o itiraz etti. Kavgada önde o.","İlk o itiraz etti. Kavgada önde o."],metalci:["Atölye kapısına sürgü yaptı.","Demirden anlar, kapı ondan sorulur."],cansimidi:["Yarayı sardı. Düşeni o kaldırır.","Düşeni o kaldırır."],haritaci:["Yolu çıkardı, sizi buraya getirdi.","Yolu bir kere görse yeter."],lafebesi:["Martıları oyaladı, yara öyle sarıldı.","Martıları oyaladı, yara öyle sarıldı."],elicabuk:["Cebinde simit var, martı ona dayanamaz.","Eli hızlı, kilit ondan sorulur."],firca:["Karga işaretini çizdi. Martı yaklaşamaz.","Duvarları o konuşturur."]};
/* Küçük oyun bitince kalan kısa sonuç: [ne bitti, kime yarayacak] */
const sonucSoz=(k,C)=>{const d=C.dm||{y:{}},e=d.y.elicabuk>=3;return ({dov:["SÜRGÜ HAZIR","Baskında atölye kapısını bu tutacak, içeridekiler hazırlanacak."],boya:["TUVAL BİTTİ","Bu bir karga işareti. Martılar yanına yaklaşamaz. Deftere yazıldı."],goz:["YOL PAYLAŞILDI","Arkadaşların gidecekleri yolu artık yerde görüyor."],sargi:["DÖRT SARGI HAZIR","Biri yaralanırsa onu sen kaldıracaksın."],cal:["ÜÇÜ DE CEPTE",(d.e?"Laf ebesi oyaladı, rahat aldın. ":"")+"Simidi kavgada at, martılar peşine takılır."],laf:["İKİSİ DE SANA BAKIYOR",!e?"Kantinci artık vitrine az bakıyor. Eli çabuk rahatladı.":d.e?"Sen konuşurken Eli çabuk vitrini boşalttı.":"Eli çabuk işini çoktan bitirmiş. Senin lafın rıhtımda da lazım olacak."],sar:[((ROLE[C.yrl]||{}).name||"Yaralı").toLocaleUpperCase("tr")+" AYAKTA",(d.c?"Laf ebesi oyaladı, sen sardın. ":"")+(C.srg?"Kavgaya "+C.srg+" sargın kaldı.":"")]})[k]||["BİTTİ",""];};
const YAN={
 metalci:{q:"KAPIYA SÜRGÜ DÖV",nd:"Martılar gelirse kapı dayansın",yer:[["atolye",462,505]],n:4,t:"TEZGAHA GEÇ",m:"dov",w:"ÇIN!",son:"Bu sürgü o kapıyı bir süre tutar."},
 firca:{q:"TUVALİNİ BİTİR",nd:"Elin seni bir yere götürüyor",yer:[["atolye",835,440]],n:5,t:"TUVALE GEÇ",m:"boya",w:"Fışş",son:"Bu bir karga işareti. Ben bunu nereden biliyorum?"},
 haritaci:{q:"RIHTIMI GÖZLE",nd:"Öğrendiğin yolu ekiple paylaşacaksın",yer:[["rihtim",760,300],["rihtim",905,365],["rihtim",560,560],["rihtim",560,560]],n:4,t:"GÖZLE",m:"goz",w:"Not edildi",son:"Yolu herkese gönderdim. Yere bakan bulur."},
 cansimidi:{q:"SARGI HAZIRLA",nd:"Yaralı çıkarsa bunlarla sararsın",yer:[["rihtim",640,335]],n:4,t:"ÇANTAYI AÇ",m:"sargi",w:"+1 sargı",son:"Dört sargı hazır. Umarım bu gece lazım olmaz."},
 lafebesi:{q:"AŞÇIYI LAFA TUT",nd:"Kantinci de dönüp bakarsa birinin işine yarar",yer:[["yemekhane",600,425]],n:3,t:"LAF AT",m:"laf",son:"Tamam, ikisi de bana bakıyor."},
 elicabuk:{q:"VİTRİNDEN 3 EŞYA AŞIR",nd:"Martılar simide dayanamaz, kavgada işe yarar",yer:[["kantin",722,428]],n:3,t:"VİTRİNE YANAŞ",m:"cal",esya:["+1 kurabiye","+1 çikolata","+1 simit"],son:"Simit cepte. Kurabiyeler de sofraya."},
 kavgaci:null };
/* Laf ebesi: aşçı martının sözü ve [cevap, işe yarar mı, aşçının tepkisi] */
const LAF=[
 {a:"Sıranı bekle, insancık. Konuşmak yok.",s:[["Bu çorbayı siz mi yaptınız? Kanadınıza sağlık.",1,"Şey... Ben yaptım. Tuzu iyi mi?"],["Bu çorba düpedüz su.",0,"Ağzını topla. Sıranın sonuna geçersin."],["Boş tabak kaç para?",0,"Boş değil o. Nazik porsiyon."]]},
 {a:"Tuzu iyi mi, sen onu söyle.",s:[["Sizi burada harcıyorlar. Siz karargah aşçısısınız.",1,"Kaç kere söyledim! Kantinci, duydun mu?"],["Tuzu yok ki.",0,"Tuz da paralı artık."],["Martılar tuz yer mi?",0,"Her şeyi yeriz. Soru sorma."]]},
 {a:"Kantinci! Bu çocuk beni karargaha layık gördü!",s:[["O da duysun şefim. İlk tarifiniz neydi?",1,"Gel kantinci, gel! Eski balıkhanenin çatısındaydık, ben daha küçücüktüm..."],["Boş verin kantinciyi.",0,"Vermem. O da duyacak."],["Ben artık gideyim.",0,"Dur, daha başlamadım!"]]}];
/* Haritacı: gözlediği yerler. p okul planındaki yeri, k rıhtım resminden bakılan kare */
const NOTLAR=[
 {ad:"Tekne yolu",w:"Karaköy'den gelen martı teknesi lambanın dibine yanaşıyor.",p:[815,215],k:[700,20,420,236]},
 {ad:"Kör nokta",w:"Ağların arkası karanlık. Nöbetçi oradan geçeni göremez.",p:[1010,365],k:[850,210,340,191]},
 {ad:"Tek kapı",w:"Rıhtımdan okula tek açık kapı var. Yandaki servis kapısı kilitli.",p:[480,330],k:[380,150,360,203]}];
/* Etrafta isteğe bağlı küçük şeyler: sadece bu telefonda, hikayeyi etkilemez */
const BAK=[
 {o:"atolye",x:548,y:396,b:"MUSLUĞU AÇ",s:"dalga",L:["Su akıyor. Bu okulda hâlâ parasız akan tek şey.","Soğuk. Yüzüne çarptın, kendine geldin."]},
 {o:"atolye",x:700,y:408,b:"ÖRTÜYE BAK",s:"is",L:["Örtünün altında bir büst var. Kimin olduğunu yazmamışlar.","Bir kenarını kaldırdın. Gagası yok, sevindin."]},
 {o:"koridor",x:850,y:368,b:"PANOYA BAK",s:"is",L:["Nöbet listesi, yemek listesi, ceza listesi. Liste çok, haber yok.","Kulüp ilanlarının hepsinde aynı damga: iptal."]},
 {o:"koridor",x:540,y:590,b:"PETEĞE DOKUN",s:"dugme",L:["Ilık. Martılar üşümüyor, o yüzden kısmışlar.","Peteğin arkasına bir not sıkışmış: \"Yarın gelmeyebilirim.\""]},
 {o:"yemekhane",x:768,y:338,b:"CAMDAN BAK",s:"dalga",L:["Karşıda Kadıköy'ün ışıkları. Eskiden daha çoktu.","Vapur geçiyor. Kimse el sallamıyor."]},
 {o:"kantin",x:590,y:330,b:"TAHTAYA YAZ",s:"tik",L:["\"Buradaydık\" yazdın. Sonra elinin tersiyle sildin. İzi kaldı.","Birisi köşeye minik bir simit çizmiş. Yanına bir tane de sen çizdin."]},
 {o:"rihtim",x:940,y:345,b:"TAŞ SEKTİR",s:"tas",L:["Bir, iki, üç. Dördüncüde battı.","Beş kere sekti. Gören olmadı, sayılır mı?"]},
 {o:"rihtim",x:905,y:535,b:"KAYIĞA BAK",s:"dalga",L:["Kürekleri yok. İçinde bir avuç su, bir de yağmurluk.","Kayığın burnunda silinmiş bir isim var. İlk harfi N."]}];

/* ---------- Küçük oyun paneli ----------
   kur: başlangıç, ciz: her kare, bas/birak: düğmeye basınca ve bırakınca, tamam: başarılı hamle */
const mGonder=(s,d={})=>{s.bek=performance.now();Client.send({t:"is",m:s.k,...d});}, mSoz=(s,w,c="#ffd76a")=>{s.soz=[w,c,performance.now()];}, mBek=s=>performance.now()-(s.bek||-1e9)<430;
/* Erken basana neden sayılmadığını söyle */
const mAcele=(s,w)=>{if(!s.soz||performance.now()-s.soz[2]>450)mSoz(s,w,"#ffcf8a");};
const mYazi=(q,w,x,y,px,c="#f4ecd6",a="center")=>{q.font=px+"px Pixelify";q.textAlign=a;q.lineJoin="round";q.lineWidth=px*.25;q.strokeStyle="#0a0e16";q.strokeText(w,x,y);q.fillStyle=c;q.fillText(w,x,y);};
const mBar=(q,x,y,w,h,alan,v,c)=>{q.fillStyle="#0a0e16";q.fillRect(x-3,y-3,w+6,h+6);q.fillStyle="#26334a";q.fillRect(x,y,w,h);if(alan){q.fillStyle=alan[2]||"#e8702a";q.fillRect(x+w*alan[0],y,w*(alan[1]-alan[0]),h);q.fillStyle="rgba(255,240,190,.55)";q.fillRect(x+w*alan[0],y,w*(alan[1]-alan[0]),3);}if(c){q.fillStyle=c;q.fillRect(x,y,w*Math.min(1,v),h);}};
const MINI={
 dov:{ad:"Sürgüyü döv",yar:"İbre turuncuya gelince vur.",btn:"VUR",
  kur(s){s.t=Math.random()*3;s.z=.36+Math.random()*.4;s.kv=[];},
  poz:s=>.5+.5*Math.sin(s.t),
  bas(s){if(s.don>0||mBek(s))return mAcele(s,"ÇEKİÇ KALKSIN");const p=this.poz(s);if(Math.abs(p-s.z)<.145)this.tamam(s);else{s.don=.45;mSoz(s,p<s.z===Math.cos(s.t)>0?"ERKEN":"GEÇ","#ff9a7a");SES.cal("vur",.4);}},
  tamam(s){s.don=.5;s.vur=.3;SES.cal("metal",1);mSoz(s,"TAM TAVINDA!");for(let i=0;i<14;i++)s.kv.push({a:-Math.random()*3.14,v:60+Math.random()*130,t:0});s.z=.2+Math.random()*.6;mGonder(s);},
  ciz(q,s,W,H,dt){s.vur=Math.max(0,(s.vur||0)-dt);s.don=Math.max(0,(s.don||0)-dt);if(!s.don)s.t+=dt*(2.3+s.i*.25);const f=Math.min(1,s.i/s.n),y=H-62;
   q.fillStyle="#38404e";q.fillRect(W/2-74,y+12,148,10);q.fillStyle="#272d38";q.fillRect(W/2-46,y+22,92,9);const w=54+f*78,h=17-f*7;q.fillStyle=["#c94a24","#d9601f","#e87d28","#f0a13c","#cfd6df"][s.i]||"#cfd6df";q.fillRect(W/2-w/2,y+12-h,w,h);q.fillStyle="rgba(255,240,200,.5)";q.fillRect(W/2-w/2,y+12-h,w,3);
   const k=s.vur>0?0:H>95?19:11;q.save();q.translate(W/2+8,y-8-k);q.rotate(s.vur>0?0:-.35);q.fillStyle="#6a4530";q.fillRect(0,-3,58,6);q.fillStyle="#98a2b2";q.fillRect(-13,-9,24,18);q.fillStyle="#6d7684";q.fillRect(-13,4,24,5);q.restore();
   s.kv=s.kv.filter(p=>(p.t+=dt)<.4);for(const p of s.kv){q.fillStyle=p.t<.2?"#fff0b0":"#ff8a2c";q.fillRect(W/2+Math.cos(p.a)*p.v*p.t*1.6,y+Math.sin(p.a)*p.v*p.t+160*p.t*p.t,4,4);}
   mBar(q,30,H-22,W-60,13,[s.z-.13,s.z+.13]);const x=30+(W-60)*this.poz(s);q.fillStyle="#0a0e16";q.fillRect(x-5,H-29,10,27);q.fillStyle="#fff";q.fillRect(x-3,H-27,6,23);}},
 sargi:{ad:"Sargı hazırla",yar:"Basılı tut, yeşilde bırak.",btn:"BASILI TUT",
  kur(s){s.v=0;},bas(s){if(!mBek(s)&&!(s.don>0)){s.bs=1;s.v=0;}else mAcele(s,"ÖNCEKİNİ KOY");},
  birak(s){if(!s.bs)return;s.bs=0;if(s.v>=.62&&s.v<=.9)this.tamam(s);else{mSoz(s,s.v<.62?"GEVŞEK OLDU":"YIRTILDI","#ff9a7a");s.don=.4;SES.cal("dugme");}},
  tamam(s){mSoz(s,"TAM KIVAMINDA!");SES.cal("is");s.don=.45;s.v=.76;mGonder(s);},
  ciz(q,s,W,H,dt){s.don=Math.max(0,(s.don||0)-dt);if(s.bs){s.v+=dt/1.35;if(s.v>1.04)this.birak(s);}else if(!s.don)s.v=Math.max(0,s.v-dt*3);
   for(let i=0;i<s.n;i++){const x=W/2+(i-(s.n-1)/2)*62,y=40,v=i<s.i?1:i===s.i?s.v/.76:0,r=5+15*Math.min(1.15,v);q.fillStyle="#0a0e16";q.fillRect(x-24,y+20,48,4);if(i>s.i){q.strokeStyle="#4a5a78";q.lineWidth=2;q.strokeRect(x-14,y-8,28,26);continue;}q.fillStyle="#0a0e16";q.beginPath();q.arc(x,y,r+3,0,7);q.fill();q.fillStyle="#efe6d2";q.beginPath();q.arc(x,y,r,0,7);q.fill();q.strokeStyle="#c9b48e";q.lineWidth=2;for(let k=5;k<r;k+=5){q.beginPath();q.arc(x,y,k,s.v*9,s.v*9+5);q.stroke();}if(i<s.i){q.fillStyle="#c2382e";q.fillRect(x-2,y-7,5,14);q.fillRect(x-7,y-2,15,5);}}
   mBar(q,30,H-22,W-60,13,[.62,.9,"#4fae6a"],s.v,null);const x=30+(W-60)*Math.min(1,s.v);q.fillStyle="#fff";q.fillRect(x-3,H-27,6,23);}},
 sar:{ad:"Yarayı sar",yar:"Basılı tut, sargı dolansın.",btn:"BASILI TUT",
  kur(s){s.v=0;},bas(s){if(!mBek(s)){s.bs=1;s.v=0;}},birak(s){s.bs=0;},
  tamam(s){s.v=1;s.bs=0;mSoz(s,"SARILDI");mGonder(s);},
  ciz(q,s,W,H,dt){const rh=Client.ph==="rihtim"&&s.k==="sar"&&Client.gz,ray=rh&&!Client.gz[3];if(s.bs){s.v+=dt/(rh?ray?2.8:.8:1.1);if(s.v>=1)this.tamam(s);}else if(!mBek(s))s.v=Math.max(0,s.v-dt*2);
   const y=40;q.fillStyle="#8a4a34";q.fillRect(W/2-96,y-15,192,32);q.fillStyle="#c98a68";q.fillRect(W/2-96,y-15,192,24);const n=Math.floor((s.i+Math.min(1,s.v))*4);for(let i=0;i<n;i++){q.fillStyle=i%2?"#e2d6bd":"#f3ebd9";q.fillRect(W/2-80+i*13.4,y-18,13,38);}
   const o=Client.pl.get(Client.yrl),h=this.can?this.can(s):o?o.hp:12+s.i*29;mBar(q,30,H-22,W-60,13,null,h/100,h>60?"#5fc27e":h>30?"#e8b03a":"#d9482f");if(!this.can){mYazi(q,"Can "+Math.round(h),W/2,H-28,14);if(rh&&!s.snc){goz(q,32,40,ray?1:0,1.7);goz(q,W-32,40,ray?1:0,1.7);mYazi(q,ray?"MARTILAR BAŞINDA, ELİN AĞIR":"LAF EBESİ OYALIYOR, ELİN HIZLI",W/2,15,15,ray?"#ff9a7a":"#8fd0ff");}}}},
 goz:{ad:"Gözle",yar:"Basılı tut, gözlerini kıs.",btn:"BASILI TUT",
  kur(s){s.v=0;s.not=null;},
  bas(s){if(mBek(s))return;if(this.N.length>1&&s.i>=3){s.v=1;SES.cal("sikke");mSoz(s,"EKİBE GÖNDERİLDİ");mGonder(s);return;}s.bs=1;s.v=0;},birak(s){s.bs=0;},
  tamam(s){s.bs=0;s.v=1;s.not=this.N[s.i];if(s.not)Client.miniMetin(s.not.w);SES.cal("not");mSoz(s,"DEFTERE DEĞİL, HARİTAYA");s.soz[0]="HARİTAYA İŞLENDİ";mGonder(s);},
  ciz(q,s,W,H,dt){if(this.N.length>1&&s.i>=3&&!s.not){this.plan(q,s,W,H);return;}const N=s.not||this.N[Math.min(this.N.length-1,s.i)];if(s.bs){s.v+=dt/1.15;if(s.v>=1)this.tamam(s);}else if(!s.not)s.v=Math.max(0,s.v-dt*2);
   const im=ROOMS[this.oda].im,k=im.width/1344,z=1+Math.min(1,s.v)*.5,[a,b,c,d]=N.k,cw=c/z,ch=cw*H/W;q.imageSmoothingEnabled=false;q.drawImage(im,(a+(c-cw)/2)*k,(b+(d-ch)/2)*k,cw*k,ch*k,0,0,W,H);const r=H*(.92-.42*Math.min(1,s.v));q.fillStyle="rgba(6,10,18,"+(s.not?.25:.62)+")";q.beginPath();q.rect(0,0,W,H);q.arc(W/2,H/2,s.not?W:r,0,7,true);q.fill();if(!s.not){q.strokeStyle="#a08a58";q.lineWidth=3;q.beginPath();q.arc(W/2,H/2,r,0,7);q.stroke();q.strokeStyle="#ffd23f";q.lineWidth=5;q.beginPath();q.arc(W/2,H/2,r+6,-1.57,-1.57+6.28*Math.min(1,s.v));q.stroke();}else mYazi(q,N.ad,W/2,24,20,"#ffd76a");},
  plan(q,s,W,H){q.fillStyle="#1a2436";q.fillRect(0,0,W,H);const L=[[.16,.7,"Atölye"],[.4,.5,"Koridor"],[.38,.17,"Yemekhane"],[.6,.17,"Kantin"],[.78,.6,"Rıhtım"]];q.strokeStyle="#ffd23f";q.lineWidth=3;q.setLineDash([5,7]);q.lineDashOffset=-performance.now()/40;for(const i of [0,2,3,4]){q.beginPath();q.moveTo(L[1][0]*W,L[1][1]*H);q.lineTo(L[i][0]*W,L[i][1]*H);q.stroke();}q.setLineDash([]);for(const [x,y,w] of L){q.fillStyle="#0a0e16";q.fillRect(x*W-40,y*H-12,80,24);q.fillStyle="#33445c";q.fillRect(x*W-38,y*H-10,76,20);mYazi(q,w,x*W,y*H+5,14);}}},
 laf:{ad:"Aşçı martı",yuz:"marti",yar:"",secmeli:1,
  kur(s){this.sor(s);},
  sor(s){const R=this.R[s.i];if(!R)return;s.sr=s.i;Client.miniMetin(s.tepki||R.a);s.tepki=null;const D=(Client.dnm||{})[s.k+":"+R0(R)]||{},S=Client.dsr=Client.dsr||{},sk=s.k+":"+R0(R),sr=S[sk]||(S[sk]=R.s.map((_,i)=>[i,Math.random()]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]));Client.miniSec(sr.map(i=>[R.s[i][0],()=>this.sec(s,i),!!D[i]]));},
  sec(s,i){if(mBek(s)||s.sus)return;const c=this.R[s.sr].s[i];s.sus=1;mGonder(s,{r:i});Client.miniSec([]);Client.miniMetin("Sen: "+c[0]);setTimeout(()=>{if(Client.mini!==s)return;Client.miniMetin(c[2]);mSoz(s,c[1]?"İŞE YARADI":"OLMADI, BAŞKA BİR ŞEY DE",c[1]?"#ffd76a":"#ff9a7a");SES.cal(c[1]===1?"not":"dugme");setTimeout(()=>{if(Client.mini!==s)return;s.sus=0;if(this.R[s.i])this.sor(s);},sure(c[2])*430);},1100);},
  tamam(s){if(this.R[s.i])this.sec(s,this.R[s.i].s.findIndex(c=>c[1]));},
  ciz(q,s,W,H){for(let i=0;i<s.n;i++){q.fillStyle="#0a0e16";q.fillRect(W/2-84+i*58,4,52,12);q.fillStyle=i<s.i?"#e8b03a":"#26334a";q.fillRect(W/2-82+i*58,6,48,8);}
   /* Lafın kime yaradığı anında görünsün */
   if(H>40&&!s.snc){const G=Client.gz||[1,9,9,0],e=(Client.dm&&Client.dm.y.elicabuk)||0,w=e>=3?"Eli çabuk işini bitirdi":(G[3]?"Kantinci sana döndü, Eli çabuk rahat"+(G[2]===7?" "+Math.ceil(G[1])+" sn":""):G[0]?"Kantinci tezgahına dalmış":"Kantinci vitrine bakıyor")+" · vitrin "+e+"/3";q.font="17px Pixelify";const g2=q.measureText(w).width/2;goz(q,W/2-g2-26,38,G[0]||e>=3?0:1,1.3);mYazi(q,w,W/2,44,17,e>=3?"#b9c0cc":G[3]?"#8fd0ff":G[0]?"#cfd8e6":"#ff9a7a");}},boy:56},
 cal:{ad:"Vitrin",yar:"Kantinci bakmıyorken cebe at.",btn:"CEBE AT",
  kur(){},bas(s){if(mBek(s))return mAcele(s,"ELİN DOLU");const G=Client.gz;mGonder(s);if(G&&G[0]){SES.cal("is");mSoz(s,this.ok?this.ok[s.i]||"":["KURABİYE","ÇİKOLATA","SİMİT"][s.i]+" CEPTE");}else{SES.cal("acit",.5);mSoz(s,"GÖRDÜ!","#ff9a7a");s.kirmizi=.5;}},
  tamam(s){const G=Client.gz;if(G&&G[0]&&G[1]>.3)this.bas(s);},
  ciz(q,s,W,H,dt){const G=Client.gz||[0,1,1],ac=G[0],L=ac&&G[3]&&s.k==="cal",son=ac&&G[1]<.6,y=38,x=W/2;s.kirmizi=Math.max(0,(s.kirmizi||0)-dt);if(s.kirmizi){q.fillStyle="rgba(217,72,47,.4)";q.fillRect(0,0,W,H);}
   if(s.snc&&s.k==="cal"){["KURABİYE","ÇİKOLATA","SİMİT"].forEach((w,i)=>{const u=W/2+(i-1)*W*.28;q.fillStyle="#0a0e16";q.fillRect(u-W*.125,H/2-22,W*.25,44);q.fillStyle="#2f6b46";q.fillRect(u-W*.125+3,H/2-19,W*.25-6,38);mYazi(q,w,u,H/2+6,17,"#f4ecd6");});return;}
   goz(q,x,y,ac?0:1,2.5);mYazi(q,ac?(son?"DÖNÜYOR!":L?"LAF EBESİ OYALIYOR":"BAKMIYOR"):"SANA BAKIYOR",x,y+36,18,ac?(son?"#ffd23f":L?"#8fd0ff":"#7fd69a"):"#ff7a5a");if(L&&!son)mYazi(q,Math.ceil(G[1])+" sn",W-46,38,22,"#8fd0ff");
   mBar(q,30,H-20,W-60,11,null,G[1]/G[2],ac?(son?"#ffd23f":L?"#3f8fd0":"#4fae6a"):"#d9482f");const su=Client.sup||0;mYazi(q,"Şüphe",44,22,14,"#b9c0cc");for(let i=0;i<3;i++){q.fillStyle="#0a0e16";q.fillRect(30+i*22,30,18,12);q.fillStyle=i<su?"#d9482f":"#26334a";q.fillRect(32+i*22,32,14,8);}}},
 boya:{ad:"Tuval",yar:"Parmağını tuvale sür ya da düğmeye bas.",btn:"FIRÇA AT",dik:1,
  kur(s){const c=s.mk=document.createElement("canvas");c.width=128;c.height=160;s.oto=0;for(let i=0;i<s.i;i++)this.serit(s,i,1);},
  serit(s,i,v){const m=s.mk.getContext("2d"),n=Math.ceil(v*22);for(let k=0;k<n;k++){const u=k/21,x=-6+u*140,y=16+i*32+Math.sin(u*9+i*2)*7;m.fillStyle="#000";m.beginPath();m.ellipse(x,y,15,21+Math.sin(k*2.3)*3,0,0,7);m.fill();}if(i>=4&&v>=1){m.fillRect(0,0,128,160);}},
  /* Boya kurumadan yeni fırça sayılmaz: çubuk dolunca hazır */
  kuru(s){return s.oto||mBek(s)||(s.gi===s.i&&performance.now()-(s.bek||-1e9)<2200);},
  bas(s){if(s.i>=s.n)return;if(this.kuru(s))return mAcele(s,"BOYA KURUSUN");s.oto=.001;s.oi=s.i;SES.cal("boya",.7);},
  tamam(s){this.bas(s);},
  sur(s,x,y,ilk){if(s.i>=s.n||s.oto)return;const m=s.mk.getContext("2d");m.fillStyle="#000";m.beginPath();m.arc(x*128,y*160,9,0,7);m.fill();if(ilk){s.yol=0;SES.cal("boya",.4);}else s.yol+=Math.hypot(x-s.lx,(y-s.ly)*1.25);s.lx=x;s.ly=y;},
  birak(s){const y=s.yol||0;s.yol=0;if(y>.55){if(this.kuru(s))s.sra=1;else this.bas(s);}else if(y>.06&&!s.oto)mAcele(s,"DAHA UZUN SÜR");},
  ciz(q,s,W,H,dt){const im=SPL.tuval;q.fillStyle="#e9e0cb";q.fillRect(0,0,W,H);if(im){q.imageSmoothingEnabled=true;q.globalAlpha=.1;q.filter="grayscale(1)";q.drawImage(im,0,0,W,H);q.filter="none";q.globalAlpha=1;const t=s.tc||(s.tc=document.createElement("canvas"));t.width=W;t.height=H;const u=t.getContext("2d");u.drawImage(s.mk,0,0,W,H);u.globalCompositeOperation="source-in";u.drawImage(im,0,0,W,H);q.drawImage(t,0,0);}
   if(s.oto){s.oto=Math.min(1,s.oto+dt*1.9);this.serit(s,s.oi,s.oto);const x=(-6+s.oto*140)/128*W,y=(16+s.oi*32+Math.sin(s.oto*9+s.oi*2)*7)/160*H;q.fillStyle="#6a4530";q.save();q.translate(x,y);q.rotate(.6);q.fillRect(-3,-48,6,40);q.fillStyle="#c9ced8";q.fillRect(-4,-12,8,6);q.fillStyle="#2a3350";q.fillRect(-5,-6,10,10);q.restore();if(s.oto>=1){s.oto=0;s.gi=s.i;mGonder(s);mSoz(s,s.oi>=4?"BİR KARGA İŞARETİ!":["GÖKYÜZÜ","KULE","SOKAK LAMBASI","DUVARDA BİR ŞEKİL","MERDİVEN"][s.oi]);}}
   if(s.sra&&!this.kuru(s)){s.sra=0;this.bas(s);}if(s.i<s.n&&this.kuru(s)){const u=s.oto?s.oto*.55:.55+.45*Math.min(1,(performance.now()-s.bek)/430);q.fillStyle="#0a0e16";q.fillRect(8,6,W-16,11);q.fillStyle="#26334a";q.fillRect(10,8,W-20,7);q.fillStyle="#e8b03a";q.fillRect(10,8,(W-20)*u,7);mYazi(q,"BOYA KURUYOR",W/2,31,13,"#ffcf8a");}}}
};
/* Göz: a=1 bakıyor (kırmızı), 0 bakmıyor (yeşil çizgi) */
function goz(q,x,y,a,k=1){q.save();q.translate(x,y);q.scale(k,k);q.fillStyle="#140d12";q.beginPath();q.ellipse(0,0,12,8,0,0,7);q.fill();if(a){q.fillStyle="#fff4e0";q.beginPath();q.ellipse(0,0,10,6,0,0,7);q.fill();q.fillStyle="#d9361f";q.beginPath();q.arc(0,0,4.6,0,7);q.fill();q.fillStyle="#140d12";q.fillRect(-1.5,-2.5,3,5);}else{q.strokeStyle="#7fd69a";q.lineWidth=2.4;q.beginPath();q.arc(0,-5,8,.55,2.6);q.stroke();q.lineWidth=1.6;q.beginPath();for(const x of [-5,0,5]){q.moveTo(x,x?2:3);q.lineTo(x*1.3,x?5:6.5);}q.stroke();}q.restore();}
/* Çizimde kullanılan simit */
function simitCiz(x,y,r){g.lineWidth=r*.75;g.strokeStyle="#140d12";g.beginPath();g.ellipse(x,y,r+1,r*.62+1,0,0,7);g.stroke();g.lineWidth=r*.5;g.strokeStyle="#c9792e";g.beginPath();g.ellipse(x,y,r,r*.62,0,0,7);g.stroke();g.fillStyle="#ffe6b0";for(let i=0;i<7;i++)g.fillRect(x+Math.cos(i*.9)*r-1,y+Math.sin(i*.9)*r*.62-2,2,2);}
/* ---------- Okul planı (harita ekranı) ---------- */
const PLAN={atolye:[108,216],koridor:[314,184],yemekhane:[234,76],kantin:[440,76],rihtim:[520,216]};
const PLAN2={dukkan:[84,98],cikmaz:[84,226],yokus:[226,98],meydan:[226,226],eczane:[368,98],kuleonu:[368,226],carsi:[556,232],cati:[512,98]};
const YERP=o=>FTH[MODE==="host"?Host.ph:Client.ph]&&ftPlan(o)?ftPlan(o):finPlan(o)?finPlan(o):o==="kogus"?{P:{kogus:[320,170]},k:.36}:PLAN2[o]?{P:PLAN2,k:.142}:{P:PLAN,k:.205};
function planCiz(c,me,L,hedef,yol,notlar){const q=c.getContext("2d"),{P,k}=YERP(me.o),now=performance.now();if(hedef&&!P[hedef[0]])hedef=null;q.setTransform(c.width/640,0,0,c.width/640,0,0);q.fillStyle="#131b28";q.fillRect(0,0,640,360);const T=(o,x,y)=>{if(o==="rihtim"){x=204+(x-222)*.945;y=28+y*.935;}return [P[o][0]+(x-672)*k,P[o][1]+(y-382)*k];};
 if(P===PLAN2){q.strokeStyle="#5a6c86";q.lineWidth=5;q.setLineDash([10,6]);q.beginPath();q.moveTo(262,272);q.quadraticCurveTo(400,350,500,262);q.stroke();q.setLineDash([]);mYazi(q,"Galata Köprüsü",400,338,12,"#9fb0c4");}
 for(const o of Object.keys(P).sort((a,b)=>P[a][1]-P[b][1])){const H=[[204,262],[672,28],[1140,262],[1140,492],[672,735],[204,492]].map(([x,y])=>[P[o][0]+(x-672)*k,P[o][1]+(y-382)*k]);q.save();q.beginPath();for(const p of H)q.lineTo(...p);q.closePath();q.fillStyle="#0a0e16";q.fill();q.save();q.clip();q.globalAlpha=me.o===o?1:.62;q.imageSmoothingEnabled=true;if(ROOMS[o].im)q.drawImage(ROOMS[o].im,...T(o,0,0),1344*k*(o==="rihtim"?.945:1),756*k*(o==="rihtim"?.935:1));q.restore();q.strokeStyle=hedef&&hedef[0]===o?"#ffd23f":"#4a5a78";q.lineWidth=2;q.stroke();q.restore();}
 if(hedef&&yol){const pts=[T(me.o,me.x,me.y)];let o=me.o,n=0;while(o!==hedef[0]&&n++<8){const s=yolOda(o,hedef[0]);if(!s)break;pts.push(T(o,...ROOMS[o].kapi[s].at),T(s,...ROOMS[s].kapi[o].at));o=s;}pts.push(T(...hedef));q.setLineDash([4,6]);q.lineDashOffset=-now/45;q.lineWidth=3;q.strokeStyle="#ffd23f";q.beginPath();for(const p of pts)q.lineTo(...p);q.stroke();q.setLineDash([]);}
 const SY={};for(const p of L)SY[p.o]=(SY[p.o]||0)+1;
 for(const o in P){const ust=P===PLAN?(o==="yemekhane"||o==="kantin"):P[o][1]<130;mYazi(q,ROOMS[o].ad+(SY[o]?" · "+SY[o]+" kişi":""),P[o][0],P[o][1]+(ust?-283*k:P===PLAN2?378*k:322*k),P===PLAN2?13:15,me.o===o?"#ffd76a":"#f4ecd6");}
 if(P===PLAN)notlar.forEach((n,i)=>{const [x,y]=T("rihtim",...n.p);q.fillStyle="#0a0e16";q.fillRect(x-9,y-9,18,18);q.fillStyle="#8fbcff";q.fillRect(x-7,y-7,14,14);mYazi(q,String(i+1),x,y+5,13,"#fff");});
 const GR=[];for(const p of L){if(!P[p.o])continue;const [x,y]=T(p.o,p.x,p.y);if(!p.ben&&p.o===me.o){const g0=GR.find(z=>Math.hypot(z.x-x,z.y-y)<44);if(g0)g0.L.push(p.ad);else GR.push({x,y,L:[p.ad]});}q.fillStyle="#0a0e16";q.beginPath();q.arc(x,y,p.ben?7:5.5,0,7);q.fill();q.fillStyle=p.ben?"#ffd23f":"#7fd69a";q.beginPath();q.arc(x,y,p.ben?5:3.8,0,7);q.fill();}for(const z of GR)mYazi(q,z.L.slice(0,2).join(", ")+(z.L.length>2?" +"+(z.L.length-2):""),z.x,z.y-10,13);
 if(hedef){const [x,y]=T(...hedef),b=Math.sin(now/170)*3;q.strokeStyle="#ffd23f";q.lineWidth=2.5;q.beginPath();q.arc(x,y,9+b,0,7);q.stroke();q.fillStyle="#ffd23f";q.beginPath();q.moveTo(x-7,y-24+b);q.lineTo(x+7,y-24+b);q.lineTo(x,y-13+b);q.fill();q.strokeStyle="#0a0e16";q.lineWidth=1.5;q.stroke();}}
