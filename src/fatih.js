/* ================= 2. BÖLÜM, FATİH: mekânlar, işler, akış ================= */
const FTH={fcarsi:"Kapalıçarşı",fdefter:"Haraç defteri",fkavga:"Biber",fdam:"Damlar",fates:"Ateş",fson:"Ara"}, FTS=Object.keys(FTH);
for(const k in FTH){P2[k]=2;P2AD[k]=FTH[k];if(k!=="fdefter")KPSZ.push(k);}
const GUNF=[[672,470,760,460,1.6]];
Object.assign(ROOMS,{
 misir:{p2:1,ad:"Mısır Çarşısı",img:"p2/misir.png",zem:"tas",walk:[[262,516],[300,478],[366,490],[440,516],[500,524],[575,520],[614,472],[668,466],[684,440],[660,392],[700,384],[758,414],[776,424],[772,470],[788,490],[846,516],[930,516],[955,548],[1004,572],[672,712]],holes:[],props:[],isik:GUNF,glow:[],kapi:{carsi:{at:[312,484],in:[360,520]},vergi:{at:[986,560],in:[930,572]}}},
 vergi:{p2:1,ad:"Vergi Dairesi",img:"p2/vergi.png",zem:"tahta",walk:[[250,510],[300,472],[352,464],[384,484],[404,518],[470,526],[504,506],[600,458],[700,408],[748,386],[776,396],[804,398],[838,378],[902,406],[890,440],[915,466],[985,470],[1005,484],[1070,522],[672,712]],holes:[],props:[],isik:GUNF,glow:[],kapi:{misir:{at:[300,486],in:[352,508]},arsiv:{at:[868,402],in:[836,442]}}},
 arsiv:{p2:1,ad:"Arka Oda",img:"p2/arsiv.png",zem:"tas",walk:[[262,514],[300,482],[340,458],[394,462],[496,414],[540,410],[586,382],[674,332],[716,350],[722,394],[796,430],[846,408],[900,430],[1060,510],[672,704]],holes:[],props:[],isik:[[672,470,760,460,1.2]],glow:[[772,300,90,.3]],kapi:{vergi:{at:[318,474],in:[372,502]},damlar:{at:[874,436],in:[846,470]}}},
 damlar:{p2:1,ad:"Fatih Damları",img:"p2/damlar.png",zem:"tas",walk:[[262,514],[338,514],[394,472],[400,444],[436,442],[482,458],[556,424],[596,408],[700,374],[760,392],[830,400],[896,418],[948,440],[988,454],[1012,492],[1042,494],[1076,500],[672,688]],holes:[],props:[],isik:GUNF,glow:[],kapi:{arsiv:{at:[500,452],in:[548,480]}}}
});
Object.assign(ODAGIT,{misir:"ÇARŞIYA İN",vergi:"VERGİ DAİRESİNE ÇIK",arsiv:"ARKA ODAYA GİR"});
/* Kapalıçarşı'dan Mısır Çarşısı'na geçit yalnız bu bölümde var */
let KPT=null;const gecitKur=v=>{v=!!v;if(KPT===v)return;KPT=v;if(v)ROOMS.carsi.kapi.misir={at:[610,330],in:[618,384]};else delete ROOMS.carsi.kapi.misir;};
/* Biber: değen martı hapşırır, hapşıran martı sağlam duramaz */
Object.assign(ESYA,{biber:{ad:"BİBERİ AL",n:1,sr:1.5,w:"HAPŞUUU!",h:1}});Object.assign(ESW,{biber:38});
Object.assign(ESYER,{misir:[["biber",400,520],["biber",900,560],["biber",700,500],["tabure",806,520],["tabure",870,540],["kova",640,620]],vergi:[],arsiv:[],damlar:[]});
Object.assign(GIRY,{misir:[[980,562],[340,512]]});Object.assign(YAYIL,{misir:[[820,570],[700,600],[560,590],[640,540],[760,620]]});
const BIBER=[[400,520],[560,560],[900,560],[700,500],[640,640]], BIBS=6500;
SES.sec=(S=>(ph,o,k)=>FTH[ph]?SES.muzik(((MODE==="host"?Object.keys(Host.sav||{}):Client.sv)||[]).includes(o)?"kavga":ph==="fates"||ph==="fson"?"giris":o==="vergi"||o==="arsiv"?"iz":"sabah"):S(ph,o,k))(SES.sec);

/* ---------- İnsanlar ---------- */
{const Y=[
 {id:"yakup",ad:"Yakup Dede",o:"carsi",x:742,y:446,f:-1,fz:["fcarsi","fates"],ac:{_:"Otur evladım. Ayakta duran ya müşteridir ya martı.",fates:"Ateşe yakın dur. Yaşlanınca insan hep üşüyor."},s:[{q:"Çarşı ne zamandan beri böyle?",c:["Üç yıl önce bir salı. Sabah açtık, kapıda bir kuş kimlik sordu. Güldük. Bir daha gülmedik."]},{q:"Neden kapatıp gitmediniz?",c:["Kepengi indirmek kolay. Zor olan ertesi gün neden indirdiğini hatırlamak."]}]},
 {id:"sukran",ad:"Şükran Abla",o:"misir",x:590,y:540,f:1,fz:["fdefter","fkavga"],ac:{_:"Kokuya alışınca her şeye alışırsın. Alışma."},s:[{q:"Martılar baharat sever mi?",c:["Sevmez. Ama vergisini alır. Bilmediği şeyin vergisini almak en kolayı."]},{q:"Bu biber ne kadar acı?",c:["Kocam bir kere tattı. Üç gün doğruyu söyledi."]}]},
 {id:"hikmet",ad:"Arşivci Hikmet Bey",o:"misir",x:842,y:534,f:-1,fz:["fdefter"],ac:{_:"Ha... hap... yok, geçti. Pardon."},s:[{q:"Martılara neden çalışıyorsunuz?",c:["Önce \"bir hafta yaz\" dediler. Sonra \"bu hafta da yaz\". Üç yıl, hafta hafta geçiyor."]}]},
 {id:"onmasa",ad:"Ön masa memuru",o:"vergi",x:572,y:496,f:1,boy:104,fz:["fdefter"],ac:{_:"Sıradaki! ... Kimse yok. Sıradaki!"},s:[]},
 {id:"sukran2",ad:"Şükran Abla",o:"carsi",x:640,y:420,f:-1,fz:["fates"],ac:{_:"Süpürge bitti, ben geldim. Yerde tüy, tüyün üstünde biber."},s:[]},
 {id:"hikmet2",ad:"Arşivci Hikmet Bey",o:"carsi",x:560,y:424,f:-1,fz:["fates"],ac:{_:"İstifa ettim. Kime edeceğimi bilemedim, kapıya ettim."},s:[]}
];for(const n of Y){n.p2=1;NPCLER.push(n);NPCM[n.id]=n;(ROOMS[n.o].npc||(ROOMS[n.o].npc=[])).push(n);}
 NPCM.nuri.fz=["fcarsi","fates"];NPCM.nuri.ac.fcarsi="Örs orada. Sormana gerek yok, sen sormadan da vuruyorsun.";NPCM.nuri.ac.fates="Ocağı ben yaktım. Odunu defterin kapağından.";}

