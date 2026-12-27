/* ================= İKİNCİ PERDE: mekanlar, işler, akış ================= */
const P2={gecis:1,sabah:1,dukkan:1,gunduz:1,donus:1,ara:1}, P2AD={gecis:"Kaçış",sabah:"Sabah",dukkan:"Dükkân",gunduz:"Gündüz",donus:"Akşamüstü",ara:"Ara"};
const GUN=[[672,470,760,460,1.7]], LAMBA={y:426,p:[[874,424],[877,408],[878,330],[868,318],[868,296],[881,285],[895,296],[894,318],[885,330],[886,408],[891,424]]}, LDEL=[[[868,414],[895,414],[895,427],[868,427]]];
Object.assign(ROOMS,{
 meydan:{p2:1,ad:"Cihangir Meydanı",img:"p2/meydan.png",zem:"tas",walk:[[206,494],[256,470],[268,464],[268,442],[296,424],[345,440],[375,436],[445,420],[460,394],[498,386],[528,380],[545,362],[625,322],[640,314],[700,314],[738,338],[752,354],[786,356],[838,382],[895,406],[1000,398],[1070,388],[1092,400],[1094,440],[1094,474],[1122,494],[672,716]],holes:LDEL,props:[LAMBA],isik:GUN,glow:[],kapi:{cikmaz:{at:[292,432],in:[345,468]},eczane:{at:[538,366],in:[570,402]},yokus:{at:[672,320],in:[674,372]},kuleonu:{at:[1068,410],in:[1012,430]},carsi:{at:[672,692],in:[672,636]}}},
 yokus:{p2:1,ad:"Merdivenli Yokuş",img:"p2/yokus.png",zem:"tas",walk:[[206,494],[256,470],[268,464],[268,442],[296,424],[345,440],[440,412],[490,388],[530,372],[600,336],[625,316],[715,316],[724,338],[748,356],[784,360],[800,368],[806,350],[846,370],[852,394],[895,408],[960,404],[1010,396],[1070,388],[1092,400],[1094,440],[1094,474],[1122,494],[672,716]],holes:LDEL,props:[LAMBA],isik:GUN,glow:[],kapi:{meydan:{at:[672,692],in:[672,636]},cikmaz:{at:[826,372],in:[806,422]},sahte:{at:[1068,410],in:[1012,430]}}},
 cikmaz:{p2:1,ad:"Çıkmaz Sokak",img:"p2/cikmaz.png",zem:"tas",walk:[[206,494],[256,470],[268,464],[268,442],[296,424],[345,440],[440,412],[535,364],[556,354],[610,344],[622,330],[722,330],[734,340],[764,362],[806,386],[862,394],[895,408],[930,406],[1015,404],[1070,388],[1092,400],[1094,440],[1094,474],[1122,494],[672,716]],holes:LDEL,props:[LAMBA],isik:GUN,glow:[[672,190,90,.25]],kapi:{dukkan:{at:[672,336],in:[674,388]},yokus:{at:[292,432],in:[345,468]},meydan:{at:[1068,410],in:[1012,430]}}},
 dukkan:{p2:1,ad:"Karganın Dükkânı",img:"p2/dukkan.png",zem:"tahta",walk:[[470,408],[496,390],[600,430],[745,430],[800,390],[826,392],[866,390],[915,412],[918,446],[982,458],[995,456],[1012,440],[1040,432],[1092,456],[1098,490],[1120,496],[672,716],[404,582],[470,550],[508,500],[486,456],[440,440]],holes:[],props:[{base:[[500,370],[600,415],[745,415],[793,375]],p:[[500,308],[522,300],[523,278],[530,278],[532,298],[543,304],[545,284],[553,284],[555,304],[572,308],[566,300],[586,288],[604,300],[600,328],[630,332],[745,336],[765,316],[786,322],[796,338],[793,375],[745,415],[600,415],[500,370]]}],isik:[[672,430,560,320,1.4]],glow:[[524,230,80,.2],[807,225,80,.2],[977,312,80,.2]],kapi:{cikmaz:{at:[1056,456],in:[1000,492]}}},
 eczane:{p2:1,ad:"Eczane",img:"p2/eczane.png",zem:"adim",walk:[[388,574],[650,444],[650,374],[618,352],[640,332],[720,332],[738,350],[828,396],[868,372],[920,402],[916,444],[950,464],[988,448],[1006,436],[1030,440],[1094,474],[1120,496],[672,716]],holes:[],props:[{base:[[385,565],[643,437]],p:[[342,470],[368,456],[366,425],[374,412],[380,392],[388,392],[396,414],[404,430],[402,446],[440,424],[441,412],[449,412],[452,430],[512,396],[514,384],[540,380],[552,376],[558,352],[572,322],[584,322],[610,338],[612,352],[644,364],[643,437],[385,565],[342,545]]}],isik:GUN,glow:[],kapi:{meydan:{at:[1056,460],in:[1000,486]}},npc:[{x:690,y:372,ad:"Vergi memuru",f:-1,bak:1}]},
 carsi:{p2:1,ad:"Kapalıçarşı",img:"p2/carsi.png",zem:"adim",walk:[[345,542],[372,506],[425,502],[432,458],[482,442],[480,396],[500,394],[562,392],[568,352],[556,332],[640,304],[668,336],[752,380],[748,392],[820,420],[872,394],[912,426],[916,444],[955,464],[988,454],[1006,440],[1040,430],[1094,460],[1096,488],[1120,496],[672,716]],holes:[],props:[],isik:GUN,glow:[],kapi:{meydan:{at:[1052,460],in:[1000,486]}}},
 kuleonu:{p2:1,ad:"Kule Önü",img:"p2/kuleonu.png",zem:"tas",walk:[[206,494],[256,470],[268,464],[268,442],[296,424],[345,440],[376,440],[400,434],[464,414],[470,396],[500,400],[536,382],[566,356],[606,328],[640,324],[705,328],[760,354],[815,378],[850,394],[895,408],[985,400],[986,456],[1000,508],[1044,538],[672,716]],holes:LDEL,props:[LAMBA],isik:GUN,glow:[],kapi:{meydan:{at:[292,432],in:[350,468]}}},
 kogus:{p2:1,ad:"Galata Koğuşu",img:"p2/kogus.png",zem:"adim",walk:[[405,582],[405,510],[412,462],[462,464],[476,424],[508,398],[562,354],[656,307],[690,288],[714,300],[714,342],[764,328],[850,364],[870,376],[966,420],[1000,442],[1035,447],[1094,474],[1118,496],[966,568],[960,530],[892,522],[852,556],[824,570],[824,638],[672,716]],holes:[],props:[{top:1,p:[[825,575],[850,560],[862,535],[895,522],[960,532],[960,568],[870,612],[852,618],[826,605]]},{y:388,p:[[874.5,242],[881,242],[881,370],[874.5,370]]},{y:388,p:[[885.5,246],[889.5,246],[889.5,372],[885.5,372]]},{y:388,p:[[894,250],[902.5,250],[902.5,378],[894,378]]},{y:388,p:[[911,232],[913,232],[913,382],[911,382]]},{y:388,p:[[921.5,236],[923.5,236],[923.5,387],[921.5,387]]},{y:388,p:[[932,244],[934,244],[934,391],[932,391]]},{y:388,p:[[940,254],[948.5,254],[948.5,402],[940,402]]},{y:388,p:[[953.5,262],[957.5,262],[957.5,403],[953.5,403]]},{y:388,p:[[962.5,280],[966.5,280],[966.5,412],[962.5,412]]},{y:388,p:[[874,241],[966,285],[966,290],[874,246]]},{y:388,p:[[874,268],[940,299],[940,304],[874,273]]},{y:388,p:[[947,302],[966,312],[966,317],[947,307]]},{y:388,p:[[874,304],[940,336],[940,341],[874,309]]},{y:388,p:[[947,341],[966,350],[966,355],[947,346]]},{y:388,p:[[874,344],[940,375],[940,380],[874,349]]},{y:388,p:[[947,378],[966,388],[966,393],[947,383]]}],isik:[[580,440,480,320,1.2],[880,420,280,220,.9]],glow:[[852,585,60,.3]],kapi:{},npc:[{x:512,y:424,ad:"Subay",f:1},{x:1012,y:476,ad:"Nöbetçi",f:-1,bak:1}]}
});
const ODAGIT={meydan:"MEYDANA ÇIK",yokus:"YOKUŞA ÇIK",cikmaz:"ÇIKMAZA GİR",dukkan:"DÜKKÂNA GİR",eczane:"ECZANEYE GİR",carsi:"KAPALIÇARŞI'YA GİT",kuleonu:"KULEYE DOĞRU GİT",sahte:"BU SOKAĞA GİR"};
const yolOda=(a,b)=>{if(a===b)return b;const G={[a]:null},Q=[a];while(Q.length){const o=Q.shift();for(const k in ROOMS[o].kapi){if(k in G||!ROOMS[k])continue;if(k==="carsi"&&b!=="carsi")continue;G[k]=o;if(k===b){let q=k;while(G[q]!==a)q=G[q];return q;}Q.push(k);}}return null;};
/* Duvardaki karga işaretleri: f gaganın baktığı yön, sahte martıların boyadığı */
const ISRT={meydan:[{x:629,y:302,f:1,e:-.46,h:38}],yokus:[{x:926,y:374,f:-1,e:.46,h:66},{x:992,y:366,f:1,e:.46,sahte:1,h:62}],cikmaz:[{x:480,y:330,f:1,e:-.46,h:74}]};

