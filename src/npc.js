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
     {q:"Sen ne yapıyorsun burada?",c:["Büst. Aslında hocamı yapıyordum ama gagası çıktı. Elim alışmış, her yerde Akbaba görmekten."],dus:"yuz"},
     {q:"Gözlerini kapat, öyle yap.",du:"yuz",c:["Kapattım. Dur, oluyor. Burun çıktı! Bildiğin burun! Hocaya benzemedi ama insana benzedi."]}]},
 {id:"feride",ad:"Feride Hoca",o:"atolye",x:640,y:418,f:1,kac:1,
  ac:{_:"Hoş geldin. Tezgahta çalışacaksan gözlük tak. Gözünü kaybedersen formunu ben dolduruyorum.",tepsi:"Yine yemekhane. Haftada iki tabldot, bir sandalye. Tutanak yazmaktan elim koptu.",rihtim:"Can simidi rıhtımdaymış, iyi. Yaralıyı ona bırak, sen aletlere göz kulak ol.",toplan:"Kapıyı kapalı tutun. İçimde kötü bir his var."},
  s:[{q:"Burada ne arıyorlar?",c:["Alet. Çekiç, pense, testere. Elinde alet olan insan her şeyi tamir eder, onlar da bunu istemiyor.","Geçen ay heykel bölümünden başladılar. Şimdi sıra bizde."]},
     {q:"Ustamdan kalan bir şey var mı?",rol:"metalci",ip:"cekmece",dus:"usta",c:["Var. Dipteki kırık çekmeceye bak, bir yay ve küçük bir pil koymuştu. \"Bizimki bir gün lazım eder\" derdi.","Seni bizimki diye anardı, bilirsin."]},
     {q:"Usta sana bir şey bıraktı mı?",degil:"metalci",sart:["ile",12],ip:"cekmece",yol:"cay",red:["Usta... Senin ustan mıydı? Değildi. Çırağı da değilsin.","Neyse, ağzın iş görmedi, ayağın görsün. Kantindeki Elif'ten bana bir çay getir, sonra konuşuruz."],c:["Tamam, güvenilir birine benziyorsun. Dipteki kırık çekmecede bir yay, bir de küçük pil var. Metalci'ye haber ver, onundur."]},
     {q:"Çayınız geldi hocam.",ister:"cay2",ip:"cekmece",c:["Soğumuş. Olsun, üç yıldır sıcağını içemedim zaten.","Dipteki kırık çekmecede bir yay, bir de küçük pil var. Metalci'nindir, haber ver ona. Çay taşıyan insana güvenirim."]},
     {q:"Ustam benim için ne derdi?",du:"usta",c:["\"Elinden iş geliyor, ağzından laf gelmiyor\" derdi. Sonra eklerdi: \"Böylesi iyi.\""]},
     {q:"Neden hâlâ buradasın?",c:["Kapıyı biri kilitlemeli de ondan. Ben gidersem anahtarı martıya verirler, bir daha da açılmaz."]}]},
 {id:"burak",ad:"Burak",o:"yemekhane",x:692,y:342,f:-1,
  ac:{_:"Sıraya gireceksen söyleyeyim, mercimek bitti. Mercimek yazıyor ama bitti.",tepsi:"Vay be! Birinin bunu yapacağı belliydi. Ben olmadım, çok şükür.",rihtim:"Aşçı kayıt tutuyor, sakın o tarafa bakma. Rıhtıma git, seninkine bak.",toplan:"Yemek dağıtımı bitti. Zaten yemek de yoktu."},
  s:[{q:"Burada itiraz eden olmuyor mu?",c:["Oldu bir kere. Mimarlıktan bir çocuktu. Adını sordular, söyledi. Ertesi gün dolabı boştu."],id:"a",dus:"dolap"},
     {q:"Adını nereye yazdılar?",sonra:"a",ip:"liste",dus:{kavgaci:"kadikoy"},c:["Tezgahın arkasında bir liste var. Kim ses çıkarırsa oraya geçiyor. Listeye giren okuldan alınıyor.","Nereye götürdüklerini bilen yok. Bilen varsa da susuyor."]},
     {q:"Hüseyin Abi'nin bir ricası var.",ister:"paspas",ver:"paspas2",c:["Tabldotu düşürme mi dedi? İçinde ne var ki düşsün.","Söz, iki elimle tutarım. Selam söyle."]},
     {q:"Tabldotun neden boş?",c:["Boş değil, ince. Bak ışığa tutunca pirinç görünüyor."]}]},
 {id:"elif",ad:"Elif",o:"kantin",x:592,y:596,f:1,
  ac:{_:"Otur istersen. Çay beş sikke oldu ama sandalye hâlâ bedava.",tepsi:"Karşıda kıyamet kopuyor. Kantinci bile kafasını uzattı, hiç âdeti değildir.",rihtim:"Birini rıhtıma sürüklediler, camdan gördüm. Yanında çenesi durmayan biri vardı.",toplan:"Seninkiler rıhtımda toplanıyor galiba. Kaçırma."},
  s:[{q:"Vitrindeki simitler kimin?",c:["Onlar süs. Sahicilerini her sabah bir martı sayarak alıyor. Saymayı da simitle öğrenmiş."],id:"a"},
     {q:"Simidi bu kadar mı seviyorlar?",sonra:"a",ip:"simit",c:["Sevmek mi? Geçen gün bir simit parçası düşürdüm, kapıdaki nöbetçi peşinden rıhtıma kadar gitti. Kapı yarım saat boş kaldı."]},
     {q:"Tezgahın altındaki kağıtlar ne?",rol:"elicabuk",ip:"isaret",dus:"karga",c:["Senin gözünden de bir şey kaçmıyor. Tahsilat defteri. Arasında bir kağıt var, üstünde karga çizili.","Kantinci o işareti görünce defteri çat diye kapattı. Cihangir'in arka sokağındaki duvarda da aynısı var, martılar oraya giremiyor."]},
     {q:"Feride Hoca çay istiyor.",ister:"cay",ver:"cay2",c:["Şekersiz mi dedi? Demez o, yutkunur sadece. Al, bu benimkiydi, soğudu zaten.","Söyle ona, borcu deftere yazmadım."]},
     {q:"Eskiden öyle defter tutan biri olsa?",du:"defter",c:["Olabilir. Herkesin o işte bir tanıdığı var. Bıraktıysa bıraktığını söylesin, yeter.","Çayın bitti mi? Bu seferki benden."]},
     {q:"Kantinci nasıl biri?",dus:{lafebesi:"defter"},c:["Eskiden kantini Nermin Abla işletirdi, veresiye yazardı. Bu da yazıyor ama başka deftere."]}]},
 {id:"huseyin",ad:"Hüseyin Abi",o:"koridor",x:868,y:426,f:-1,
  ac:{_:"Bas bas, daha yeni sildim. Zaten günde üç kere tüy süpürüyorum.",tepsi:"Yemekhaneyi de ben sileceğim şimdi. Tabldotu atan bari çorbasız atsaydı.",rihtim:"Demin buradan birini sürükleyerek geçirdiler. Yere bak, ayak izi hâlâ duruyor.",ses:"Atölyeden ses geliyor evladım, ben yaşlıyım, siz koşun!",kavga:"Atölyeye koş evladım! Paspası istersen al, sapı sağlam."},
  s:[{q:"Kaç yıldır buradasın abi?",c:["Otuz bir yıl. Bu binanın her deliğini bilirim. Yeni güvenlikler kapıyı itecek mi çekecek mi, hâlâ bilmiyor."],id:"a"},
     {q:"Plandaki servis merdiveni nerede?",rol:"haritaci",ip:"merdiven",dus:"tarif",c:["Sen onu nereden biliyorsun? Kaç yıldır kimse sormadı. Rıhtımın yan tarafına iner, kapısı kilitli.","Anahtarı bende değil. Ama kilit eskidir, eli yatkın birine dayanmaz."]},
     {q:"Kimsenin bilmediği bir yol var mı?",sonra:"a",degil:"haritaci",sart:["ile",11],ip:"merdiven",yol:"paspas",red:["Gizli yol ararken önüne bakmadın, kovaya bastın. Kova devrildi, koridor göl oldu.","Kızmıyorum. Ama git Burak'a söyle, bu akşam tabldotu elinden düşürmesin. İkinciyi silemem."],c:["Tatlı dillisin, hadi söyleyeyim. Rıhtımdan yukarı bir servis merdiveni çıkar. Kapısı kilitli ama yeri planda durur."]},
     {q:"Burak söz verdi abi.",ister:"paspas2",ip:"merdiven",c:["İnandın mı? Ben de inanmadım. Ama gidip sordun ya, o yeter.","Rıhtımdan yukarı bir servis merdiveni çıkar. Kapısı kilitli, yeri eski planda durur."]},
     {q:"Temiz bir bez var mı abi?",ister:"bez",ver:"bez2",c:["Temiz mi? Dur, şu cam bezi olur. Camı hiç görmedi, endişelenme."]},
     {q:"Boşalan dolapları sen mi topladın?",du:"dolap",c:["Ben topladım. Attım sanıyorlar. Hepsi bodrumda, kutularda. Üstlerine adlarını da yazdım.","Dönerlerse montları lazım olur."]},
     {q:"Tutkalı neden az sürdün?",du:"duvar",c:["Çizen gece gelip söker belki dedim. Gelmedin. Ben de ellemedim.","Acelesi yok. O tutkal her gün biraz daha bırakıyor."]},
     {q:"Afişin köşesi neden kalkık?",gizli:12,ip:"afis",dus:{firca:"duvar"},c:["Gördün demek. Atölyenin dışındaki o koca Akbaba'yı ben yapıştırdım, bile bile az tutkal sürdüm.","Altında güzel bir resim vardı, kıyamadım. Üstündeki damgaya da dikkat et, resmi evraka bastıkları damga."]}]},
 {id:"defne",ad:"Defne",o:"koridor",x:450,y:452,f:1,
  ac:{_:"Okul gazetesi, Defne. Gazete kapatıldı ama ben kapatılmadım. Bir şey gördün mü?",tepsi:"Yemekhanede kavga var! Kim başlattı? İsim verme, onlar da soruyor çünkü.",rihtim:"Rıhtıma birini attılar, fotoğrafı var bende. Yüzü görünmüyor, merak etme.",ses:"Atölyede bir şeyler kırılıyor! Ben çekiyorum, siz gidin!",kavga:"Kapıdan içeri martı doluyor! Koş!"},
  s:[{q:"Sen neler gördün?",c:["Her hafta birkaç öğrenci eksiliyor. Bölüme soruyorum, nakil oldu diyorlar. Nereye? Cevap yok."],id:"a"},
     {q:"Eksilenlerin ortak yanı ne?",sonra:"a",ip:"liste",dus:{kavgaci:"kadikoy"},c:["Hepsi bir şeye itiraz etmiş. Yemeğe, fiyata, afişe. Martılar bir liste tutuyor, adı yazılan gidiyor."]},
     {q:"Fotoğraftaki şu ışık ne?",gizli:11,ip:"kule",c:["İyi yakaladın. Galata Kulesi. Üç gecedir çekiyorum, ışığı bir kere bile sönmedi.","Şu bulanık çizgi de martı. Net çekemiyorum çünkü oradakiler çok hızlı. Bizimkiler öyle değil."]},
     {q:"Manşeti yeniden bassak?",du:"manset",c:["Matbaa mühürlü ama duvarlar açık. Eli kalem tutan birini bulursan bana getir."]},
     {q:"Karelerinde elinde plan olan biri var mı?",du:"tarif",c:["Şurada bir kadın var, kolunun altında rulo planlar. Martılar önünden gitmiyor, arkasından geliyor.","Tanıyor musun? Tamam, sormuyorum."]},
     {q:"Gazeteyi neden kapattılar?",dus:"manset",c:["Son manşetimiz \"Simit nerede?\" idi. İki kelime, bir soru işareti. Matbaayı mühürlediler."]}]},
 {id:"riza",ad:"Balıkçı Rıza",o:"rihtim",x:985,y:432,f:-1,
  ac:{_:"Yavaş yürü, balığı ürkütme. Zaten üç yıldır ürkmüş vaziyetteler.",rihtim:"Gördün mü olanı? Çocuğu çuval gibi attılar. Koş, yardım et, balık bekler.",toplan:"Toplanmışsınız, güzel. Kalabalık iyidir. Tek kuşu avlarlar."},
  s:[{q:"Rastgele! Çıkıyor mu bir şey?",c:["Çıkıyor. On balık tutarsam yedisi vergi, ikisi ceza. Kalanı da ben, işte burada, gördüğün gibi."],id:"a"},
     {q:"Gece burada neler oluyor?",sonra:"a",c:["Gece bir şey olmaz. Sabaha karşı olur. Sis inince motor sesi duyarsın, ışık göremezsin."],id:"b"},
     {q:"Nasıl bir motor sesi?",sonra:"b",ip:"vapur",dus:"vapur",c:["Vapur. Karaköy'den kalkar, tarifede yazmaz. Bakarım hep binen var. İnen görmedim daha.","Bunu benden duymadın. Oltam var, derdim olmasın."]},
     {q:"Vapurdakilere hiç seslendin mi?",du:"vapur",c:["Bir kere. Biri el salladı. Çocuktu, sizin yaşlarda.","O günden beri oltayı yemsiz atıyorum. Burada durmak için bahane işte."]},
     {q:"Haydarpaşa'da çalışanları tanıyor musun?",du:"kadikoy",c:["Yüzlerini tanırım, adlarını soramadım. Akşamları duvar dibine oturup karşıya, bizim tarafa bakarlar.","Birini arıyorsan söyle, bir daha geçersem el sallarım."]},
     {q:"Bu kayık senin mi?",c:["Benim. Kürekleri onlarda. Kayığı bıraktılar ki baktıkça üzüleyim."]}]},
 {id:"cem",ad:"Cem",o:"rihtim",x:385,y:500,f:1,
  ac:{_:"Yok bir şeyim. Elim mi? Hiç, kapı. Kapıya sıkıştı.",rihtim:"Onu buraya atan martılar var ya, benim elimi de onlar. Neyse, boş ver.",toplan:"İyi ki kalktı ayağa. Ben o kadar cesur değilim."},
  s:[{q:"Dur, elini sarayım.",rol:"cansimidi",ip:"isaret",dus:"sargi",c:["Sağ ol. Kapı değildi zaten, gaga. Peşimden koştular, Cihangir'in arka sokağına saptım.","Duvarda bir karga işareti vardı. Martılar sokağın ağzında durdu, içeri giremedi. Aklında olsun."]},
     {q:"Kapı ısırmaz. Kim yaptı bunu?",degil:"cansimidi",sart:["ile",13],ip:"isaret",yol:"bez",red:["Kapı dedim! Kapı! Bak, böyle, güm! Ay. Ay ay ay. Şimdi daha kötü oldu.","Of. Bana temiz bir bez bulsan? Koridordaki Hüseyin Abi'de olur, onda her şey var."],c:["Tamam, tamam. Martılar. Ama kurtuldum: Cihangir'in arka sokağında duvarda karga işareti var, oraya giremiyorlar."]},
     {q:"Al, bunu eline sar.",ister:"bez2",ip:"isaret",c:["Sağ ol. Kapı değildi, utandım da ondan. Martılar peşime düştü, Cihangir'in arka sokağına kaçtım.","Duvarda bir karga işareti vardı. Sokağa giremediler. Sen de bil bunu."]},
     {q:"Sargı yetmezse ne yaparız?",du:"sargi",c:["Benimkini sonra geri al, yıkarım. Biri daha kullanır. Annem hep öyle yapar."]},
     {q:"Karganın gagası ne tarafa bakıyordu?",du:"karga",c:["Sola. Dur bir dakika. Ben sana o işareti anlatmadım ki."]},
     {q:"Neden içeri girmiyorsun?",c:["Kapıda kimlik soruyorlar. Kimliğim cebimde, cebim sağımda, sağ elim de bu halde. Bekliyorum."]}]}
];
const NPCM=Object.fromEntries(NPCLER.map(n=>[n.id,n])), npcVar=(n,ph)=>!(n.kac&&["ses","kavga","kayip","bitti","son"].includes(ph));
/* Bu karakter o soruyu görebilir mi / cevabını alabilir mi */
const sorGor=(q,r)=>(!q.rol||q.rol===r)&&(!q.degil||q.degil!==r)&&(!q.gizli||STAT[r].bil>=q.gizli), sorAl=(q,r)=>sorGor(q,r)&&(!q.sart||STAT[r][q.sart[0]]>=q.sart[1]);
for(const n of NPCLER)(ROOMS[n.o].npc||(ROOMS[n.o].npc=[])).push(n);