/* ---------- Görevler ---------- */
const IST={
 kavgaci:[
  {id:"c_marti",ph:"fcarsi",q:"KAPIDAKİ MARTIYI DENE",a:"Sandalyeyi soran bu. Vur bakalım ne olacak",yer:[["carsi",902,524]],t:"YUMRUĞUNU DENE",n:3,w:["TOK","TOK","TOK"]},
  {id:"c_marti2",ph:"fcarsi",q:"ARKADAŞLARINA ANLAT",a:"Elin zonkluyor",yer:[["carsi",780,520]],t:"ANLAT",soh:"fmarti"},
  {id:"v_cuval",ph:"fdefter",q:"BİBER ÇUVALLARINI TAŞI",a:"Merdivenin dibine dizilecek",yer:[["misir",394,520],["misir",900,566],["misir",394,520],["misir",900,566]],t:["KALDIR","BIRAK","KALDIR","BIRAK"],n:4,w:["","","",""],ic:["Çuvalın dibi delik. Arkanda ince kırmızı bir yol bırakıyorsun.","Burnun karıncalandı. Tuttun.","Bu daha ağır. Şükran Abla: \"Onu düşürme, mahalle boşalır.\"","İki çuval merdivenin dibinde. Kapı gibi duruyorlar."]},
  {id:"v_biber",ph:"fdefter",q:"ŞÜKRAN ABLA'YI DİNLE",a:"Neden çuval taşıdığını anlatacak",yer:[["misir",556,566]],t:"DİNLE",soh:"fbiber"},
  {id:"v_sira",ph:"fdefter",q:"MERDİVENDEKİ MARTILARI BEKLET",a:"Yukarı çıkarlarsa iş biter. Yumruk yok, sıra var",yer:[["misir",944,584]],t:"ÖNLERİNE GEÇ",m:"sira",n:3},
  {id:"v_kasa",ph:"fdefter",kos:"v_anahtar",bek:"MERDİVENİ KOLLA",ba:"Eli çabuk yukarıda anahtarın peşinde",q:"KASAYI KAPIYA İTTİR",a:"Zorlarlarsa bu kapı dayansın",yer:[["arsiv",560,424]],t:"KASAYA DAYAN",m:"kasait",n:2,w:["Yarı yol","Kapı dayanır"]},
  {id:"t_otur",ph:"fdam",q:"KAPAĞIN ÜSTÜNE OTUR",a:"Aşağıdan ittiriyorlar",yer:[["damlar",530,462]],t:"AĞIRLIĞINI VER",n:3,w:["GÜM","GÜM","... Vazgeçtiler"],ic:["Kapak zıpladı. Sen zıplamadın.","Alttan biri \"burası ağırmış\" dedi.","Ayak sesleri uzaklaştı. Demek bazen sadece oturmak yetiyor."]},
  {id:"t_kalas",ph:"fdam",kos:"t_civi",bek:"METALCİ'Yİ BEKLE",ba:"Kalasın çivisini çakıyor",q:"KALASI TUT",a:"Herkes üstünden geçecek",yer:[["damlar",916,442]],t:"KALASA ASIL",m:"kalas",n:2,w:["Üç kişi geçti","Herkes geçti"]}],
 metalci:[
  {id:"c_levye",ph:"fcarsi",q:"BİR LEVYE DÖV",a:"Yolda paslı bir kapak çıkarsa lazım olur",yer:[["carsi",402,528]],t:"ÖRSE GEÇ",m:"levye",n:3,w:["ÇIN!","ÇIN!","+1 LEVYE"]},
  {id:"v_terazi",ph:"fdefter",q:"ŞÜKRAN ABLA'NIN TERAZİSİNE BAK",a:"Her şeyi biraz fazla tartıyormuş",yer:[["misir",500,546]],t:"KEFEYİ SÖK",m:"kursun",n:3,w:["Vida gevşedi","Kefe çıktı","+1 KURŞUN PARÇASI"],ic:["","","Kefenin altına kurşun yapıştırmışlar. Üç yıldır herkes fazla vergi ödemiş."]},
  {id:"v_tabure",ph:"fdefter",q:"KIRIK TABURELERİ ONAR",a:"Birazdan oturan değil, atan olacak",yer:[["misir",800,520]],t:"ÇEKİCİ ÇIKAR",m:"civi",n:2,w:["Bir tabure","İki tabure"]},
  {id:"v_kapak",ph:"fdefter",kos:"v_anahtar",bek:"ÇAY OCAĞINDA BEKLE",ba:"Arka odanın anahtarı daha alınmadı",q:"DAM KAPAĞINI ZORLA",a:"Kaçış buradan. Levye sende",yer:[["arsiv",866,446]],t:"LEVYEYİ TAK",m:"kapak",n:2,w:["GICIRT","Bir parmak açıldı"]},
  {id:"t_civi",ph:"fdam",q:"KALASI ÇİVİLE",a:"Öbür dama buradan geçilecek, kalas oynuyor",yer:[["damlar",936,448]],t:"ÇEKİCİ ÇIKAR",m:"civi",n:2,w:["Bu ucu","Öbür ucu"]}],
 cansimidi:[
  {id:"c_nabiz",ph:"fcarsi",q:"YAKUP DEDE'NİN NABZINA BAK",a:"Eli titriyor, belli etmiyor",yer:[["carsi",706,466]],t:"BİLEĞİNİ TUT",m:"nabiz",n:1,w:["Düzenli"]},
  {id:"c_nabiz2",ph:"fcarsi",q:"YAKUP DEDE'YE SÖYLE",a:"Merak ediyor",yer:[["carsi",706,466]],t:"KONUŞ",soh:"fnabiz"},
  {id:"v_cay",ph:"fdefter",q:"ARŞİVCİYE ADAÇAYI KOY",a:"Hapşırıp duran adam arka odada çalışıyor",yer:[["misir",786,508]],t:"ÇAYDANLIĞI AL",m:"adacayi",n:2,w:["Bir bardak","İki bardak"]},
  {id:"v_hikmet",ph:"fdefter",q:"HİKMET BEY'LE KONUŞ",a:"Defterin yerini bilen tek insan",yer:[["misir",800,548]],t:"ÇAYI UZAT",soh:"fhikmet"},
  {id:"v_mendil",ph:"fdefter",q:"EKİBE ISLAK MENDİL HAZIRLA",a:"Birazdan havada çok biber olacak",yer:[["misir",760,470]],t:"MENDİLLERİ ISLAT",m:"sargi",n:3,w:["+1 mendil","+1 mendil","Herkese yetti"]},
  {id:"t_goz",ph:"fdam",q:"EKİBİN GÖZÜNÜ YIKA",a:"Mendil yetmemiş, üç kişi ağlıyor",yer:[["damlar",640,540]],t:"MATARAYI AÇ",m:"yika",n:3,w:["Biri tamam","İkisi tamam","Herkes görüyor"]}],
 haritaci:[
  {id:"c_kroki",ph:"fcarsi",q:"ESKİ KROKİYİ BİRLEŞTİR",a:"Nuri Usta'nın çekmecesinden çıktı",yer:[["carsi",560,430]],t:"KÂĞIDI SER",m:"kroki",n:1,w:["Mısır Çarşısı'na bir geçit var"]},
  {id:"v_pencere",ph:"fdefter",q:"ÜST PENCEREYE BAK",a:"Kapıdan girmek kolay, çıkışı şimdiden bul",yer:[["misir",700,430]],t:"GÖZLE",m:"goz3",n:1,w:["Dam haritada"]},
  {id:"v_cam",ph:"fdefter",kos:"v_kart",bek:"MÜFETTİŞİ BEKLE",ba:"Fırça kılığını hazırlıyor",q:"CAMIN YANINA OTUR",a:"Sıra bekliyormuş gibi yap, damlara bak",yer:[["vergi",990,496]],t:"CAMDAN BAK",m:"goz4",n:1,w:["Kalas haritada"]},
  {id:"v_karo",ph:"fdefter",kos:"v_anahtar",bek:"SIRA BEKLER GİBİ YAP",ba:"Arka odanın anahtarı daha alınmadı",q:"ZİLLİ TAŞLARI BUL",a:"Yerdeki bazı taşların altında zil var",yer:[["arsiv",560,540]],t:"YERE EĞİL",m:"karo",n:2,w:["Yarısı tamam","Güvenli yol belli"]},
  {id:"t_rota",ph:"fdam",q:"DAMLARDAN YOL ÇİZ",a:"Aşağıdan bakan martılar var",yer:[["damlar",760,420]],t:"DÜRBÜNLE BAK",m:"damyolu",n:2,w:["İlk damlar","Kapalıçarşı'ya kadar"]}],
 lafebesi:[
  {id:"c_mesaj",ph:"fcarsi",q:"TELEFONUN TİTRİYOR",a:"Bu numarayı biliyorsun",yer:[["carsi",640,580]],t:"MESAJA BAK",m:"mesaj",n:1,karar:"mesaj"},
  {id:"c_esnaf",ph:"fcarsi",q:"YAKUP DEDE'YE HESAP VER",a:"Kaçma. Sayıları doğru söyle",yer:[["carsi",690,490]],t:"KARŞISINA GEÇ",m:"esnaf",n:2,kim:"yakup"},
  {id:"v_sukran",ph:"fdefter",q:"ŞÜKRAN ABLA'DAN LAF AL",a:"Yukarıdaki memurun bir zaafı olmalı",yer:[["misir",640,566]],t:"KONUŞ",m:"sukran",n:2,kim:"sukran"},
  {id:"v_masa",ph:"fdefter",kos:"v_goster",bek:"MÜFETTİŞİN ÖNDEN GİTMESİNİ BEKLE",ba:"Fırça memurla konuşuyor",q:"MEMURU LAFA TUT",a:"Damgalarını sor. Herkes sussun, o anlatsın",yer:[["vergi",548,530]],t:"OTUR",m:"masa",n:2,kim:"onmasa"},
  {id:"v_masa2",ph:"fdefter",q:"SUSMASINA İZİN VERME",a:"Eli çabuk anahtara uzanıyor",yer:[["vergi",548,530]],t:"BİR SORU DAHA",m:"masa2",n:2,kim:"onmasa"},
  {id:"t_defter",ph:"fdam",q:"DEFTERE BAK",a:"On yedinci sayfayı arıyorsun",yer:[["damlar",600,500]],t:"DEFTERİ AÇ",m:"sayfa",n:1,karar:"sayfa"}],
 elicabuk:[
  {id:"c_fincan",ph:"fcarsi",q:"FİNCANI GERİ KOY",a:"Alışkanlık işte. Girerken cebine girmiş",yer:[["carsi",506,426]],t:"RAFA YANAŞ",m:"fincan",n:1,goz:1,w:["Fincan yerinde"]},
  {id:"v_tepsi",ph:"fdefter",q:"ÇAY TEPSİSİNİ KAP",a:"Tepsi taşıyana kimse nereye gittiğini sormaz",yer:[["misir",900,536]],t:"TEPSİYİ AL",n:1,w:["+1 TEPSİ"],ic:["Üç bardak, bir kaşık. Yürüyüşün değişti. Artık çaycısın."]},
  {id:"v_anahtar",ph:"fdefter",kos:"v_masa",bek:"ÇAYCI GİBİ DOLAŞ",ba:"Laf ebesi memuru lafa tutunca arkasına geç",q:"MEMURUN ANAHTARINI AL",a:"Belinde asılı. Kıpırdayınca dur",yer:[["vergi",620,500]],t:"ARKASINA GEÇ",m:"cep",n:2,w:["Anahtarlık elinde","+1 ARKA ODA ANAHTARI"]},
  {id:"v_cekmece",ph:"fdefter",kos:"v_hikmet",bek:"ÇEKMECELERE BAK",ba:"Yüz kırk dört tane var. Can simidi doğrusunu öğreniyor",q:"DOĞRU ÇEKMECEYİ BUL",a:"Hikmet Bey: üstünde \"Kırtasiye\" yazıyor",yer:[["arsiv",440,474]],t:"ÇEKMECELERE BAK",m:"cekmece",n:1,w:["Kırtasiye"]},
  {id:"v_defter",ph:"fdefter",kos:"hepsi",bek:"EKİBİ BEKLE",ba:"",q:"DEFTERİ AL",a:"Herkes hazır. Şimdi",yer:[["arsiv",440,474]],t:"ÇEK",n:1,w:["+1 HARAÇ DEFTERİ"]},
  {id:"t_guvercin",ph:"fdam",q:"GÜVERCİNLERİ SAL",a:"Kırk kanat havalanırsa kimse yedi kişiye bakmaz",yer:[["damlar",396,498]],t:"KAFESİ AÇ",n:3,w:["Birinci kafes","İkinci kafes","PIRRR!"],ic:["","","Kırk güvercin aynı anda havalandı. Aşağıdaki martılar şapkalarını tuttu."]}],
 firca:[
  {id:"c_biyik",ph:"fcarsi",q:"AFİŞLERE BIYIK ÇİZ",a:"Yedi yüzünüz de duvarda. Kimse tanımasın",yer:[["carsi",888,442]],t:"KALEMİ ÇIKAR",m:"biyik",n:2,w:["Bu artık sen değilsin","Bu da artık o değil"]},
  {id:"v_kart",ph:"fdefter",q:"MÜFETTİŞ KILIĞI HAZIRLA",a:"Haydarpaşa'dan gelen bir müfettiş olacaksın",yer:[["misir",560,600]],t:"ÇANTAYI AÇ",m:"kilik",n:1,w:["Annen bile tanımaz"]},
  {id:"v_goster",ph:"fdefter",q:"MÜFETTİŞ OL",a:"Kibar ol. Kibar müfettişten daha çok korkarlar",yer:[["vergi",620,530]],t:"MASAYA YÜRÜ",m:"mufettis",n:3,kim:"onmasa"},
  {id:"v_rapor",ph:"fdefter",q:"TEFTİŞ RAPORUNU İMZALA",a:"Müfettiş dediğin imza atar",yer:[["vergi",772,420]],t:"KALEMİ TUT",m:"imza",n:1,w:["Rapor tamam"]},
  {id:"t_ok",ph:"fdam",q:"DUVARA TERS OK ÇİZ",a:"Peşinizden gelen öbür tarafa gitsin",yer:[["damlar",690,404]],t:"FIRÇAYI DALDIR",m:"tersok",n:1,w:["Herkes sola"]}]};