/* Kişisel adımlar. ph hangi sahne, kos önce ne bitmeli, bek beklerken görünen yazı */
const ISL2={
 kavgaci:[
  {id:"sorgu",ph:"sabah",q:"SUBAYIN KARŞISINA GEÇ",a:"Ne cevap vereceğin sana kalmış",yer:[["kogus",566,452]],t:"KONUŞ",m:"sorgu",n:3,kim:"kogus"},
  {id:"tasi",ph:"sabah",q:"SANDIKLARI TAŞI",a:"Taşırken gözün etrafta olsun",yer:[["kogus",436,520],["kogus",846,522],["kogus",436,520],["kogus",846,522]],t:["KALDIR","BIRAK","KALDIR","BIRAK"],n:4,w:["","","",""]},
  {id:"arda",ph:"sabah",q:"YAN HÜCREYLE KONUŞ",a:"Duvarın arkasında biri öksürüyor",npc:"arda"},
  {id:"haber",ph:"sabah",kos:"kanat",bek:"PENCEREYİ KOLLA",ba:"Bir karga bugün buradan geçer mi?",q:"KARGAYLA HABER YOLLA",a:"Ne söylersen arkadaşlarına ulaşacak",yer:[["kogus",626,364]],t:"PENCEREYE YAKLAŞ",m:"haber",n:2,npc2:"kargak"},
  {id:"demir",ph:"sabah",q:"YATAĞIN DEMİRİNİ SÖK",a:"İnce bir demir parçası, sonra lazım olur",yer:[["kogus",786,366]],t:"YATAĞA EĞİL",m:"vida",n:3,w:["Gevşedi","Gevşedi","+1 DEMİR PARÇASI"]},
  {id:"say2",ph:"sabah",kos:"gun",bek:"ÖĞLE NÖBETİNİ BEKLE",ba:"Nöbetçiler birazdan yer değiştirecek",q:"İÇERİDEKİ NÖBETİ SAY",a:"Ekip bunu bilirse akşam işi kolaylaşır",yer:[["kogus",560,520]],t:"SAYMAYA BAŞLA",m:"say",n:3,w:["Bir","İki","Üç"]},
  {id:"islik",ph:"sabah",kos:"gun",q:"PENCEREDEN ISLIK ÇAL",a:"Aşağıdaki devriye yukarı bakarsa arkadaşların rahat eder",yer:[["kogus",626,364]],t:"ISLIK ÇAL",n:3,w:["Fiuuu!","Fiuuu!","Fiuuu!"],ara:7000},
  {id:"parlak",ph:"sabah",kos:"nuri",bek:"NÖBETÇİNİN DALMASINI BEKLE",ba:"Taşıdığın küçük sandık hâlâ köşede",q:"SANDIĞIN İÇİNE BAK",a:"Taşıdığın sandıktan ışık sızıyor",yer:[["kogus",796,578]],t:"KAPAĞI ARALA",m:"sandik",n:2,goz:1,w:["Tık","Kapandı"]}],
 haritaci:[
  {id:"kose",ph:"sabah",q:"KÖŞEYİ HARİTAYA İŞLE",a:"Hangi sokakta devriye var, ekip bilsin",yer:[["meydan",820,440]],t:"GÖZLE",m:"goz2",n:1,w:["Haritaya işlendi"]},
  {id:"say",ph:"gunduz",q:"NÖBETİ SAY",a:"Kırmızı dairelere girme, görürler",yer:[["kuleonu",430,450],["kuleonu",690,610],["kuleonu",960,470]],t:"SAKLAN VE SAY",m:"say",n:3,w:["1. nöbet","2. nöbet","3. nöbet"]},
  {id:"not",ph:"gunduz",kos:"haber",bek:"KARGADAN HABER BEKLE",ba:"Kavgacı içeriden bir şey yollayacak",q:"KARGANIN NOTUNU AL",a:"Kavgacı'dan haber var",yer:[["kuleonu",400,520]],t:"NOTU AL",n:1,w:["Not alındı"]}],
 lafebesi:[
  {id:"nobet",ph:"sabah",q:"NÖBETÇİYİ YOLLA",a:"Yokuşu bir martı tutmuş, lafa tut gitsin",yer:[["yokus",770,452]],t:"LAF AT",m:"nobet",n:3,kim:"yokus"},
  {id:"nuri",ph:"gunduz",q:"NURİ USTA'YLA YÜZLEŞ",a:"Çarşı seni unutmamış. Kaçma, doğruyu söyle",yer:[["carsi",530,492]],t:"KONUŞ",m:"nuri",n:3,kim:"nuri"},
  {id:"parcasimit",ph:"gunduz",q:"SİMİT PARÇASI ARA",a:"Nuri Usta \"köşelere bak\" dedi",yer:[["carsi",530,414],["carsi",392,540],["carsi",806,440]],t:"KARIŞTIR",n:3,w:["Boş çuval","Boş kutu","+1 SİMİT PARÇASI"]}],
 firca:[
  {id:"isaret2",ph:"sabah",q:"İŞARETLERİ KARŞILAŞTIR",a:"İkisi ayrı yönü gösteriyor. Biri sahte",yer:[["yokus",946,436]],t:"YAKINDAN BAK",m:"isaret",n:1,w:["Bu gerçek"]},
  {id:"evrak",ph:"gunduz",q:"DAMGALI EVRAK KAP",a:"Memurun kağıtları rüzgarda uçuyor",yer:[["kuleonu",560,560]],t:"KAĞITLARA UZAN",m:"evrak",n:2,w:["+1 evrak","+1 evrak"]},
  {id:"damga",ph:"gunduz",q:"SAHTE DAMGAYI ÇİZ",a:"Koğuş nöbetçisi bu belgeye inanacak",yer:[["kuleonu",380,500]],t:"ÇİZMEYE OTUR",m:"damga",n:1,w:["Belge hazır"]}],
 cansimidi:[
  {id:"kanat",ph:"sabah",q:"KARGANIN KANADINI SAR",a:"Genç Karga uçamıyor. Uçarsa haber taşır",yer:[["yokus",560,560]],t:"SARGIYI ÇIKAR",m:"kanat",n:3,w:["","",""]},
  {id:"selim",ph:"gunduz",q:"BABANLA KONUŞ",a:"Eczanede işler iyi görünmüyor",yer:[["eczane",530,520]],t:"KONUŞ",soh:"selim"},
  {id:"ihlamur",ph:"gunduz",q:"IHLAMUR DOLDUR",a:"Memur dalarsa Eli çabuk dolaba uzanır",yer:[["eczane",420,574]],t:"SEMAVERE GEÇ",m:"dok",n:3,w:["1 bardak","2 bardak","Memur uyudu"]},
  {id:"yedek",ph:"gunduz",q:"YEDEK SARGI AL",a:"Akşam lazım olacak",yer:[["eczane",600,484]],t:"SARGI HAZIRLA",m:"sargi",n:2,w:["+1 sargı","+1 sargı"]}],
 elicabuk:[
  {id:"ritim",ph:"sabah",kos:"yol",q:"DUVARA VUR",a:"Bu işareti çocukken çizerdin. Bir de vuruşu vardı",yer:[["cikmaz",640,372]],t:"DUVARA YAKLAŞ",m:"ritim",n:1,w:["Tık. Tık tık."]},
  {id:"dolap",ph:"gunduz",q:"DOLAPLARI YOKLA",a:"Kutu hangisinde, memur görmeden bul",yer:[["eczane",790,398]],t:"DOLABA YANAŞ",m:"dolap",n:2,goz:1,w:["Boş","Buldum"]},
  {id:"kilit",ph:"gunduz",kos:"ihlamur",bek:"MEMURUN DALMASINI BEKLE",ba:"Can simidi ıhlamur dolduruyor",q:"DOLABIN KİLİDİNİ AÇ",a:"Memur uyurken bitir",yer:[["eczane",790,398]],t:"KİLİDE UZAN",m:"kilit",n:3,w:["Tık","Tık","+1 KİLİTLİ KUTU"]}],
 metalci:[
  {id:"kepenk",ph:"sabah",kos:"ritim",q:"KEPENGİ KALDIR",a:"Sürgü açıldı ama kepenk pas tutmuş",yer:[["cikmaz",690,372]],t:"KEPENGE ASIL",m:"kepenk",n:2,w:["Gıcırt","Açıldı"]},
  {id:"parca",ph:"gunduz",q:"ALET PARÇASI BUL",a:"Kule kapısını zorlayacak alet lazım",yer:[["carsi",716,384],["carsi",950,482],["carsi",606,360]],t:"TEZGAHA BAK",m:"parca",n:3,w:["+1 kol","+1 yay","+1 uç"]},
  {id:"alet",ph:"gunduz",kos:"nuri",bek:"NURİ USTA'NIN ÖRSÜNÜ BEKLE",ba:"Laf ebesi onunla barışırsa örsünü verecek",q:"ALETİ DÖV",a:"Parçaları birleştir",yer:[["carsi",402,528]],t:"ÖRSE GEÇ",m:"dov2",n:3,w:["ÇIN!","ÇIN!","+1 KAPI ALETİ"]}]};