/* Beceremeyince açılan küçük işler */
const ISLER={cay:"Elif'ten çay al",cay2:"Çayı Feride Hoca'ya götür",paspas:"Burak'a haber ver",paspas2:"Hüseyin Abi'ye dön",bez:"Hüseyin Abi'den bez iste",bez2:"Bezi Cem'e götür"};
/* Düşünceler: konuşurken kafaya takılır, düşününce bir sonuca varılır ve birine sorulacak yeni bir soru açılır. Puan ya da güç vermez. [ad, takılan soru, varılan sonuç, kime sorulur] */
const DUSUR=40000, DUSUN={
 manset:["Simit nerede?","İki kelimelik bir manşet koca gazeteyi kapattırdı. Soruda ne vardı ki?","Simidin yerini herkes biliyordu. Birinin yüksek sesle sormasından korktular. Demek soru sormak da bir iş.","Defne"],
 dolap:["Boş dolap","Adını söyledi, ertesi gün dolabı boştu. Aklına kendi dolabın geliyor.","Giden insan arkasında bir şey bırakır: bir mont, yarım bir defter. Onları toplayan biri de vardır.","Hüseyin Abi"],
 vapur:["İnen yok","Her sabah dolu gidip boş dönen bir vapur. Boş dönen vapur ne taşır?","Boş dönmüyor. İnsan bırakıp korku getiriyor, onu da herkese bedava dağıtıyorlar.","Balıkçı Rıza"],
 yuz:["Her yerde aynı yüz","Çocuk hocasını yapmaya oturmuş, eli Akbaba'yı yapmış. Senin elin neyi ezberledi?","Her duvarda aynı yüzü görürsen bir süre sonra aynada da onu ararsın. Bakmadan yapmayı denemek lazım.","Kerem"],
 kadikoy:["Kadıköy'de kalanlar","Adı yazılan götürülüyor. Haydarpaşa'daki arkadaşlarının adını kim yazdı?","Onlar kalabalıktı, sen yerdeydin. Buna kaçmak denmez. Ama artık ayaktasın.","Balıkçı Rıza"],
 usta:["Ustanın sözü","\"Bizimki bir gün lazım eder.\" Parçayı mı demişti, seni mi?","İkisini de. Usta insanla parçayı ayırmazdı. Bozuk diye kimseyi atmadı.","Feride Hoca"],
 sargi:["Önce kimin yarası?","Çantada üç beş sargı, okulda yüzlerce insan. Eczanede de her akşam aynı hesap yapılıyor.","Sizinkiler haraç öderken bile raftan bir kutu ayırır, parası olmayana. Hesap tutmaz. Yine de ayırırlar.","Cem"],
 tarif:["Tarif ettiğin yol","Bir gün iki yabancıya yol tarif ettin. Teşekkür ettiler. Şapkaları vardı.","Kim olduklarını bilmiyordun. Yol tarif etmek suç değil. Ama annenin çizdiği planları şimdi onlar taşıyor.","Defne"],
 defter:["Öbür defter","\"Bu da yazıyor ama başka deftere.\" O defterin nasıl tutulduğunu biliyorsun.","Sola isim, sağa borç. En alta kendi adını yazman gerekirdi. Hâlâ yazabilirsin.","Elif"],
 karga:["O işaret","Kağıttaki kargayı bir yerden tanıyorsun. Elin şeklini biliyor, aklın bilmiyor.","Küçükken tebeşirle çizerdin onu. Kim öğretmişti? Yüzü gelmiyor. Sesi geliyor: \"Güzel, bir daha.\"","Cem"],
 duvar:["Üstü boyanan duvar","Afişin altındaki resim senin. Üstündeki portre de senin. İkisini de sen çizdin.","Birini istedikleri için çizdin, öbürünü istediğin için. Duvar farkı biliyor, alttakini saklamış.","Hüseyin Abi"]
}, dusunce=(q,r)=>typeof q.dus==="object"?q.dus[r]:q.dus;
/* ---------- İç sesler: herkes kendi baskın özelliğinin sesini duyar ---------- */
const SESAD={guc:["GÜÇ","#ff8a6a"],hiz:["HIZ","#8fe0d0"],day:["DAYANIKLILIK","#d9bd85"],ile:["İLETİŞİM","#c3aeff"],bil:["BİLGELİK","#8fbcff"]}, ANA={kavgaci:"guc",metalci:"day",cansimidi:"bil",haritaci:"bil",lafebesi:"ile",elicabuk:"hiz",firca:"bil"};
/* Biriyle ilk karşılaşma */
const TANIS={
 kerem:{kavgaci:"Bu çocuk rüzgarda uçar. Arkana al.",cansimidi:"Tırnaklarını yemiş. Günlerdir uyumuyor olmalı.",metalci:"Çamuru yanlış karmış, kuruyunca çatlar. Şimdi söyleme, zaten titriyor.",haritaci:"Kapıyı gören tek köşeyi seçmiş. Korkan insan iyi yer bulur.",lafebesi:"Bir gülümse, her şeyi anlatır. Üstüne gitme.",elicabuk:"Cebini üç kere yokladı. Kurşun kalem var. Boş ver.",firca:"Büstün gagasını gördün. Gülme. Sen de aynısını çizdin."},
 feride:{kavgaci:"Sesini yükseltmeden bütün odayı susturuyor. Bak, böyle de oluyormuş.",cansimidi:"Gözlüğünün altı mosmor. Bu kadın geceleri nöbet tutuyor.",metalci:"Ustanın önlüğü hâlâ askıda. Kimse indirmemiş. Sen de indirme.",haritaci:"Bu odanın iki kapısı var, onda tek anahtar. Öbürü nerede?",lafebesi:"Buna laf sökmez. Bir kerelik dürüst ol.",elicabuk:"Anahtar sağ cepte. Hayır. Bu kadının cebine girilmez.",firca:"Duvardaki renk kartelasını o asmış. Yeşil ters duruyor. Söyleme."},
 burak:{kavgaci:"Boyu senden uzun, tabldotu senden boş. Bununla iyi anlaşırsın.",cansimidi:"Rengi solmuş. Bu koca adam günlerdir doymuyor.",metalci:"Çantasının sapı kopmak üzere. İki perçin yeter.",haritaci:"Sıranın tam ortasında duruyor. Önde göze batmıyor, arkada aç kalmıyor.",lafebesi:"Konuşmayı seviyor. Sen sus, o anlatsın. Zor, biliyorum.",elicabuk:"Ekmeği bez çantaya indirdi. Güzel el. Selam ver.",firca:"Gömleğinin ekosesi yamuk dikilmiş. Buna takılan bir tek sensin."},
 elif:{kavgaci:"Kapıyı görecek yere oturmuş. Dövüşmeyi bilen böyle durur.",cansimidi:"Çayı soğumuş, içmiyor. Elini ısıtıyor.",metalci:"Bardağın tabağı yok. Tabağı da paralı yapmışlar demek.",haritaci:"Buradan hem kapı hem vitrin görünüyor. Yerini boşuna seçmemiş.",lafebesi:"Gözünü bir an kaçırdı. Seni tanıdı mı? Sormayacaksın.",elicabuk:"Vitrine giden elini gördü. Kimseye söylemeyecek.",firca:"Mor kazak, kızıl örgü, kırmızı çay. Bu sahne kendini çizmiş."},
 huseyin:{kavgaci:"O süpürgenin sapı meşe. İyi vurur.",cansimidi:"Sol dizine basmıyor. Yılların merdiveni.",metalci:"Süpürgenin sapını kendi takmış, üç çivi. Sağlam iş.",haritaci:"Bu adam binanın yürüyen planı. Kağıttan çok bilir.",lafebesi:"Önce zemini öv. Sonra ne istersen sor.",elicabuk:"Kemerindeki halkada on iki anahtar var. On üçüncünün yeri boş.",firca:"Yerdeki ıslak izler kusursuz bir kavis. Eli düzgün, farkında değil."},
 defne:{kavgaci:"Yumruğu yok, fotoğraf makinesi var. Ondan daha çok korkuyorlar.",cansimidi:"Nefesi hızlı, sesi sakin. Korkuyor ama bırakmıyor.",metalci:"Makinenin kayışı telle tutturulmuş. Şunu bir tamir etsene.",haritaci:"Fotoğrafların hepsi aynı saatte çekilmiş. Bir düzen arıyor.",lafebesi:"Dikkat et, bu senin söylediklerini yazar.",elicabuk:"Filmi atkısının içine saklıyor. Akıllıca.",firca:"Kadrajı iyi. Gölgeyi de görüyor."},
 riza:{kavgaci:"Ellerine bak. Yıllarca halat çekmiş. Kadıköy rıhtımındaki abiler gibi.",cansimidi:"Öksürüğünü saklıyor. Rıhtımın nemi göğsüne oturmuş.",metalci:"Olta makarasının dişlisi sıyırmış. Ses çıkarıyor, o da biliyor.",haritaci:"Ufka bakıyor ama saati de kolluyor. Bir şeyin vaktini biliyor.",lafebesi:"Balıktan konuş. Balıktan konuşan adam gerisini de anlatır.",elicabuk:"Kovada balık yok. Oltada yem de yok.",firca:"Lacivert üstüne lacivert. Gece onu saklıyor, o da bunu biliyor."},
 cem:{kavgaci:"Elini saklıyor. Sen de ilk dayağını böyle saklamıştın.",cansimidi:"Yan yana üç delik. Kapı böyle iz bırakmaz.",metalci:"Kapıya sıkışan el morarır. Bu kanıyor.",haritaci:"Paçasında Cihangir'in çamuru. O yokuştan koşarak inmiş.",lafebesi:"Kötü yalan söylüyor. Sen bu işin ustasısın, nazik ol.",elicabuk:"Sürekli arkasına bakıyor. Kovalanan insan böyle bakar, bilirsin.",firca:"Elini göğsüne bastırmış, eski tablolardaki gibi. Ama bu kan gerçek."}
};
/* İpucu alınınca */
const IPSES={
 baskin:{guc:"Gelsinler.",hiz:"Kapıya on adım. Say, ezberle.",day:"Tezgahı kapıya çeksek? Ağır. Ama olur.",ile:"Bunu kendine saklarsan yalnız kalırsın. Anlat gitsin.",bil:"İki önden, kalanı koridordan. Kapı dar, demek ki şansımız var."},
 liste:{guc:"Kadıköy'dekilerin adı da böyle mi yazıldı?",hiz:"Defter çalınır, kalem çalınır. İsim geri alınır mı?",day:"Bugün o, yarın sen. Sırayla geliyorlar.",ile:"Böyle bir listeyi sen de tuttun. Sus şimdi.",bil:"Listede kimin olduğu belli. Asıl soru, sıradaki kim?"},
 cekmece:{guc:"Çekmece sıkışıktır. Sert bir çekiş ister.",hiz:"Kırık çekmece, açık çekmecedir.",day:"Usta hiçbir parçayı atmazdı. Seni de atmadı.",ile:"Bunu söylerken sesi titredi. Teşekkür et.",bil:"Yay gerer, pil çalıştırır. İkisi yan yana boşuna durmuyor."},
 vapur:{guc:"Binenler arasında tanıdık biri var. İçine doğuyor.",hiz:"Vapura binmek kolay. Mesele inmek.",day:"Motoru duyuluyor, ışığı yanmıyor. Işık bozulmadı, söndürdüler.",ile:"Adam korkuyor ama anlattı. Adını kimseye verme.",bil:"Dönüşü olmayan sefer tarifeye yazılmaz."},
 simit:{guc:"Koca kuş, bir lokmaya diz çöküyor.",hiz:"Yarım saat. Yarım saatte neler yapılır.",day:"Hepsini sayıyorlarsa, saymadıkları bir tane bulmak lazım.",ile:"Herkesin bir zaafı vardır. Onlarınki susamlı.",bil:"Akılları karınlarına bağlı. Bunu unutma."},
 isaret:{guc:"Onların da korktuğu bir yer varmış. Güzel.",hiz:"Bu işareti biliyorsun. Nereden biliyorsun?",day:"Yıllardır silinmemiş. Biri üstünden geçip tazeliyor.",ile:"Duvara çizen, görülmek ister. Kim görsün diye?",bil:"Martıyı boya durdurmaz. O duvarın arkasında biri var."},
 merdiven:{guc:"Kilitli kapı mı? Omuz var.",hiz:"Eski kilit. Parmakların kaşındı.",day:"Nemli duvar, eski demir. Menteşesi paslıdır, ses çıkarır.",ile:"Adam sana güvendi. Boşa çıkarma.",bil:"Plandan silinmemiş. Demek birinin işine yarıyordu."},
 kule:{day:"Üç gecedir yanan ampul patlar. Biri çıkıp değiştiriyor.",bil:"Işığı hiç sönmeyen kulenin saklayacak bir şeyi vardır."},
 afis:{bil:"Üstü kapatılan resim kaybolmuyor. Altta bekliyor."}
};
/* Sahne değişince */
const SAHNES={
 kavgaci:{yemek:["guc","Karnın guruldadı. Aşçı martı duydu. Gülüyor."],tepsi:["guc","Tabldot sağlammış. Bir daha dene."],rihtim:["day","Taş soğuk. İyi. Soğuk şişi alır."],toplan:["ile","Geldiler. Seni tanımıyorlardı bile. Teşekkür gibi bir şey söyle."],ses:["guc","Bir şey kırıldı. Ayakların çoktan koşuyor."],kavga:["guc","Say: bir, iki, çok."]},
 metalci:{yemek:["day","Örs soğuk. Isınması üç vuruş."],tepsi:["day","Paslanmaz çelik sesi. Önce tezgaha, sonra birine çarptı."],rihtim:["bil","Herkes oraya koştu. Atölyeyi kim bekleyecek? Evet, sen."],toplan:["day","Fazla sessiz. Örs bile dinliyor."],ses:["day","O çekiç ustanındı. Geri al."],kavga:["guc","Tezgahın önünden çekilme."],bitti:["day","Aletler tamam. Şimdi insanları say. Bir daha say."]},
 cansimidi:{yemek:["bil","Dört sargı var. Bu okula yetmez."],tepsi:["bil","Bağırış yemekhaneden geliyor. Çantayı yakın tut."],rihtim:["bil","Önce nefesine bak. Sonra kana."],toplan:["ile","Hem gülüyor hem elleri titriyor. İkisi bir arada olur."],ses:["day","Çantayı kap. Yine başlıyoruz."],kavga:["bil","Kimse kalmayacak yerde. Sırayla bak."],bitti:["bil","Yaralıları saydın. Eksik olan yaralı değil."]},
 haritaci:{yemek:["bil","Rıhtımın üç çıkışı var. Birini planda göremedin."],tepsi:["hiz","İçeriden bir ses geldi. Kapı arkanda, on adım."],rihtim:["bil","Adam attılar buraya. Bunu da çizecek misin?"],toplan:["bil","Planlarını gördün. Söyle artık."],ses:["hiz","Koridor, karşı duvar, ilk kapı. Koş."],kavga:["bil","Kapı dar, ikişer ikişer giriyorlar. Kapıyı tut."],bitti:["bil","Herkesin yerini biliyordun. Birininki boş."]},
 lafebesi:{yemek:["ile","Sessiz bir sıra. Dayanılacak gibi değil."],tepsi:["ile","Bu iş lafla çözülürdü. Geç kaldın."],rihtim:["ile","Nefes al. Söze \"siz\" diye başla, sonra durma."],toplan:["ile","Sana teşekkür edecek. Ne diyeceğini bilemeyeceksin."],ses:["day","Şimdi kaçsan kimse şaşırmaz. Kaçma."],kavga:["ile","Burada laf geçmiyor. Yumruğunu sık, başparmak dışarıda kalsın."],bitti:["ile","Bir sus. Kimin sesi eksik?"]},
 elicabuk:{yemek:["hiz","Kurabiyeler solda. Martı sağa bakıyor."],tepsi:["hiz","Herkes o tarafa bakıyor. Şimdi."],rihtim:["hiz","Senin cebin dolu, adam yerde. Git."],toplan:["ile","Kurabiye uzat. Teşekkür de olur, özür de."],ses:["hiz","Kapı aralık. Önce sen girersin, hep öyle olur."],kavga:["hiz","Vur, çekil. Vur, çekil."],bitti:["hiz","Telefonun titreyecek gibi oldu. Titremedi."]},
 firca:{yemek:["bil","Tuvalin ortası boş. Oraya kimi koyacağını biliyorsun."],tepsi:["ile","Uzaktan bir gürültü. Rengi kırmızı."],rihtim:["bil","Camdan bak: siyah deniz, sarı ışık, yerde biri."],toplan:["bil","Boya kurudu. Hiçbir şey kıpırdamıyor. Bu iyi değil."],ses:["ile","Tuvale dokunurlarsa affetme."],kavga:["bil","Fırçanın sapı da saptır."],bitti:["bil","Kompozisyon bozuk. Bir figür eksik."]}
};