const TSON={c_marti:["Kapıdaki martı","Yumruk işlemiyor. Başka bir yol lazım"],c_levye:["Levye","Paslı kapakları açar"],c_nabiz:["Yakup Dede iyi","Eli titriyor ama nabzı düzenli"],c_kroki:["Eski kroki","Kapalıçarşı'dan Mısır Çarşısı'na bir geçit var"],c_esnaf:["Yakup Dede dinledi","Esnaf artık size kapı açıyor"],c_fincan:["Fincan yerinde","Nuri Usta hiç fark etmedi"],c_biyik:["Bıyıklı afişler","Çarşıda kimse yüzünüzü tanımıyor"],
 v_cuval:["Biber çuvalları","Merdivenin dibinde hazır duruyorlar"],v_biber:["Biberin sırrı","Hapşıran martı sağlam duramaz. Önce biber, sonra yumruk"],v_sira:["Uydurma sıra","Merdivendeki martılar çay içiyor"],v_kasa:["Kasa kapıda","Arka oda bir süre dayanır"],v_terazi:["Hileli terazi","Kefenin altından kurşun çıktı"],v_kapak:["Dam kapağı","Bir parmak açıldı, kaçış yolu belli"],v_hikmet:["Hikmet Bey konuştu","Defter \"Kırtasiye\" yazan çekmecede"],v_mendil:["Islak mendil","Biber ekibi daha az yakacak"],v_pencere:["Düz dam","Vergi dairesinin üstü yürünür"],v_cam:["Kalas","Damların arasında bir geçit var"],v_karo:["Zilli taşlar","Arka odada nereye basılacağı belli"],v_sukran:["Memurun zaafı","Damga koleksiyonuna bayılıyor"],v_masa:["Memur anlatıyor","Eli çabuk arkasına geçebilir"],v_anahtar:["Arka odanın anahtarı","Kapı açıldı"],v_cekmece:["Çekmece bulundu","Herkes hazır olunca defter alınacak"],v_goster:["Müfettiş geldi","Memur ayağa kalktı, kapı herkese açık"],
 t_civi:["Kalas çivili","Öbür dama geçilir"],t_rota:["Dam yolu","Kapalıçarşı'ya kadar çizildi"],t_guvercin:["Kırk güvercin","Aşağıdakiler yukarı bakamıyor"],t_ok:["Ters ok","Peşinizden gelen sola gidecek"]};