/* Ekibe duyurulan sonuçlar: [ad, ne işe yaradı] */
const SONUC2={kose:["Köşe haritada","Devriyenin beklediği sokaklar belli"],nobet:["Yokuş boşaldı","Nöbetçi kahvaltı aramaya gitti"],kanat:["Kanat sarıldı","Genç Karga artık haber taşıyor"],isaret2:["Gerçek işaret","Kemerli geçitten gidin"],ritim:["Kapıdan ses geldi","Metalci kepengi kaldırabilir"],kepenk:["Kepenk açıldı","Dükkâna girin"],
 haber:["İçeriden haber var","Karga kulenin önüne gidiyor"],say:["Nöbet saatleri","Akşam ne zaman gireceğiniz belli"],damga:["Sahte belge","Koğuş nöbetçisini geçirecek"],ihlamur:["Memur uyudu","Eli çabuk dolaba uzanabilir"],yedek:["Yedek sargı","Akşama iki sargı fazla"],kilit:["Kilitli kutu","Karganın bedeli hazır"],nuri:["Nuri Usta barıştı","Metalci örsü kullanabilir"],parcasimit:["Simit parçası","Kapıdaki martılar buna dayanamaz"],alet:["Kapı aleti","Paslı kilidi zorlayacak"]};
const SONUC2R={};for(const r in ISL2)for(const A of ISL2[r])SONUC2R[A.id]=r;
Object.assign(IPUCU,{yer2:["Karganın yeri","Dükkân çıkmaz sokakta. Duvara bir kere, sonra iki kere hızlı vurunca kepenk açılıyor."],sevk:["Sabaha karşı","Kavgacı sabaha karşı Karaköy'den vapura bindirilecek, Haydarpaşa'ya."],arka:["Kulenin arkası","Arka kapının kilidi paslı, önünde kimse durmuyor."],degis:["Nöbet değişimi","Nöbetçiler iki saatte bir değişiyor. O sırada koğuş beş dakika boş."],kose:["Devriyeler","Cihangir meydanından sola sapan sokakta devriye bekliyor."]});

/* Yeni küçük oyunların kalanları */
MINI.goz.N=NOTLAR;MINI.goz.oda="rihtim";
MINI.goz2={...MINI.goz,oda:"meydan",N:[{ad:"Devriye",w:"Soldaki kemerin gölgesinde iki şapka var. Oradan gidilmez.",k:[176,262,284,160]}]};
MINI.kanat={...MINI.sar,ad:"Kanadı sar",yar:"Basılı tut, yavaşça dolansın.",can:s=>34+s.i*22};
MINI.kepenk={...MINI.sar,ad:"Kepengi kaldır",yar:"Basılı tut, asıl!",btn:"ASIL",
 tamam(s){s.v=1;s.bs=0;SES.cal("metal",.8);mSoz(s,s.i?"AÇILDI!":"YARISI KALKTI");mGonder(s);},
 ciz(q,s,W,H,dt){if(s.bs){s.v+=dt/1.4;if(Math.random()<.12)SES.cal("tahta",.4);if(s.v>=1)this.tamam(s);}else if(!mBek(s))s.v=Math.max(0,s.v-dt*1.6);const u=Math.min(1,(s.i+Math.min(1,s.v))/s.n),t=s.bs?Math.sin(performance.now()/28)*2:0;q.fillStyle="#0d0a12";q.fillRect(W/2-110,4,220,H-6);q.fillStyle="rgba(150,90,220,.35)";q.fillRect(W/2-110,4,220,H-6);const h=(H-6)*(1-u);for(let y=4;y<4+h;y+=9){q.fillStyle="#7a5a48";q.fillRect(W/2-110+t,y,220,7);q.fillStyle="#9c7660";q.fillRect(W/2-110+t,y,220,2);}}};
const TEZ=[["Karga Tüyü",50,"Yürüyüşün hızlanır"],["Nazar Boncuğu",30,"Bir darbeyi ya da yakalanmayı üstüne alır"],["Çay Molası",15,"Canını doldurur, kavgada bir kere"]];
MINI.tezgah={ad:"Karganın tezgahı",yuz:"bilge",yar:"",secmeli:1,boy:6,yerel:1,
 kur(s){this.sor(s,"Gözünle bak. Elinle bakarsan ödersin.");},
 sor(s,w){Client.miniMetin(w);const E=Client.esy||[0,0,0],P=Client.me.sikke||0;Client.miniSec(TEZ.map(([a,f,n],i)=>[a+" · "+f+" sikke · "+(E[i]?"Sende var":n),()=>{if(Client.esy&&Client.esy[i])return this.sor(s,"Birini aldın. İkincisi seni hafifletmez.");if(P<f)return this.sor(s,"Cebin boş, elin dolu olmaz. "+f+" sikke.");Client.send({t:"satin",i});SES.cal("sikke");setTimeout(()=>{if(Client.mini===s)this.sor(s,"Senindir. Geri almam.");},450);}]));},
 ciz(){},tamam(s){Client.miniKapat();}};
