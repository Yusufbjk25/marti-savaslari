/* ---------- Okuldaki insanlar: konuşup bilgi alınan karakterler ----------
   s: sorular. q soru, c cevap sayfaları, ip kazandırdığı ipucu, id/sonra zincir (önce şu sorulmalı),
   rol o soruyu sorabilen karakter, sart [istatistik, en az] tutmazsa red cevabı, gizli bilgelik bu değere yetmiyorsa soru hiç görünmez */
const STAT={kavgaci:{guc:13,hiz:9,day:12,ile:6,bil:7},cansimidi:{guc:7,hiz:9,day:9,ile:11,bil:12},metalci:{guc:11,hiz:7,day:11,ile:7,bil:11},haritaci:{guc:7,hiz:11,day:8,ile:7,bil:13},lafebesi:{guc:6,hiz:9,day:8,ile:15,bil:9},elicabuk:{guc:7,hiz:14,day:8,ile:8,bil:10},firca:{guc:6,hiz:9,day:7,ile:12,bil:12}}, STATAD={guc:"Güç",hiz:"Hız",day:"Dayanıklılık",ile:"İletişim",bil:"Bilgelik"};
const IPUCU={
 baskin:["Atölyeye gelecekler","Martılar bu akşam atölyedeki aletlere el koyacak. İkisi önden geliyor, kalanı koridordan."],
 liste:["Martıların listesi","Martılara karşı gelenin adı bir listeye yazılıyor. Listeye giren okuldan alınıp götürülüyor."],
 cekmece:["Ustanın çekmecesi","Atölyedeki kırık çekmecede bir yay ve küçük bir pil var. Bir gün lazım olur."],
 vapur:["Sis vapuru","Her sabah sis kalkmadan Karaköy'den bir vapur kalkıyor. Binen var, inen yok."],
 simit:["Martıların zaafı","Asker martı simit görünce nöbeti bile unutuyor. Bir parçası yetiyor."],
 isaret:["Karga işareti","Cihangir'in arka sokağında duvarda karga işareti var. Martılar o sokağa giremiyor."],
 merdiven:["Servis merdiveni","Rıhtımla okul arasında eski bir servis merdiveni var. Kapısı kilitli, planda görünüyor."],
 kule:["Sönmeyen ışık","Galata Kulesi'nin ışığı geceleri hiç sönmüyor. Oradaki martılar öbürlerinden çok daha hızlı."],
 afis:["Afişin altı","Atölyenin dışındaki Akbaba afişinin altında eski bir duvar resmi duruyor. Üstünde resmi damga var."]
}, IPN=Object.keys(IPUCU).length;
/* "Ne var ne yok?" sorusunun her seferinde rastgele gelen cevapları */
const LAFLAR=["Çay geçen hafta iki sikkeydi, bu hafta beş. Haftaya bardağı da satarlar.","Müdür artık odasına kapıyı çalarak giriyormuş. Kendi odasına!","Geçen gece bir taksi beni üç kere aynı sokaktan geçirdi. Taksimetre keyifliydi tabii.","Dün gökyüzüne baktım diye ceza yazdılar. İzinsiz bakmışım.","Bir kedi bana yol sordu, tarif ettim. Yanlış tarif etmişim, hâlâ bana küs.","Eskiden vapurda simit atardık bunlara. Hey gidi günler, meğer biz büyütmüşüz.","Güvenlikçi Osman Abi vardı ya, onun yerinde de artık martı oturuyor. Sandalyeye sığmıyor.","Sergi açacaktık, konu serbest dediler. Sonra herkese Akbaba çizdirdiler.","Annem aradı, eve erken gel dedi. Vapur kimin elinde, haberi yok.","Bizim sınıftan biri martıca öğreniyormuş. İş bulurum diyor. Bulur da.","Bahçedeki ağaçta bir karga vardı, her sabah selam verirdi. Üç gündür yok.","Saat durmuş gibi değil mi? Haydarpaşa'nınki sahiden durmuş, üç yıl oldu.","Zabıta tezgah kapatmaya gelmiş, yanında martı. Zabıta martının şemsiyesini tutuyormuş.","Kütüphanede eski İstanbul kitapları kalmadı. Soran olursa tadilattaymış."];
const NPCLER=[
 {id:"kerem",ad:"Kerem",o:"atolye",x:352,y:540,f:1,kac:1,
  ac:{_:"Selam. Ben birinci sınıfım, burada durabilirim değil mi? Dışarısı pek tekin değil de.",tepsi:"Yemekhaneden gelen sesi duydun mu? Tabldot sesiydi o. Yani umarım tabldottu.",rihtim:"Birini rıhtıma atmışlar! Sıra bize de gelir mi sence?",toplan:"Ortalık sessizleşti. Ben en çok bundan korkuyorum."},
  s:[{q:"Neden bu kadar gerginsin?",c:["Demin camdan iki martı baktı. Tezgahtaki aletleri saydılar. Biri de deftere yazdı."],id:"a"},
     {q:"Sakin ol. Tam olarak ne dediler?",sonra:"a",ip:"baskin",c:["\"Bu akşam hepsini alırız\" dediler. İki tanesi önden gelecekmiş, kalanlar koridorda bekleyecekmiş.","Ben kimseye söylemedim. Sen söylersin değil mi? Ne kadar çok kişi bilirse o kadar iyi."]},
     {q:"Sen ne yapıyorsun burada?",c:["Büst. Aslında hocamı yapıyordum ama gagası çıktı. Elim alışmış, her yerde Akbaba görmekten."]}]},
 {id:"feride",ad:"Feride Hoca",o:"atolye",x:640,y:418,f:1,kac:1,
  ac:{_:"Hoş geldin. Tezgahta çalışacaksan gözlük tak. Gözünü kaybedersen formunu ben dolduruyorum.",tepsi:"Yine yemekhane. Haftada iki tabldot, bir sandalye. Tutanak yazmaktan elim koptu.",rihtim:"Can simidi rıhtımdaymış, iyi. Yaralıyı ona bırak, sen aletlere göz kulak ol.",toplan:"Kapıyı kapalı tutun. İçimde kötü bir his var."},
  s:[{q:"Burada ne arıyorlar?",c:["Alet. Çekiç, pense, testere. Elinde alet olan insan her şeyi tamir eder, onlar da bunu istemiyor.","Geçen ay heykel bölümünden başladılar. Şimdi sıra bizde."]},
     {q:"Ustamdan kalan bir şey var mı?",rol:"metalci",ip:"cekmece",c:["Var. Dipteki kırık çekmeceye bak, bir yay ve küçük bir pil koymuştu. \"Bizimki bir gün lazım eder\" derdi.","Seni bizimki diye anardı, bilirsin."]},
     {q:"Usta sana bir şey bıraktı mı?",degil:"metalci",sart:["ile",12],ip:"cekmece",red:"O ustayla çırağı arasında. Metalci gelsin, ona söylerim.",c:["Tamam, güvenilir birine benziyorsun. Dipteki kırık çekmecede bir yay, bir de küçük pil var. Metalci'ye haber ver, onundur."]},
     {q:"Neden hâlâ buradasın?",c:["Kapıyı biri kilitlemeli de ondan. Ben gidersem anahtarı martıya verirler, bir daha da açılmaz."]}]},
 {id:"burak",ad:"Burak",o:"yemekhane",x:692,y:342,f:-1,
  ac:{_:"Sıraya gireceksen söyleyeyim, mercimek bitti. Mercimek yazıyor ama bitti.",tepsi:"Vay be! Birinin bunu yapacağı belliydi. Ben olmadım, çok şükür.",rihtim:"Aşçı kayıt tutuyor, sakın o tarafa bakma. Rıhtıma git, seninkine bak.",toplan:"Yemek dağıtımı bitti. Zaten yemek de yoktu."},
  s:[{q:"Burada itiraz eden olmuyor mu?",c:["Oldu bir kere. Mimarlıktan bir çocuktu. Adını sordular, söyledi. Ertesi gün dolabı boştu."],id:"a"},
     {q:"Adını nereye yazdılar?",sonra:"a",ip:"liste",c:["Tezgahın arkasında bir liste var. Kim ses çıkarırsa oraya geçiyor. Listeye giren okuldan alınıyor.","Nereye götürdüklerini bilen yok. Bilen varsa da susuyor."]},
     {q:"Tabldotun neden boş?",c:["Boş değil, ince. Bak ışığa tutunca pirinç görünüyor."]}]},
 {id:"elif",ad:"Elif",o:"kantin",x:592,y:596,f:1,
  ac:{_:"Otur istersen. Çay beş sikke oldu ama sandalye hâlâ bedava.",tepsi:"Karşıda kıyamet kopuyor. Kantinci bile kafasını uzattı, hiç âdeti değildir.",rihtim:"Birini rıhtıma sürüklediler, camdan gördüm. Yanında çenesi durmayan biri vardı.",toplan:"Seninkiler rıhtımda toplanıyor galiba. Kaçırma."},
  s:[{q:"Vitrindeki simitler kimin?",c:["Onlar süs. Sahicilerini her sabah bir martı sayarak alıyor. Saymayı da simitle öğrenmiş."],id:"a"},
     {q:"Simidi bu kadar mı seviyorlar?",sonra:"a",ip:"simit",c:["Sevmek mi? Geçen gün bir simit parçası düşürdüm, kapıdaki nöbetçi peşinden rıhtıma kadar gitti. Kapı yarım saat boş kaldı."]},
     {q:"Tezgahın altındaki kağıtlar ne?",rol:"elicabuk",ip:"isaret",c:["Senin gözünden de bir şey kaçmıyor. Tahsilat defteri. Arasında bir kağıt var, üstünde karga çizili.","Kantinci o işareti görünce defteri çat diye kapattı. Cihangir'in arka sokağındaki duvarda da aynısı var, martılar oraya giremiyor."]},
     {q:"Kantinci nasıl biri?",c:["Eskiden kantini Nermin Abla işletirdi, veresiye yazardı. Bu da yazıyor ama başka deftere."]}]},
 {id:"huseyin",ad:"Hüseyin Abi",o:"koridor",x:868,y:426,f:-1,
  ac:{_:"Bas bas, daha yeni sildim. Zaten günde üç kere tüy süpürüyorum.",tepsi:"Yemekhaneyi de ben sileceğim şimdi. Tabldotu atan bari çorbasız atsaydı.",rihtim:"Demin buradan birini sürükleyerek geçirdiler. Yere bak, ayak izi hâlâ duruyor.",ses:"Atölyeden ses geliyor evladım, ben yaşlıyım, siz koşun!",kavga:"Atölyeye koş evladım! Paspası istersen al, sapı sağlam."},
  s:[{q:"Kaç yıldır buradasın abi?",c:["Otuz bir yıl. Bu binanın her deliğini bilirim. Yeni güvenlikler kapıyı itecek mi çekecek mi, hâlâ bilmiyor."],id:"a"},
     {q:"Plandaki servis merdiveni nerede?",rol:"haritaci",ip:"merdiven",c:["Sen onu nereden biliyorsun? Kaç yıldır kimse sormadı. Rıhtımın yan tarafına iner, kapısı kilitli.","Anahtarı bende değil. Ama kilit eskidir, eli yatkın birine dayanmaz."]},
     {q:"Kimsenin bilmediği bir yol var mı?",sonra:"a",degil:"haritaci",sart:["ile",11],ip:"merdiven",red:"Olsa söyler miyim? Bana bunu plandan anlayan biri sorsun, ona anlatırım.",c:["Tatlı dillisin, hadi söyleyeyim. Rıhtımdan yukarı bir servis merdiveni çıkar. Kapısı kilitli ama yeri planda durur."]},
     {q:"Afişin köşesi neden kalkık?",gizli:12,ip:"afis",c:["Gördün demek. Atölyenin dışındaki o koca Akbaba'yı ben yapıştırdım, bile bile az tutkal sürdüm.","Altında güzel bir resim vardı, kıyamadım. Üstündeki damgaya da dikkat et, resmi evraka bastıkları damga."]}]},
 {id:"defne",ad:"Defne",o:"koridor",x:450,y:452,f:1,
  ac:{_:"Okul gazetesi, Defne. Gazete kapatıldı ama ben kapatılmadım. Bir şey gördün mü?",tepsi:"Yemekhanede kavga var! Kim başlattı? İsim verme, onlar da soruyor çünkü.",rihtim:"Rıhtıma birini attılar, fotoğrafı var bende. Yüzü görünmüyor, merak etme.",ses:"Atölyede bir şeyler kırılıyor! Ben çekiyorum, siz gidin!",kavga:"Kapıdan içeri martı doluyor! Koş!"},
  s:[{q:"Sen neler gördün?",c:["Her hafta birkaç öğrenci eksiliyor. Bölüme soruyorum, nakil oldu diyorlar. Nereye? Cevap yok."],id:"a"},
     {q:"Eksilenlerin ortak yanı ne?",sonra:"a",ip:"liste",c:["Hepsi bir şeye itiraz etmiş. Yemeğe, fiyata, afişe. Martılar bir liste tutuyor, adı yazılan gidiyor."]},
     {q:"Fotoğraftaki şu ışık ne?",gizli:11,ip:"kule",c:["İyi yakaladın. Galata Kulesi. Üç gecedir çekiyorum, ışığı bir kere bile sönmedi.","Şu bulanık çizgi de martı. Net çekemiyorum çünkü oradakiler çok hızlı. Bizimkiler öyle değil."]},
     {q:"Gazeteyi neden kapattılar?",c:["Son manşetimiz \"Simit nerede?\" idi. İki kelime, bir soru işareti. Matbaayı mühürlediler."]}]},
 {id:"riza",ad:"Balıkçı Rıza",o:"rihtim",x:985,y:432,f:-1,
  ac:{_:"Yavaş yürü, balığı ürkütme. Zaten üç yıldır ürkmüş vaziyetteler.",rihtim:"Gördün mü olanı? Çocuğu çuval gibi attılar. Koş, yardım et, balık bekler.",toplan:"Toplanmışsınız, güzel. Kalabalık iyidir. Tek kuşu avlarlar."},
  s:[{q:"Rastgele! Çıkıyor mu bir şey?",c:["Çıkıyor. On balık tutarsam yedisi vergi, ikisi ceza. Kalanı da ben, işte burada, gördüğün gibi."],id:"a"},
     {q:"Gece burada neler oluyor?",sonra:"a",c:["Gece bir şey olmaz. Sabaha karşı olur. Sis inince motor sesi duyarsın, ışık göremezsin."],id:"b"},
     {q:"Nasıl bir motor sesi?",sonra:"b",ip:"vapur",c:["Vapur. Karaköy'den kalkar, tarifede yazmaz. Bakarım hep binen var. İnen görmedim daha.","Bunu benden duymadın. Oltam var, derdim olmasın."]},
     {q:"Bu kayık senin mi?",c:["Benim. Kürekleri onlarda. Kayığı bıraktılar ki baktıkça üzüleyim."]}]},
 {id:"cem",ad:"Cem",o:"rihtim",x:385,y:500,f:1,
  ac:{_:"Yok bir şeyim. Elim mi? Hiç, kapı. Kapıya sıkıştı.",rihtim:"Onu buraya atan martılar var ya, benim elimi de onlar. Neyse, boş ver.",toplan:"İyi ki kalktı ayağa. Ben o kadar cesur değilim."},
  s:[{q:"Dur, elini sarayım.",rol:"cansimidi",ip:"isaret",c:["Sağ ol. Kapı değildi zaten, gaga. Peşimden koştular, Cihangir'in arka sokağına saptım.","Duvarda bir karga işareti vardı. Martılar sokağın ağzında durdu, içeri giremedi. Aklında olsun."]},
     {q:"Kapı ısırmaz. Kim yaptı bunu?",degil:"cansimidi",sart:["ile",13],ip:"isaret",red:"Kapı dedim ya. Can simidi buralarda mı? Elim çok acıyor da.",c:["Tamam, tamam. Martılar. Ama kurtuldum: Cihangir'in arka sokağında duvarda karga işareti var, oraya giremiyorlar."]},
     {q:"Neden içeri girmiyorsun?",c:["Kapıda kimlik soruyorlar. Kimliğim cebimde, cebim sağımda, sağ elim de bu halde. Bekliyorum."]}]}
];
const NPCM=Object.fromEntries(NPCLER.map(n=>[n.id,n])), npcVar=(n,ph)=>!(n.kac&&["ses","kavga","kayip","bitti","son"].includes(ph));
/* Bu karakter o soruyu görebilir mi / cevabını alabilir mi */
const sorGor=(q,r)=>(!q.rol||q.rol===r)&&(!q.degil||q.degil!==r)&&(!q.gizli||STAT[r].bil>=q.gizli), sorAl=(q,r)=>sorGor(q,r)&&(!q.sart||STAT[r][q.sart[0]]>=q.sart[1]);
for(const n of NPCLER)(ROOMS[n.o].npc||(ROOMS[n.o].npc=[])).push(n);