Object.assign(SONUC2,TSON);for(const r in IST)for(const A of IST[r])if(TSON[A.id])SONUC2R[A.id]=r;
Object.assign(SLAYT,{
 fyol:[["p2-fyol",["Dört gün saklandılar. Beşinci sabah Hamal Salih'in kayığı limon taşıyordu, limonların arasında yedi kişi.","Köprünün üstünde martılar kimlik soruyordu. Altına bakan olmadı."],[1,.6,0,.4]],["carsi",["Kapalıçarşı. Kepenkler yarım, sesler yarım.","Laf ebesi kapıda durdu. Burayı en iyi o biliyordu. Burası da onu."],[.2,.4,.8,.6]]],
 fmisir:[["misir",["Geçitten önce koku geldi, sonra çarşı.","Merdivenin başında küçük bir kapı vardı: Vergi Dairesi. Öğlene kadar açık."],[.1,.5,.9,.5]]],
 fdam:[["damlar",["Fatih'in damları. Aşağıda zil, yukarıda güvercin.","Hapşırıklar hâlâ duyuluyordu."],[.1,.6,.9,.3]]],
 fates1:[["p2-fates",["Önce kenarları kıvrıldı. Sonra üç yıl, üç dakikada bitti.","Kimse alkışlamadı. Çarşıda yirmi üç kepenk birer birer açıldı."],[.5,1,.5,0]]],
 fates2:[["p2-fates",["Sayfalar elden ele gitti. Kimi yırttı, kimi katlayıp cebine koydu.","Ateşe yalnız boş kapak düştü. O da güzel yandı."],[.5,1,.5,0]]]});
Object.assign(YDK,{"p2-fyol":"carsi","p2-fates":"carsi"});
const TSES={kavgaci:{fcarsi:["guc","Burada yumruk sayılmıyor. Sinir bozucu."],fdefter:["guc","Çuval da bir çeşit rakip."],fdam:["day","Yüksek. Aşağı bakma, arkadaşlarına bak."],fates:["ile","Dört yumurta. Bunu unutma."]},
 metalci:{fcarsi:["bil","Örsteki çentik hâlâ orada. Sen de."],fdefter:["bil","Bu binanın bütün vidaları aynı elden çıkmış. Özensiz bir el."],fdam:["day","Kalas çam. Yetmiş kilo taşır. Yetmiş beş de taşısın."],fates:["day","Ateş iyi. Bu sefer demir için değil."]},
 cansimidi:{fcarsi:["bil","Dedenin dudakları mor değil. İyi."],fdefter:["bil","Hapşırık toz, toz arşiv demek. Adamı bul."],fdam:["bil","Gözler kırmızı ama herkes ayakta."],fates:["ile","Kimsenin elini tutmana gerek yok. Yanında dur yeter."]},
 haritaci:{fcarsi:["bil","Çarşının altmış bir sokağı var. Altmış ikincisi krokide."],fdefter:["bil","Giriş bir, çıkış üç. Üçü de yukarıda."],fdam:["hiz","Buradan bütün yarımada görünüyor. Bir baca fazla."],fates:["bil","Ateşin dumanı kuzeye gidiyor. Süleymaniye'ye."]},
 lafebesi:{fcarsi:["ile","On yedi adım sonra babanın dükkânı. Sayma."],fdefter:["ile","Memurlar yalnız olur. Yalnız olan anlatır."],fdam:["ile","Defter ağır. Kâğıttan değil."],fates:["ile","Bu sefer cümle kurma. Kısa söyle."]},
 elicabuk:{fcarsi:["hiz","Cebinde bir fincan var. Ne zaman aldın?"],fdefter:["hiz","Yüz kırk dört çekmece. Yüz kırk üçü yalan."],fdam:["hiz","Güvercinler seni tanıdı. Aynı meslek."],fates:["ile","Herkes ateşe bakıyor. Bir kere de sen bak."]},
 firca:{fcarsi:["bil","Afişteki burnun yanlış çizilmiş. En çok buna kızdın."],fdefter:["ile","Müfettiş gibi dur. Omuzlar geride, kalp durmuş."],fdam:["bil","Bu saatin adı yok. Sarı ile pembenin arası."],fates:["bil","Yanan mürekkep mavi çıkıyor. Kimse söylememişti."]}};