MINI.vida={...MINI.kilit,ad:"Demiri sök",yar:"Vida yeşile gelince çevir.",btn:"ÇEVİR",tamam(s){s.don=.45;SES.cal("metal",.5);mSoz(s,s.i>=s.n-1?"SÖKÜLDÜ!":"GEVŞEDİ");s.z=.25+Math.random()*.5;mGonder(s);}};
MINI.dov2={...MINI.dov,ad:"Aleti döv"};

/* ---------- İnsanlar ---------- */
{const Y=[
 {id:"bilge",ad:"Bilge Karga",o:"dukkan",x:672,y:364,f:1,boy:108,ac:{_:"Dokunma. Ona da dokunma. Konuşabilirsin.",gunduz:"Hâlâ buradasın. Güneş yürüyor, sen duruyorsun."},
  s:[{q:"Bu kutuda ne var?",c:["Hafızam. Bir kısmı en azından. Gerisini sorma."]},{q:"Martılar nasıl bu kadar büyüdü?",c:["Üç yıldır herkes bunu soruyor. Ben de soruyorum. Cevabı bulan ilk gelip bana söylesin."]},{q:"Eli çabuk'u nereden tanıyorsun?",id:"e",c:["Küçükken duvarıma tebeşirle karga çizen bir çocuk vardı. Gagasını hep fazla uzun yapardı."]},{q:"Neden bize yardım ediyorsun?",c:["Yardım etmiyorum, takas yapıyorum. Aradaki farkı bir gün anlarsın."]}]},
 {id:"selim",ad:"Eczacı Selim",o:"eczane",x:505,y:440,f:1,ac:{_:"Sesini alçalt evladım. İçerideki memur her şeyi yazıyor.",gunduz:"Dolaba bakma, memur bakışını takip ediyor."},
  s:[{q:"Haraç ne kadar?",c:["Her ay başka. Bu ay iki kutu antibiyotik istediler. Martı antibiyotiği ne yapsın?"]},{q:"Eczaneyi kapatmayı düşündün mü?",c:["Düşündüm. Sonra birisi gece yarısı kapıyı çaldı, çocuğu ateşliydi. Açtım. Hâlâ açığım."]},{q:"Memur ihlamur sever mi?",c:["Üç bardağa kadar memurdur. Üçüncüden sonra sadece yaşlı bir kuş."]}]},
 {id:"nuri",ad:"Nuri Usta",o:"carsi",x:458,y:482,f:1,ac:{_:"Bakacaksan bak, dokunacaksan öde."},
  s:[{q:"Çarşı eskiden nasıldı?",c:["Gürültülüydü. Şimdi de gürültülü ama kimse pazarlık etmiyor. Asıl sessizlik bu."]},{q:"Örsü kimden aldın?",c:["Üsküdarlı bir ustadan. Eli iyiydi, borcu kötüydü. Çırağı vardı bir de, konuşmayan."],dus:0},{q:"Vergi defteri nerede tutuluyor?",c:["Mısır Çarşısı'nda diyorlar. Gören yok, ödeyen çok."]}]},
 {id:"arda",ad:"Arda",o:"kogus",x:921,y:385,f:-1,ac:{_:"Duvara yaklaş, nöbetçi duymasın. Sen yenisin."},
  s:[{q:"Sen kimsin?",c:["Arda. Mimarlık. Tabldota itiraz ettim, üç ay oldu. Dolabım duruyor mu?"],id:"a"},{q:"Üç aydır burada mısın?",sonra:"a",c:["Burada bir gece kalırsın. Beni unuttular. Listede adım iki kere yazılmış, biri gitti, biri kaldı."]},{q:"Dolabını toplamışlar.",sonra:"a",c:["Montum da mı? ... Hüseyin Abi mi? O zaman sağlamdır. Sağ ol."]},{q:"Buradan çıkan oldu mu?",c:["Kapıdan mı? Vapura. Pencereden bir karga. O da girmek için."]},{q:"Şu sandıklarda ne var?",c:["Haydarpaşa'ya giden mallar. Birini üç nöbetçi taşıdı, küçücüktü. Garip olan o."]}]},
 {id:"cem2",ad:"Cem",o:"yokus",x:470,y:520,f:1,ac:{_:"Siz de mi buradan çıktınız? Ben de kaçarken bu yokuşa saptım."},
  s:[{q:"Karga işaretini nerede görmüştün?",c:["Bu yokuşta. Ama dün akşam bir tane daha çizmişler. İkisi ayrı yere bakıyor, kafam karıştı.","Resimden anlayan biri baksın."]},{q:"Elin nasıl oldu?",c:["Kapı gibi. Yani iyi. Kapı şakası yapıyorum artık, demek ki geçmiş."]},{q:"Bizimle gelir misin?",c:["Ben burada durayım, gelen olursa öksürürüm. İyi öksürürüm."]}]},
 {id:"karga2",ad:"Genç Karga",o:"yokus",x:600,y:540,f:-1,boy:50,ac:{_:"Şşt. Merdivenlerde ayağım kaydı. Kanadım demedim, ayağım dedim.",gunduz:"Gidip geliyorum. Kanat tutuyor."},s:[{q:"Yolu sen söylesen?",c:["Söylersem bulmuş olmazsınız. O öyle istiyor. İşaretlere bakın, gagaya bakın."]},{q:"Bilge Karga nasıl biri?",c:["Yaşlı. Tek gözü var, iki göz görür. Verdiğini yazar, aldığını unutur."]}]},
 {id:"karga3",ad:"Genç Karga",o:"kuleonu",x:360,y:540,f:1,boy:50,sart:"haber",ac:{_:"Geldim. Nefesimi alayım. Kule yüksek."},s:[{q:"Kavgacı nasıl?",c:["Kaşı yarık, karnı aç, morali fena değil. Sizi sordu, adınızı söylemedi."]}]},
 {id:"kargak",ad:"Genç Karga",o:"kogus",x:596,y:298,f:-1,boy:50,sart:"kanat",ac:{_:"Gak. Demir parmaklık soğuk oluyor."},s:[{q:"Arkadaşlarım nerede?",c:["Aşağıda. Birbirlerini bulmuşlar, şimdi seni bulacaklar."]}]}
];for(const n of Y){n.p2=1;if(n.id==="nuri")n.s.forEach(q=>delete q.dus);NPCLER.push(n);NPCM[n.id]=n;(ROOMS[n.o].npc||(ROOMS[n.o].npc=[])).push(n);}}
Object.assign(TANIS,{bilge:{metalci:"Tezgahın terazisi ayarlı. Bu kuş kimseyi tartmadan konuşmaz.",cansimidi:"Tek gözü yıllar önce kapanmış. Kim baktıysa iyi bakmış.",haritaci:"Raflardaki haritaların hiçbiri aynı şehri göstermiyor.",lafebesi:"Bununla laf yarışına girme. O, sustuğunda da kazanıyor.",elicabuk:"Bu sesi tanıyorsun. \"Güzel, bir daha.\"",firca:"Siyahın içinde yedi ayrı siyah var. Saymayı bıraktın."},
 selim:{cansimidi:"Baban iki kilo vermiş. Sana söylemeyecek.",elicabuk:"Anahtarı memurun belinde. Memurun gözü de senin belinde."},nuri:{lafebesi:"Seni tanıdı. Kaçma. Bir kere de kaçma.",metalci:"Örsün üstündeki çentik. O çentiği sen açmıştın."},arda:{kavgaci:"Sesi genç, öksürüğü yaşlı. Üç ay dedi."},karga2:{cansimidi:"Sol kanat. Kırık değil, burkulmuş. Üç tur sargı yeter."}});