for(const r in TSES)Object.assign(SAHNES[r]=SAHNES[r]||{},TSES[r]);
BAK.push({o:"misir",x:360,y:520,b:"BİBERİ KOKLA",s:"tik",L:["Hapşırdın. Yan tezgâh da hapşırdı.","Bir daha yapma dedin. Yine yaptın."]},{o:"misir",x:640,y:640,b:"YERE BAK",s:"tik",L:["Taşların arasında üç yıllık kimyon. Hâlâ kokuyor."]},{o:"vergi",x:424,y:540,b:"DUYURUYU OKU",s:"tik",L:["\"Nefes vergisi gelecek aya ertelenmiştir.\"","Altına biri kalemle yazmış: Teşekkürler."]},{o:"vergi",x:930,y:486,b:"SOBAYA DOKUN",s:"tik",L:["Soğuk. İçinde yarım simit saklamışlar."]},{o:"arsiv",x:740,y:440,b:"LAMBAYA BAK",s:"tik",L:["Yeşil ışık. Her yüz suçlu görünüyor."]},{o:"damlar",x:680,y:640,b:"MANZARAYA BAK",s:"tik",L:["Haliç, köprü, kule. Hepsi avucuna sığıyor.","Bir vapur geçiyor. Beyaz değil, pembe."]});

/* ---------- Oda sahibi ---------- */
{const S1=Host.sahne,G1=Host.gorev,M1=Host.sim,SM1=Host.sim2,A1=Host.atla,SA1=Host.sohbetAcik,I1=Host.is2,B1=Host.bitir2,K1=Host.kapi2,C1=Host.gecis2,E1=Host.ek2,GZ1=Host.gozu2,D1=Host.darbe,PN1=Host.panel,Y1=Host.yardimF,DT1=Host.data,V1=Host.vurul;
const adlar=L=>L.map(p=>ROLE[p.id].name).join(", ")||"yok";
Object.assign(Host,{
 sahne(ph){gecitKur(FTH[ph]);S1.call(this,ph);if(FTH[ph])this.sahneT(ph);},
 gorev(p){if(this.ph==="son2")return this.hazirIs(p,"BİRİNCİ BÖLÜM BİTTİ","2. bölüm Fatih'te geçiyor. Herkes hazır olunca başlar","FATİH'E HAZIRIM");return FTH[this.ph]?this.gorevT(p):G1.call(this,p);},
 sim(dt){M1.call(this,dt);this.simT(dt,Date.now());},
 sim2(dt){if(!FTH[this.ph])SM1.call(this,dt);},
 atla(){if(this.ph==="son2")return this.basla4();if(FTH[this.ph])return this.atlaT();A1.call(this);},
 sohbetAcik(p){if(!FTH[this.ph])return SA1.call(this,p);return !p.shT&&!(this.sav&&this.sav[p.o])&&this.fn.k>0&&["fcarsi","fdefter","fates"].includes(this.ph);},
 gozu2(r){if(!FTH[this.ph])return GZ1.call(this,r);const A=2.8,B=2,t=((Date.now()-this.t0)/1000)%(A+B);return t<B?[0,B-t,B]:[1,A+B-t,A];},
 kapi2(p,to){if(!FTH[this.ph])return K1.call(this,p,to);const Y=this.y2;if(this.ph!=="fdefter"||this.fn.k!==1)return "ŞİMDİ DEĞİL";if(to==="carsi")return "ÖNCE DEFTER";if(to==="vergi"&&p.o==="misir")return Y.v_kart?"":"KAPI KAPALI. MÜFETTİŞ LAZIM";if(to==="arsiv")return Y.v_anahtar?"":"KİLİTLİ. ANAHTAR MEMURDA";if(to==="damlar")return "KAPAK DAHA AÇILMADI";return "";},
 gecis2(p,to){if(!FTH[this.ph])return C1.call(this,p,to);const e=this.kapi2(p,to);if(e){this.ev({k:"yazi",r:p.id,w:e});return;}this.gec(p,to);},
 ek2(){const e=E1.call(this);if(!FTH[this.ph])return e;const now=Date.now();return {...e,bb:this.ph==="fkavga"?this.gulls.filter(m=>(m.bib||0)>now).map(m=>m.i):0};},
 panel(){PN1.call(this);const t=this.ph;$("bP4").classList.toggle("hide",!["lobi","ara","fson"].includes(t));$("bP4").textContent=t==="fson"?"FATİH'İ BAŞTAN OYNA":"2. BÖLÜMDEN BAŞLA (FATİH)";if(t==="son2"){$("bSkip").classList.remove("hide");$("bSkip").textContent="2. BÖLÜME GEÇ";}if(t==="fson")$("bSkip").classList.add("hide");const F=!!FTH[t];for(const b of $("tabs").children){const k=b.dataset.k;if(F)b.classList.toggle("gizle",!PLNT[k]);else if(PLNT[k]&&k!=="carsi")b.classList.add("gizle");}if(F!==this.fprd){this.fprd=F;this.prd=null;if(F&&!PLNT[this.oda])this.oda="carsi";}},
 data(c,d){const e=this.conns.get(c.peer);if(d&&d.t==="hazir"&&e&&e.role&&this.ph==="son2"){const p=this.pl[e.role];if(p)p.hz=1;return;}DT1.call(this,c,d);},
 is2(p,A,d={}){if(!FTH[this.ph])return I1.call(this,p,A,d);if(p.bot&&A.karar){d={r:0};}
  const i=p.yn2||0;I1.call(this,p,A,d);
  if(A.id==="v_cuval"&&p.yn2===i+1)p.yuk=i%2?0:1;
  if(A.id==="c_marti"){const m=this.gulls.find(m=>m.dnm);if(m)this.ev({k:"soz",m:m.i,w:["Bir daha vur, sağ tarafım kaşınıyor.","Oh. Biraz yukarısı.","Sen masörsün galiba. Ne kadar borcum?"][i]||"Oh."});this.ev({k:"yumruk",r:p.id,f:1});}
  if(A.id==="t_otur")this.ev({k:"gurultu",o:"damlar",x:480,y:400,w:"GÜM!",g:i<2?6:3});
  if(A.id==="v_sira"){const m=this.gulls.filter(m=>m.o==="misir")[i];if(m&&MINI.sira.R[i]&&p.yn2===i+1)this.ev({k:"soz",m:m.i,w:MINI.sira.R[i].s[0][2]});}},
 bitir2(p,A){B1.call(this,p,A);if(FTH[this.ph])this.bitirT(p,A);},
 bitirT(p,A){const Y=this.y2;
  if(A.id==="c_mesaj"){if(Y.k_mesaj===3)this.log("Laf ebesi martıları Beyazıt'a yolladı");}
  if(A.id==="t_guvercin")this.ev({k:"gurultu",o:"damlar",x:330,y:340,w:"PIRRR!",g:5});},
 yapT(ph,x){return this.on().every(p=>IST[p.id].every(A=>A.ph!==ph||A.id===x||this.y2[A.id]));},
 kalanT(ph,x){return this.on().filter(p=>IST[p.id].some(A=>A.ph===ph&&A.id!==x&&!this.y2[A.id]));},
 /* Beklenecek işi olan, sırada yapabileceği başka iş varsa onu yapar */
 adimT(p){const Y=this.y2,L=IST[p.id].filter(A=>A.ph===this.ph&&!Y[A.id]),ol=A=>!A.kos||Y[A.kos];let A=L.find(A=>A.id===p.sonA&&ol(A)&&p.yn2>0)||L.find(ol)||L[0]||null;if(A&&p.sonA!==A.id){p.sonA=A.id;p.yn2=0;p.yuk=0;}if(A&&A.id==="v_defter"&&!Y.hepsi)A={...A,ba:"Çalışan: "+adlar(this.kalanT("fdefter","v_defter"))};return A;},
 basla4(){if(!this.ins().length){this.log("Önce en az bir oyuncu girsin");return;}const dv=["son2","fson"].includes(this.ph)&&this.y2&&this.y2.k_yol,E=dv?this.y2:null;
  if(!dv){this.basla2();for(const p of Object.values(this.pl)){p.sikke=Math.max(p.sikke||0,90);p.ad2=99;}}
  /* Birinci bölümden yalnız kararlar ve iz bırakan işler kalır, defter yeni sayfadan başlar */
  const Y={g_al:1,harac:1,tahsil:1,ihlamur:0,k_yol:1,k_teklif:2,k_ceket:1,k_makbuz:1,k_sakla:1};if(E)for(const k in E)if(k.startsWith("k_")&&!["k_mesaj","k_sayfa","k_defter"].includes(k)||["mahalle","duvar","i_ham2","afis"].includes(k))Y[k]=E[k];this.y2=Y;this.olay=null;this.srg=4;this.hbr=[];this.sav={};this.kv=null;this.yavas=0;
  for(const p of Object.values(this.pl))Object.assign(p,{hz:0,yn2:0,sonA:"",yuk:0,shT:0,hp:100,down:0,kacti:0,oyv:0});
  if(this.ins().every(p=>p.id!=="kavgaci")&&this.pl.kavgaci)this.pl.kavgaci.on=true;this.oda="carsi";this.herkese({t:"sonkap"});this.sahne("fcarsi");},
 sahneT(ph){const Y=this.y2,H=this.on();this.fn={k:0,t:Date.now()};this.gulls=[];this.sav={};this.kv=null;this.kz=null;this.yavas=0;this.es=[];this.su=[];this.yem=null;for(const p of Object.values(this.pl)){Object.assign(p,{hz:0,shT:0,yn2:0,sonA:"",yuk:0,oyv:0,down:0,hp:Math.max(p.hp||0,70)});if(p.bot&&!p.on)p.on=true;}
  if(ph==="fcarsi"){this.yerles("carsi",640,560,H);this.marti("carsi",960,520,9,{uysal:1,f:-1,dnm:1});this.herkese({t:"slayt",l:"fyol"});this.sonra(sTop("fyol")+.4,()=>this.soh2("fgel","carsi",()=>{this.fn.k=1;this.fn.t=Date.now();}));}
  if(ph==="fdefter"){this.yerles("misir",470,580,H);for(const [x,y,f] of [[982,590,-1],[930,606,-1],[1000,572,-1]])this.marti("misir",x,y,9,{uysal:1,f});this.herkese({t:"slayt",l:"fmisir"});this.sonra(sTop("fmisir")+.4,()=>{this.fn.k=1;this.fn.t=Date.now();});}
  if(ph==="fkavga"){this.yerles("misir",620,600,H);for(const p of H)p.hp=100;this.srg=Math.max(4,this.srg||0);this.sonra(.5,()=>{this.herkese({t:"ev",k:"duyuru",bas:"ZIRRRR!",yazi:"Bu martılar düşmüyor. Önce BİBER at, hapşırana VUR"});this.sonra(2.4,()=>this.kavgaT());});}
  if(ph==="fdam"){this.yerles("damlar",620,540,H);this.herkese({t:"slayt",l:"fdam"});this.sonra(sTop("fdam")+.3,()=>this.soh2("fdam","damlar",()=>{this.fn.k=1;this.fn.t=Date.now();}));}
  if(ph==="fates"){this.yerles("carsi",560,540,H);this.sonra(1.2,()=>this.soh2("fates0","carsi",()=>{this.fn.k=1;this.fn.t=Date.now();}));}
  if(ph==="fson")this.bitisT();},
 kavgaT(){const Y=this.y2,g=this.guc2(this.on()),az=Y.k_mesaj===3?2:Y.k_mesaj===1?1:0;this.fn.k=1;this.bbT=0;
  this.kvBas("misir",[{n:Math.max(2,2+Math.round(g*.55)-az)},{n:Math.max(3,2+Math.round(g*.8)-az)},{n:2+Math.round(g*.45),bas:()=>{this.sonra(1.2,()=>{const k=this.kv;if(!k||k.dur)return;const m=this.marti("misir",980,562,Math.round(22+g*5),{byk:1.32,goal:[800,570]});this.ev({k:"soz",m:m.i,w:"Defteri bırakın! O deftere üç yıl emek verdik!"});});}}],()=>{this.fn.k=2;this.sonra(1.2,()=>this.soh2("fkac","misir",()=>this.sahne("fdam")));});},
 /* Sağlam martıya yumruk işlemez; biber yiyen birkaç saniye sıradan bir kuştur */
 darbe(m,n,ek={}){if(this.ph!=="fkavga"||!m||m.hp<=0||m.uysal)return D1.call(this,m,n,ek);const now=Date.now();
  if(ek.w===ESYA.biber.w){this.ev({k:"gurultu",o:m.o,x:m.x,y:m.y-70,w:"HAPŞUUU!",g:3});for(const q of this.gulls)if(q.o===m.o&&q.hp>0&&!q.uysal&&dist(q,m)<100){q.bib=now+BIBS;q.sl=0;}return D1.call(this,m,1,{...ek,w:undefined});}
  if((m.bib||0)>now)return D1.call(this,m,n>0?n+1:n,ek);
  const f=ek.f||(ek.x!==undefined&&ek.x>m.x?-1:1);this.ev({k:"isabet",r:ek.r,m:m.i,hp:m.hp,f,w:now-(m.tok||0)>700?"TOK":undefined,sr:0});m.tok=now;if(this.pl[ek.r]&&!this.pl[ek.r].bot&&now-(this.ipT||0)>9000){this.ipT=now;this.ev({k:"soz",m:m.i,w:["Gıdıklandım.","Bir daha? Sağ tarafa.","Ben duvar mıyım? Evet."][Math.floor(Math.random()*3)]});}},
 /* Sağlam martının eli de ağırdır, hapşıranın gözü görmez */
 vurul(t,n,yat){if(this.ph==="fkavga"){const now=Date.now(),m=this.gulls.filter(m=>m.o===t.o&&m.hp>0&&!m.uysal).sort((a,b)=>dist(a,t)-dist(b,t))[0];n=Math.round(n*(m&&(m.bib||0)>now?.5:2.3));}return V1.call(this,t,n,yat);},
 yardimF(o,M,k){if(o!=="misir")return Y1.call(this,o,M,k);const now=Date.now(),L=M.filter(m=>!((m.bib||0)>now));if(!L.length)return;const t=L[Math.floor(Math.random()*L.length)],N=NPCM.sukran;this.ev({k:"soz",o,kim:"sukran",w:["Al sana vergi!","Bu da acılı olanı!","Gözünü kapat evladım, atıyorum!"][Math.floor(Math.random()*3)]});this.atis("sukran","biber",o,N.x,N.y-60,t,t.x>N.x?1:-1);},
 gorevT(p){const ph=this.ph,Y=this.y2,k=this.fn.k,H=this.on(),i=ROLES.findIndex(r=>r.id===p.id),B=(q,a,s)=>({q,a,s:p.bot?s:undefined});
  if(ph==="fson")return {q:"HARAÇ DEFTERİ BİTTİ",a:"Sırada Süleymaniye'nin arkası var"};
  if(ph==="fkavga"){const bb=this.gulls.some(m=>(m.bib||0)>Date.now()),el=this.elde(p);if(!this.kv||this.kv.dur)return {q:this.kv?"YUKARI KOŞUN!":"GELİYORLAR",a:"Yerdeki biber çuvallarına bak"};return {q:el&&el.t==="biber"?"MARTILARIN ORTASINA AT":bb?"HAPŞIRANA VUR!":"BİBER ÇUVALI BUL, AT",a:bb?"Kırmızı dumanlı martı artık düşer, çabuk ol":"Sağlam martıya yumruk işlemiyor"};}
  if(k===0)return {q:{fcarsi:"KAPALIÇARŞI",fdefter:"MISIR ÇARŞISI",fdam:"DAMLAR",fates:"ATEŞİN BAŞINDA"}[ph]||"",a:"Dinle"};
  if(p.shT)return {q:"DİNLE",a:""};
  if(ph==="fates"){if(k===1)return p.oyv?{q:"OYLAR TOPLANIYOR",a:"Bekleyen: "+adlar(H.filter(q=>!q.oyv&&!q.bot))}:{q:"DEFTER NE OLACAK?",a:"Çoğunluk ne derse o olacak",s:["carsi",470+(i%4)*52,520+Math.floor(i/4)*52],b:"OY VER",m:"oy3",i:0,n:1,f:d=>{p.oyv=p.bot?1+Math.floor(Math.random()*2):(d.r|0)===1?2:1;this.soz(p.id,p.oyv===1?"Yakalım.":"Dağıtalım.");}};
   if(k===3){const n=p.yn2||0;if(n>=2)return B("ATEŞİN BAŞINDA BEKLE","Okuyan: "+adlar(H.filter(q=>(q.yn2||0)<2)),["carsi",640+(i%4)*44,520+Math.floor(i/4)*44]);return {q:n?Y.k_defter===2?"SAYFAYI SAHİBİNE VER":"SAYFAYI ATEŞE AT":"BİR SAYFA AL",a:n?"":"Herkes bir sayfa okuyacak",s:["carsi",(n&&Y.k_defter===2?610:436)+(i%4)*46,(n&&Y.k_defter===2?470:556)+Math.floor(i/4)*44],b:n?Y.k_defter===2?"UZAT":"AT":"OKU",i:n,n:2,f:()=>{p.yn2=n+1;if(!n)this.to(p.id,{t:"ic",w:BORC2[p.id]});else{p.sikke+=5;this.ev({k:"yazi",r:p.id,w:Y.k_defter===2?"Teşekkür etti":"Fışşş"});}}};}
   return {q:"DİNLE",a:""};}
  if(k>=2)return {q:"DİNLE",a:""};
  const A=this.adimT(p);if(!A)return B(ph==="fdam"?"GÜN BATIYOR":ph==="fcarsi"?"YAKUP DEDE SİZİ ÇAĞIRIYOR":"ARKADAŞLARINI BEKLE","Çalışan: "+adlar(this.kalanT(ph)),ph==="fdam"?["damlar",600+i*26,560]:ph==="fcarsi"?["carsi",600+i*22,540]:[p.o,p.o==="misir"?640:p.o==="vergi"?700:620,p.o==="misir"?600:560]);
  const g=this.adimGorev(p,A);if(A.kos&&!Y[A.kos]&&p.bot)g.s=A.yer[0][0]==="arsiv"&&!Y.v_anahtar||A.yer[0][0]==="vergi"&&!Y.v_kart?["misir",620+i*24,620]:[A.yer[0][0],A.yer[0][1]+30,A.yer[0][2]+44];return g;},
 simT(dt,now){const ph=this.ph,Y=this.y2,F=this.fn;if(ph==="son2"){const I=this.ins();if(I.length&&I.every(p=>p.hz))this.basla4();return;}if(!FTH[ph])return;const H=this.on();
  if(ph==="fcarsi"&&F.k===1&&this.yapT("fcarsi")&&!H.some(p=>p.shT)){F.k=2;this.sonra(1,()=>this.soh2("fplan","carsi",()=>this.sahne("fdefter")));}
  if(ph==="fdefter"&&F.k===1){if(!Y.hepsi&&this.yapT("fdefter","v_defter"))Y.hepsi=1;if(Y.v_defter){F.k=2;this.sonra(.8,()=>{this.yerles("arsiv",620,540,H);this.sonra(.6,()=>this.soh2("fzil","arsiv",()=>this.sahne("fkavga")));});}}
  if(ph==="fkavga"&&this.kv&&!this.kv.dur){for(const m of this.gulls)if(!m.ay&&!m.uysal){m.ay=1;m.max=m.hp=Math.round(m.hp*1.9);}this.kvSim(dt,now);if(now>(this.bbT||0)){this.bbT=now+4200;const n=this.es.filter(e=>e.t==="biber"&&e.o==="misir").length,z=2+(this.guc2(H)>3?1:0);if(n<z){const B=BIBER.filter(b=>!this.es.some(e=>Math.hypot(e.x-b[0],e.y-b[1])<40));if(B.length){const [x,y]=B[Math.floor(Math.random()*B.length)];this.es.push({i:this.gid++,t:"biber",o:"misir",x,y,by:null,h:1});}}}}
  if(ph==="fdam"&&F.k===1&&this.yapT("fdam")&&!H.some(p=>p.shT)){F.k=2;this.sonra(1.2,()=>this.soh2([...(SOZ2["fmes"+(Y.k_mesaj||1)]||[]),...SOZ2.fbaca],"damlar",()=>this.sahne("fates")));}
  if(ph==="fates"){if(F.k===1&&(H.every(p=>p.oyv)||now-F.t>60000)){F.k=2;const V=H.filter(p=>p.oyv),ii=V.filter(p=>!p.bot),L=ii.length?ii:V,a=L.filter(p=>p.oyv===1).length,b=L.length-a;Y.k_defter=a===b?(L[0]&&L[0].oyv||1):a>b?1:2;for(const p of H)p.yn2=0;this.herkese({t:"ev",k:"duyuru",bas:Y.k_defter===1?"DEFTER YANACAK":"SAYFALAR DAĞITILACAK",yazi:"Önce herkes bir sayfa okusun"});this.sonra(2,()=>{F.k=3;F.t=Date.now();});}
   if(F.k===3&&(H.every(p=>(p.yn2||0)>=2)||now-F.t>120000)){F.k=4;this.sonra(1.6,()=>{const l="fates"+Y.k_defter;this.herkese({t:"slayt",l});this.sonra(sTop(l)+.4,()=>this.soh2([...SOZ2[Y.k_defter===1?"fyak":"fdagit"],...SOZ2[["fgoster","feksik","fsakli"][(Y.k_sayfa||1)-1]],...SOZ2.fson],"carsi",()=>this.sahne("fson")));});}}},
 bitisT(){const ad=p=>ROLE[p.id].name+(!p.bot&&p.name?" ("+p.name+")":""),G={kavgaci:"Biber ve kasa",metalci:"Dam kapağı",cansimidi:"Hikmet Bey'in sırrı",haritaci:"Dam yolu",lafebesi:"Yüz on dört damga",elicabuk:"Kırtasiye çekmecesi",firca:"Müfettiş"},l=this.ins().sort((a,b)=>b.sikke-a.sikke).map(p=>[ad(p),G[p.id],Object.keys(TSON).filter(k=>SONUC2R[k]===p.id).length,p.sikke]);
  this.herkese({t:"son",bas:"HARAÇ DEFTERİ BİTTİ",yazi:(this.y2.k_defter===2?"Sayfalar sahiplerinde.":"Defter kül oldu.")+" Süleymaniye'nin arkasında bir baca hâlâ tütüyor. Devamı yakında.",l});this.log("Fatih, ilk perde bitti");},
 atlaT(){const ph=this.ph,Y=this.y2;for(const r in IST)for(const A of IST[r])if(A.ph===ph&&!Y[A.id]){Y[A.id]=1;if(A.karar&&!Y["k_"+A.karar])Y["k_"+A.karar]=1;}for(const p of Object.values(this.pl)){p.shT=0;p.down=0;p.hp=100;}if(ph==="fates")Y.k_defter=Y.k_defter||1;const n=FTS[FTS.indexOf(ph)+1];if(n)this.sahne(n);}
});}