Object.assign(SAHNES.kavgaci,{sabah:["guc","Duvar taş, parmaklık demir. Yumrukla olmaz. Şimdilik."],gunduz:["bil","Bakma, say. Kaç kapı, kaç şapka."]});
Object.assign(SAHNES.metalci,{sabah:["day","Ayakların su topladı. Botların değil, ayakların."],dukkan:["day","Buradaki her menteşe yağlı. Biri bu dükkâna iyi bakıyor."],gunduz:["day","Paslı kilide paslı alet olmaz. Temiz iş lazım."]});
Object.assign(SAHNES.cansimidi,{sabah:["bil","Kendi mahallen. Yine de bütün perdeler kapalı."],dukkan:["bil","Babanın adını söyledi. Nereden biliyor?"],gunduz:["ile","Babana iyi olduğunu söyle. Yalan olsa da."]});
Object.assign(SAHNES.haritaci,{sabah:["bil","Bu meydanın beş çıkışı var. Dördü yanlış."],dukkan:["bil","Bu dükkân hiçbir planda yok. Hoşuna gitti."],gunduz:["hiz","Kuledekiler hızlı. Daireleri say, sonra adım at."]});
Object.assign(SAHNES.lafebesi,{sabah:["ile","Sabahın bu saatinde kimse iyi yalan söyleyemez. Sen hariç."],dukkan:["ile","Dinle. Ne istediğini en son söyler."],gunduz:["ile","Kapalıçarşı. Üç yıldır bu kelimeyi atlayarak konuşuyordun."]});
Object.assign(SAHNES.elicabuk,{sabah:["hiz","Bu sokakları ayakların biliyor. Aklın sonradan geliyor."],dukkan:["hiz","Ceplerin boş kalsın. Burada olmaz."],gunduz:["hiz","Memurun gözü iyi, kulağı kötü."]});
Object.assign(SAHNES.firca,{sabah:["bil","Tablondaki merdiven. Aynısı. Sen buraya hiç gelmedin."],dukkan:["bil","Duvardaki işareti çizen el, seninki gibi titriyor."],gunduz:["bil","Damganın kanadı altı tüy. Beş çizersen yakalanırsın."]});
BAK.push({o:"dukkan",x:610,y:446,b:"TEZGAHA BAK",mini:"tezgah",L:[""]},{o:"kogus",x:560,y:600,b:"ŞINAV ÇEK",s:"adim",L:["On. Kaş acıyor.","Yirmi. Nöbetçi sayıyor, sen saymıyorsun.","Otuz. Nöbetçi alkışlayacaktı, vazgeçti."]},{o:"kogus",x:690,y:320,b:"DUVARA ÇENTİK AT",s:"tik",L:["Bir çentik. Bir gece bile olmadı.","Yanındaki çentikleri saydın. Doksan iki."]},{o:"meydan",x:450,y:440,b:"KALDIRIMA OTUR",s:"adim",L:["Taş daha soğuk. Güneş birazdan buraya gelir.","Bir pencere açıldı, seni görünce kapandı."]},{o:"dukkan",x:478,y:440,b:"RAFLARA BAK",s:"tik",L:["Kavanozun birinde düğmeler, birinde anahtarlar, birinde bir tek süt dişi.","Duran bir saat. Üç yıl öncesini gösteriyor."]},{o:"eczane",x:948,y:484,b:"TARTIL",s:"metal",L:["Elli küsur. Ceplerini de tarttı.","İbre biraz titredi, sonra vazgeçti."]},{o:"carsi",x:560,y:620,b:"FİYAT SOR",s:"is",L:["\"Sana kaça gelir\" dedi. Ne sattığını söylemedi.","Kilime dokundun. Dokunma parası istedi."]},{o:"yokus",x:680,y:610,b:"MERDİVENİ SAY",s:"tas",L:["Kırk iki basamak. Biri kırık.","Kırk üç. Birini iki kere saydın."]});

/* ---------- Geçiş slaytları ---------- */
const SLAYT={giris:GIRIS,
 kacis:[["p2-merdiven",["Hüseyin Abi'nin merdiveni yıllardır açılmamıştı.","Kapı arkanızdan kapandı. Altı kişi, tek fener."],[.5,1,.5,0]],["p2-sabah",["Bütün gece yürüdünüz. Sis kalkarken Cihangir'deydiniz.","Karga \"arka sokak\" demişti. Hangisi olduğunu söylememişti."],[0,.6,1,.4]]],
 tekne:[["p2-tekne",["Seni küçük bir tekneye bindirdiler. Kimse konuşmadı.","Karşıda ışığı hiç sönmeyen bir kule vardı."],[1,.5,0,.5]],["kogus",["Sabah oldu. Işık küçük bir pencereden giriyor.","Buraya Galata Koğuşu diyorlar. Bir gece kalınıyormuş."],[.2,.3,.8,.7]]],
 kopru:[["p2-kopru",["Kapalıçarşı, Fatih. Köprüden geçmek bir simit parasıydı, şimdi iki sikke.","Laf ebesi buraya üç yıldır uğramadı."],[0,.5,1,.5]]],
 kopru2:[["p2-kopru2",["Alet çantada, simit parçası mendilin içinde.","Dönüşte ikisi de daha az konuştu."],[1,.5,0,.5]]]};
const sDur=g=>1.8+g[1].reduce((t,w)=>t+asure(w),0), sTop=l=>SLAYT[l].reduce((t,g)=>t+sDur(g),0), sSira=(l,sn)=>{let i=0;for(const L=SLAYT[l];i<L.length-1&&sn>=sDur(L[i]);i++)sn-=sDur(L[i]);return i;};
/* Karga amblemi (tablodaki kargadan) */
let KRG=null;const kargaCiz=(q,x,y,h,f,a=1)=>{if(!KRG)return;const w=h*KRG.width/KRG.height;q.save();q.globalAlpha=a;q.translate(x,y);q.scale(f<0?1:-1,1);q.drawImage(KRG,-w/2,-h,w,h);q.restore();};