/* ---------- Telefon ---------- */
{const FD=Client.finDurum,DA=Client.data;Client.finDurum=function(d){gecitKur(FTH[d.ph]);FD.call(this,d);this.bb=d.bb||0;};
 Client.data=function(d){if(d.t==="sonkap"){$("sonuc").classList.add("hide");return;}DA.call(this,d);};}
/* Haritada Fatih */
const PLNT={carsi:[100,232],misir:[252,232],vergi:[404,232],arsiv:[556,232],damlar:[556,96]}, ftPlan=o=>PLNT[o]?{P:PLNT,k:.142}:null;
/* Biberli martı kırmızı dumanla, sağlam martı ayağının dibindeki gri halkayla belli olur */
function ftCiz(oda,now,ents){const H=MODE==="host"?Host:Client;if(!FTH[H.ph])return;const n=Date.now();
 if(H.ph==="fates"&&oda==="carsi"){g.save();g.beginPath();for(const p of ALTIG)g.lineTo(...p);g.clip();g.globalCompositeOperation="multiply";g.fillStyle="#8a7fb0";g.fillRect(195,20,960,730);g.globalCompositeOperation="lighter";const q=g.createRadialGradient(430,520,0,430,520,330);q.addColorStop(0,"#ff9a40");q.addColorStop(1,"rgba(0,0,0,0)");g.globalAlpha=.62+.06*Math.sin(now/110)+.03*Math.sin(now/47);g.fillStyle=q;g.fillRect(100,190,660,660);g.restore();for(let i=0;i<14;i++){const u=(now/1700+i*.37)%1,x=424+Math.sin(i*9+now/400)*16*(1+u),y=520-u*120;g.fillStyle=`rgba(255,${150+i*6},60,${1-u})`;g.fillRect(x,y,5,5);}}
 if(H.ph!=="fkavga")return;const bb=MODE==="host"?Host.gulls.filter(m=>(m.bib||0)>n).map(m=>m.i):H.bb||[];
 for(const m of ents)if(m.id==="marti"&&m.hp>0){if(bb.includes(m.i)){for(let i=0;i<9;i++){const a=i*.7+now/420,r=20+10*Math.sin(now/300+i*2),y=m.y-52-16*Math.sin(now/260+i);g.fillStyle=`rgba(${205+i*4},${50+i*6},30,.5)`;g.fillRect(m.x+Math.cos(a)*r-5,y+Math.sin(a)*r*.7-5,10,10);}if((now/900+m.i)%3<1)label("HAPŞU!",m.x,m.y-PH*(m.byk||1)-14,22,"#ff9a7a");}
  else{g.strokeStyle="rgba(176,198,226,.85)";g.lineWidth=4;g.setLineDash([14,8]);g.beginPath();g.ellipse(m.x,m.y,30*(m.byk||1),14*(m.byk||1),0,0,7);g.stroke();g.setLineDash([]);}}}
/* Yüzler: resimler inene kadar eskilerden biri */
function ftYuz(){for(const [k,v] of [["yakup","huseyin"],["sukran","elif"],["hikmet","huseyin"],["onmasa","burak"]])if(IM[v]){IM[k]=IM[v];DK[k]=DK[v];}for(const k of ["sukran","hikmet"]){IM[k+"2"]=IM[k];DK[k+"2"]=DK[k];}
 YUK.img("p2/npc4.png",7).then(im=>["yakup","sukran","hikmet","onmasa"].forEach((n,i)=>{const c=document.createElement("canvas");c.width=CW;c.height=CH;c.getContext("2d").drawImage(im,-i*CW,0);IM[n]=tint(c,"#f4eadc");DK[n]=tint(IM[n],"#5f6886");if(n==="sukran"||n==="hikmet"){IM[n+"2"]=IM[n];DK[n+"2"]=DK[n];}})).catch(()=>{});
 ESIM.biber=ESIM.boya;YUK.img("p2/biber.png",7).then(i=>{ESIM.biber=i;}).catch(()=>{});}