/* ---------- Oda sahibi: ikinci perdenin akışı ---------- */
Object.assign(Host,{ y2:{}, hbr:[], tur2:0,
 basla2(){if(!this.ins().length){this.log("Önce en az bir oyuncu girsin");return;}const yeni=this.ph==="lobi";for(const r of ROLES)if(!this.pl[r.id]||!this.pl[r.id].on)this.pl[r.id]={id:r.id,name:"",o:"meydan",x:600,y:560,f:1,back:false,d:0,hit:0,hurt:0,sikke:0,bot:true,on:true};
  if(yeni){this.takim=[["isaret","firca","firca"],["iz3","haritaci","karga"],["merdiven","haritaci","huseyin"]];this.kul=[];this.hafiza={};this.tur=Date.now();for(const k in KATKI)this.kat[k]=2;for(const p of Object.values(this.pl))Object.assign(p,{ip:[],sor:{},br:{},du:{},hat:{}});}
  this.kim="kavgaci";this.y2={};this.hbr=[];this.es=[];this.su=[];this.gulls=[];this.yem=null;this.srg=Math.min(4,this.srg||0);
  for(const p of Object.values(this.pl)){Object.assign(p,{hp:100,down:0,yara:0,kacti:0,cag:null,cagB:null,hz:0,ad2:0,yn2:0,sonA:"",sup:0,cik:0,kon2:{}});const i=ROLES.findIndex(r=>r.id===p.id);if(p.id==="kavgaci")this.koy(p,"kogus",470,470);else this.koy(p,"meydan",560+i*38,560+(i%2)*44);}
  this.defter();this.sahne("gecis");},
 adim2(p){const L=ISL2[p.id];while(p.ad2<L.length&&p.id!=="kavgaci"&&L[p.ad2].ph==="sabah"&&!["gecis","sabah"].includes(this.ph)){this.y2[L[p.ad2].id]=1;p.ad2++;p.yn2=0;}if(p.id==="kavgaci"){const Y=this.y2,ol=A=>!Y[A.id]&&(!A.kos||Y[A.kos]);let A=L.find(A=>A.id===p.sonA&&ol(A)&&p.yn2>0)||L.find(ol)||L.find(A=>!Y[A.id])||null;if(A&&p.sonA!==A.id){p.sonA=A.id;p.yn2=0;p.yuk=0;}return A;}const A=L[p.ad2];if(!A)return null;if(p.id!=="kavgaci"&&A.ph==="gunduz"&&this.ph!=="gunduz")return null;return A;},
 yolAcik(){return !!(this.y2.nobet&&this.y2.isaret2);},
 hepsi2(f){return this.on().filter(p=>p.id!=="kavgaci").every(f);},
 say2(ph){return this.on().filter(p=>p.id!=="kavgaci").filter(p=>!ISL2[p.id].some(A=>A.ph===ph&&!this.y2[A.id])).length;},
 gorev2(p){const ph=this.ph,Y=this.y2;if(ph==="gecis")return {q:p.id==="kavgaci"?"GALATA'YA":"GECE YARISI"};if(ph==="ara")return {q:"GÜNEŞ BATIYOR"};
  if(p.id==="kavgaci"){const A=this.adim2(p);if(A)return this.adimGorev(p,A);const n=this.say2(ph==="sabah"?"sabah":"gunduz");return {q:"AKŞAMI BEKLE",a:ph==="sabah"?"Arkadaşların Cihangir'de kargayı arıyor. Etrafa bak, Arda'yla konuş":ph==="gunduz"?"Arkadaşların hazırlanıyor "+n+"/6. Etrafa bak, Arda'yla konuş":"Hava kararıyor",s:p.bot?["kogus",470,470]:undefined};}
  if(ph==="dukkan"||ph==="donus")return {q:p.o==="dukkan"?"BİLGE KARGA'YI DİNLE":"DÜKKÂNA GİR",s:p.o==="dukkan"&&!p.bot?undefined:["dukkan",640,480]};
  const A=this.adim2(p);
  if(ph==="sabah"){if(Y.kepenk)return {q:p.o==="dukkan"?"ARKADAŞLARINI BEKLE":"KARGANIN DÜKKÂNINA GİR",a:"Gelmeyen: "+(this.adlar(q=>q.id==="kavgaci"||q.o==="dukkan")||"yok"),s:p.o==="dukkan"&&!p.bot?undefined:["dukkan",640,480]};
   if(A&&(!A.kos||(A.kos==="yol"?this.yolAcik():Y[A.kos])))return this.adimGorev(p,A);
   if(this.yolAcik())return {q:p.o==="cikmaz"?"KAPI YOK, KARGA VAR":"KEMERLİ GEÇİTTEN GİT",a:p.o==="cikmaz"?(Y.ritim?"Metalci kepengi kaldırıyor":"Eli çabuk duvarı dinliyor"):"Gerçek işaret orayı gösteriyor",s:p.o==="cikmaz"&&!p.bot?undefined:["cikmaz",640,520]};
   if(p.o==="meydan")return {q:"KARGANIN YERİNİ BUL",a:"Duvardaki karganın gagası nereye bakıyorsa yol orası",s:p.bot||Y.kose||Date.now()-this.t0>22000?["yokus",620,590]:undefined};
   const e=[!Y.nobet&&"Laf ebesi nöbetçiyle",!Y.isaret2&&"Fırça işaretlerle"].filter(Boolean).join(", ");return {q:"YOKUŞTA İKİ İŞARET VAR",a:e?e+" uğraşıyor. Cem de burada":"Yol açılıyor",s:p.bot?["yokus",640,600]:undefined};}
  if(A){if(A.kos&&!Y[A.kos])return {q:A.bek,a:A.ba,s:p.bot||p.o!==A.yer[0][0]?[A.yer[0][0],A.yer[0][1]+(p.bot?40:0),A.yer[0][2]+(p.bot?30:0)]:undefined};return this.adimGorev(p,A);}
  if(["metalci","lafebesi"].includes(p.id)&&p.o==="carsi"&&!Y.dert)return {q:"BİRBİRİNİZİ BEKLEYİN",a:p.id==="metalci"?"Laf ebesi simit arıyor":"Metalci aleti dövüyor",s:p.bot?["carsi",640,540]:undefined};
  return {q:p.o==="dukkan"?"ARKADAŞLARINI BEKLE":"DÜKKÂNA DÖN",a:p.o==="dukkan"?"Hazırlık "+this.say2("gunduz")+"/6. Gelmeyen: "+(this.adlar(q=>q.id==="kavgaci"||q.o==="dukkan")||"yok"):"İşin bitti, Bilge Karga bekliyor",s:p.o==="dukkan"&&!p.bot?undefined:["dukkan",640,500]};},
 adimGorev(p,A){if(A.kos&&A.bek&&!this.y2[A.kos])return {q:A.bek,a:A.ba,s:undefined};if(A.npc){const n=NPCM[A.npc];if(p.bot)return {q:A.q,s:[n.o,n.x-30,n.y+20],b:"KONUŞ",f:()=>this.bitir2(p,A)};return {q:A.q,a:A.a,s:[n.o,n.x,n.y+16]};}
  const i=p.yn2||0,n=A.n||1,y=A.yer[A.yer.length>1?i:0];return {q:A.q+(n>1?" "+i+"/"+n:""),a:A.a,s:y,b:Array.isArray(A.t)?A.t[i]:A.t,m:A.m,i,n,f:d=>this.is2(p,A,d)};},
 is2(p,A,d={}){const i=p.yn2||0,n=A.n||1;
  if(A.soh){if(p.shT)return;p.shT=1;this.soh2(A.soh,p.o,()=>{p.shT=0;this.bitir2(p,A);});return;}
  if(A.goz&&!this.gozu2(p.id)[0]){if(p.bot)return;p.sup=(p.sup||0)+1;p.supT=Date.now();const k=p.id==="kavgaci";if(p.sup>=3){p.sup=0;this.ev({k:"soz",n:p.o,w:k?"Sandığa değil, işine bak!":"Uzaklaş oradan!"});this.koy(p,p.o,k?520:620,k?540:560);}else if(Date.now()-(this.azar||0)>3000){this.azar=Date.now();this.ev({k:"soz",n:p.o,w:k?"Ne bakıyorsun oraya?":"Elini çek o dolaptan."});}return;}
  if(MINI[A.m]&&MINI[A.m].R){const R=MINI[A.m].R[i],c=R&&(p.bot?R.s.find(c=>c[1]):R.s[d.r]);if(!c)return;this.soz(p.id,c[0]);if(NPCM[A.kim])this.ev({k:"soz",o:p.o,kim:A.kim,w:c[2]});else if(A.kim==="yokus"){const m=this.gulls.find(m=>m.nob);if(m)this.ev({k:"soz",m:m.i,w:c[2]});}else if(A.kim)this.ev({k:"soz",n:A.kim,w:c[2]});if(!c[1])return;if(A.id==="haber")this.hbr.push(c[0]);}
  if(A.ara){if(Date.now()-(p.arT||0)<A.ara)return;p.arT=Date.now();}if(A.id==="islik"){this.isT2=Date.now()+6500;this.ev({k:"soz",o:"kogus",r:p.id,w:["Fiuuu!","Hey, aşağıdakiler! Şapkan ters!","Bir şarkı bilir misiniz?"][i]});this.ev({k:"duduk",o:"kogus"});for(const q of this.ins())if(q.o==="kuleonu")this.to(q.id,{t:"tost",a:"YUKARIDAN ISLIK GELDİ",w:"Devriye kuleye bakıyor",id:"kavgaci",alt:"Kavgacı oyalıyor, 6 saniyen var"});}
  p.yn2=i+1;const w=A.w&&A.w[i];if(w)this.ev({k:"yazi",r:p.id,w});if(A.id==="kanat")this.ev({k:"iyi",r:p.id});if(A.id==="yedek")this.srg++;if(A.id==="tasi"){p.yuk=i%2?0:1;if(i%2)this.to(p.id,{t:"tost",a:"GÖZÜNE TAKILDI",w:["Arka kapı","Nöbet değişimi"][i>>1],alt:GORDU[i>>1]});}
  if(p.yn2>=n)this.bitir2(p,A);},
 bitir2(p,A){this.y2[A.id]=1;p.ad2++;p.yn2=0;p.yuk=0;p.sikke+=10;p.gorev++;this.log(ROLE[p.id].name+": "+(SONUC2[A.id]?SONUC2[A.id][0]:A.q));const T=this.takim=this.takim||[],ek=(i,k)=>{if(!T.some(t=>t[0]===i)){T.push([i,p.id,k||p.id]);this.defter();}};
  if(A.id==="nobet"){const m=this.gulls.find(m=>m.nob);if(m)this.sonra(1.5,()=>{m.git=1;});}
  if(A.id==="kose")ek("kose");if(A.id==="ritim")ek("yer2");
  if(A.id==="not"){for(const h of this.hbr.slice(0,2))this.to(p.id,{t:"tost",a:"KAVGACI'DAN",w:"Not",id:"kavgaci",alt:h});ek("arka","kavgaci");ek("degis","kavgaci");this.to("kavgaci",{t:"tost",a:"GENÇ KARGA",w:"Cevap var",id:"karga",alt:"\"Akşam geliyoruz. Yerinden kıpırdama\" dediler. Sanki kıpırdayabiliyormuşsun gibi."});}},
 soh2(ad,o,son){const L=SOZ2[ad].filter(([k])=>typeof k!=="string"||(this.pl[k]&&this.pl[k].on));let t=0;for(const [k,w] of L){this.sonra(t,()=>{if(typeof k==="string")this.soz(k,w);else this.ev({k:"soz",o,kim:k.kim,w});});t+=sure(w)+.35;}if(son)this.sonra(t,son);return t;},
 /* memur ya da nöbetçi bakmıyor mu: [boş mu, kalan, toplam] */
 gozu2(r){if(r!=="kavgaci"&&this.y2.ihlamur)return [1,9,9];const A=2.7,B=2.1,t=((Date.now()-this.t0)/1000+(r==="kavgaci"?1.3:0))%(A+B);return t<B?[0,B-t,B]:[1,A+B-t,A];},
 /* Kapı: "" geçilir, yazı dönerse geçilmez */
 kapi2(p,to){const ph=this.ph,Y=this.y2;if(p.id==="kavgaci")return "KİLİTLİ";if(ph==="dukkan"||ph==="donus")return to==="dukkan"||p.o!=="dukkan"?"":"ÖNCE KARGAYI DİNLE";if(ph==="ara"||ph==="gecis")return "BEKLE";
  if(to==="sahte")return ph==="sabah"?"DEVRİYE":"BURASI ÇIKMIYOR";
  if(ph==="sabah"){if(to==="cikmaz"&&p.o==="meydan")return "DEVRİYE";if(["eczane","kuleonu","carsi"].includes(to))return "ÖNCE KARGAYI BUL";if(to==="cikmaz")return !Y.nobet?"NÖBETÇİ YOLU TUTUYOR":"";if(p.o==="cikmaz"&&to==="meydan")return "ORADA DEVRİYE VAR";if(to==="dukkan")return Y.kepenk?"":"KEPENK KAPALI";return "";}
  if(to==="carsi"&&!["metalci","lafebesi"].includes(p.id))return "UZAK YER, METALCİ İLE LAF EBESİ GİDİYOR";if(p.o==="carsi"&&!Y.dert)return "ÖNCE ÇARŞIDAKİ İŞİ BİTİRİN";return "";},
 gecis2(p,to){const e=this.kapi2(p,to);if(e){if(e==="DEVRİYE"){p.hp=Math.max(20,p.hp-10);const k=Object.values(ROOMS[p.o].kapi)[0].in;this.ev({k:"yazi",r:p.id,w:"DEVRİYE! KAÇTIN"});this.to(p.id,{t:"tost",a:"YANLIŞ SOKAK",w:"Devriye vardı",id:"marti",alt:"Geri kaçtın. İşaretin gagasına bak."});this.koy(p,p.o,p.o==="meydan"?640:k[0],p.o==="meydan"?600:k[1]);}else this.ev({k:"yazi",r:p.id,w:e});return;}
  if(to==="carsi")this.to(p.id,{t:"slayt",l:"kopru"});if(p.o==="carsi")this.to(p.id,{t:"slayt",l:"kopru2"});this.gec(p,to);if(to==="carsi"&&!this.y2.yuha){this.y2.yuha=1;this.sonra(p.bot?1:sTop("kopru")+.5,()=>{this.ev({k:"gurultu",o:"carsi",x:640,y:420,w:"YUUUH!",g:8});this.soh2("yuha","carsi");});}},
 sahne2(ph){const now=Date.now();if(ph==="gecis")for(const p of Object.values(this.pl))p.hz=0;
  if(ph==="sabah"||ph==="dukkan")this.gulls=[];if(ph==="sabah"&&!this.y2.nobet)this.marti("yokus",800,430,9,{uysal:1,f:-1,nob:1});
  if(ph==="dukkan")this.sonra(1.5,()=>this.soh2("dukkan","dukkan",()=>{this.duy2("GÜNDÜZ","Bölünün. Herkesin işi başka yerde.");this.sahne("gunduz");}));
  if(ph==="gunduz"){this.y2.gun=1;this.gulls=[];this.devriye();}
  if(ph==="donus"){this.gulls=[];this.sonra(1.5,()=>this.soh2("donus","dukkan",()=>{const T=this.takim;if(!T.some(t=>t[0]==="sevk")){T.push(["sevk","elicabuk","bilge"]);this.defter();}this.bt2=Date.now();}));}},
 /* nazar boncuğu bir kere korur */
 nazar(p){if(!p.esy||!p.esy[1])return false;p.esy[1]=0;this.ev({k:"yazi",r:p.id,w:"NAZAR BONCUĞU KIRILDI"});p.grT=Date.now()+2500;return true;},
 satin(p,i){const T=TEZ[i];if(!T||p.o!=="dukkan")return;p.esy=p.esy||[0,0,0];if(p.esy[i]||p.sikke<T[1])return;p.sikke-=T[1];p.esy[i]=1;this.log(ROLE[p.id].name+" aldı: "+T[0]);},
 duy2(bas,yazi,rk){for(const {conn,role} of this.conns.values())if(role&&role!=="kavgaci")this.send(conn,{t:"ev",k:"duyuru",bas,yazi});},
 devriye(){for(const D of [[[520,420],[900,430]],[[880,600],[600,650],[760,520]]]){const [x,y]=D[0];this.marti("kuleonu",x,y,9,{uysal:1,yolu:D,yi:1,gr:92});}},
 sim2(dt){const ph=this.ph,now=Date.now(),sn=(now-this.t0)/1000,I=this.ins();
  if(ph==="son"&&I.length&&I.every(p=>p.hz)){this.basla2();return;}if(!P2[ph])return;
  if(ph==="gecis"&&(sn>Math.max(sTop("kacis"),sTop("tekne"))||(I.length&&I.every(p=>p.hz)))){this.sahne("sabah");return;}
  const K=this.pl.kavgaci;if(K&&K.kon2&&K.kon2.arda){const A=this.adim2(K);if(A&&A.npc==="arda")this.bitir2(K,A);}
  if(ph==="sabah"&&this.y2.kepenk){const d=this.hepsi2(p=>p.o==="dukkan");if(d||(this.on().some(p=>p.o==="dukkan"&&!p.bot)&&(this.dkT=this.dkT||now)&&now-this.dkT>45000)){this.dkT=0;for(const p of this.on())if(p.id!=="kavgaci"&&p.o!=="dukkan")this.koy(p,"dukkan",700,540);this.sahne("dukkan");}return;}
  if(ph==="gunduz"){if(this.y2.alet&&this.y2.parcasimit&&!this.y2.dert&&!this.drt){this.drt=1;this.soh2("dert","carsi",()=>{this.y2.dert=1;this.drt=0;});}
   for(const m of this.gulls)if(m.yolu){const [x,y]=m.yolu[m.yi],l=Math.hypot(x-m.x,(y-m.y)*1.6);{const bk=now<(this.isT2||0);m.gr=bk?34:92;if(bk){m.back=true;continue;}}if(m.dur>0){m.dur-=dt;continue;}if(l<10){m.yi=(m.yi+1)%m.yolu.length;m.dur=.9;}else move(m,(x-m.x)/l,(y-m.y)*1.6/l,96,dt);
     for(const p of this.on())if(p.o===m.o&&!p.bot&&dist(p,m)<m.gr&&now-(p.grT||0)>2500&&!this.gizli(p)){p.grT=now;this.ev({k:"soz",m:m.i,w:"Hey! Orada ne yapıyorsun?"});this.ev({k:"yazi",r:p.id,w:"GÖRDÜLER! KAÇTIN"});if(this.nazar(p))continue;p.hp=Math.max(20,p.hp-10);this.koy(p,"kuleonu",...ROOMS.kuleonu.kapi.meydan.in);}}
   if(this.hepsi2(p=>p.o==="dukkan"&&!ISL2[p.id].some(A=>A.ph==="gunduz"&&!this.y2[A.id])))this.sahne("donus");}
  if(ph==="donus"&&this.bt2&&(!K||K.bot||ISL2.kavgaci.every(A=>this.y2[A.id])||now-this.bt2>40000)){this.bt2=0;this.ara2();}},
 /* iş yaptığın köşe saklanma yeri sayılır */
 gizli(p){return Object.values(ISL2).some(L=>L.some(A=>A.yer&&A.yer.some(y=>y[0]===p.o&&dist({x:y[1],y:y[2]},p)<58)))||dist(p,{x:ROOMS.kuleonu.kapi.meydan.in[0],y:ROOMS.kuleonu.kapi.meydan.in[1]})<80;},
 ara2(){const ad=p=>ROLE[p.id].name+(!p.bot&&p.name?" ("+p.name+")":""),G={kavgaci:"İçeriden haber",metalci:"Kapı aleti",cansimidi:"Ihlamur ve sargı",haritaci:"Nöbet saatleri",lafebesi:"Simit parçası",elicabuk:"Kilitli kutu",firca:"Sahte belge"};for(const p of Object.values(this.pl))p.hz=0;const l=this.ins().sort((a,b)=>b.sikke-a.sikke).map(p=>[ad(p),G[p.id],(this.takim||[]).filter(t=>t[1]===p.id).length,p.sikke]);
  for(const {conn,role} of this.conns.values())if(role)this.send(conn,{t:"son",bas:"GÜNEŞ BATIYOR",yazi:role==="kavgaci"?"Sandıktaki ışık aklından çıkmıyor. Akşam nöbeti birazdan başlıyor.":"Kutu yerini buldu, herkesin eli dolu. Sırada Galata Kulesi baskını var.",l});this.ph="ara";this.log("Gündüz bitti, baskın sonraki bölümde");this.panel();},
 atla2(){const s=["gecis","sabah","dukkan","gunduz","donus"],i=s.indexOf(this.ph);if(i<0)return;if(this.ph==="donus")return this.ara2();if(this.ph==="sabah")for(const p of this.on())if(p.id!=="kavgaci")this.koy(p,"dukkan",560+Math.random()*200,500+Math.random()*60);if(this.ph==="gunduz")for(const p of this.on())if(p.id!=="kavgaci"){this.koy(p,"dukkan",560+Math.random()*200,500+Math.random()*60);for(const A of ISL2[p.id])this.y2[A.id]=1;p.ad2=9;}this.sahne(s[i+1]);},
 ek2(){const r=v=>Math.round(v*10)/10;return P2[this.ph]?{y2:this.y2,esy:Object.fromEntries(this.ins().filter(p=>p.esy).map(p=>[p.id,p.esy])),gz:this.gozu2("x").map(r),gzk:this.gozu2("kavgaci").map(r),yk:this.pl.kavgaci&&this.pl.kavgaci.yuk||0,g2:this.ph==="gecis"?[sSira("tekne",(Date.now()-this.t0)/1000),this.ins().filter(p=>p.hz).length,this.ins().length,"tekne"]:0}:{};}
});
/* Eski sahne işlevlerine ikinci perdeyi ekle */
{const S=Host.sahne,G=Host.gorev,M=Host.sim,A=Host.atla,C=Host.sohbetAcik,D=Host.gdur;
 Host.sahne=function(ph){S.call(this,ph);if(P2[ph])this.sahne2(ph);};
 Host.gorev=function(p){return P2[this.ph]?this.gorev2(p):G.call(this,p);};
 Host.sim=function(dt){M.call(this,dt);this.sim2(dt);};
 Host.atla=function(){if(this.ph==="son")return this.basla2();if(P2[this.ph])return this.atla2();A.call(this);};
 Host.sohbetAcik=function(p){return P2[this.ph]?["sabah","gunduz","ara"].includes(this.ph)||(p.id==="kavgaci"&&this.ph!=="gecis"):C.call(this,p);};
 Host.gdur=function(){if(this.ph!=="gecis")return D.call(this);const I=this.ins();return [sSira("kacis",(Date.now()-this.t0)/1000),I.filter(p=>p.hz).length,I.length,"kacis"];};}
/* ---------- Telefon ---------- */
Object.assign(Client,{
 isaretler(){return ISRT[this.me.o]||[];},
 isaretSoz(){const o=this.me.o;return this.role==="firca"?"Sağdakinin çizgisi titrek, boyası yeni. Gagası da martı gagası gibi kıvrık. Sahte. Gerçeği soldaki, kemerli geçidi gösteriyor.":"";},
 sonuclar(Y){const E=this.y2;this.y2=Y;if(!E)return;for(const k in Y)if(Y[k]&&!E[k]&&SONUC2[k]){const r=SONUC2R[k];if(this.role==="kavgaci"&&r!=="kavgaci"&&!["kanat"].includes(k))continue;const o=r===this.role?this.me:this.pl.get(r);this.tost((r===this.role?"SEN":ROLE[r].name+(o&&o.name?" · "+o.name:""))+" → EKİP",SONUC2[k][0],r,SONUC2[k][1]);}},
 slayt(l){this.sly={l,t:performance.now()};}
});
