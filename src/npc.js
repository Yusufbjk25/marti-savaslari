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
 iz1:["Arka kapı","Kavgacı'yı arka kapıdan, iki kişi sürükleyerek çıkarmışlar."],
 iz2:["Küçük tekne","Bir martı teknesi rıhtımdan kalkıp Karaköy'e gitmiş."],
 iz3:["Galata Kulesi","Tekneden inip yokuş yukarı, Galata Kulesi'ne çıkarmışlar."],
 afis:["Afişin altı","Atölyenin dışındaki Akbaba afişinin altında eski bir duvar resmi duruyor. Üstünde resmi damga var."]
}, IPN=Object.keys(IPUCU).length;
/* "Ne var ne yok?" sorusunun her seferinde rastgele gelen cevapları */
const LAFLAR=["Çay geçen hafta iki sikkeydi, bu hafta beş. Haftaya bardağı da satarlar.","Müdür artık odasına kapıyı çalarak giriyormuş. Kendi odasına!","Geçen gece bir taksi beni üç kere aynı sokaktan geçirdi. Taksimetre keyifliydi tabii.","Dün gökyüzüne baktım diye ceza yazdılar. İzinsiz bakmışım.","Bir kedi bana yol sordu, tarif ettim. Yanlış tarif etmişim, hâlâ bana küs.","Eskiden vapurda simit atardık bunlara. Hey gidi günler, meğer biz büyütmüşüz.","Güvenlikçi Osman Abi vardı ya, onun yerinde de artık martı oturuyor. Sandalyeye sığmıyor.","Sergi açacaktık, konu serbest dediler. Sonra herkese Akbaba çizdirdiler.","Annem aradı, eve erken gel dedi. Vapur kimin elinde, haberi yok.","Bizim sınıftan biri martıca öğreniyormuş. İş bulurum diyor. Bulur da.","Bahçedeki ağaçta bir karga vardı, her sabah selam verirdi. Üç gündür yok.","Saat durmuş gibi değil mi? Haydarpaşa'nınki sahiden durmuş, üç yıl oldu.","Zabıta tezgah kapatmaya gelmiş, yanında martı. Zabıta martının şemsiyesini tutuyormuş.","Kütüphanede eski İstanbul kitapları kalmadı. Soran olursa tadilattaymış."];
const NPCLER=[
 {id:"kerem",ad:"Kerem",o:"atolye",x:352,y:540,f:1,kac:1,
  ac:{son:"Bitti mi? Dolabın arkasındaydım. Bana sormayın, ben bir şey görmedim. Az gördüm.",_:"Selam. Ben birinci sınıfım. Burada duruyorum sadece, bir şeye karıştığım yok.",tepsi:"Yemekhaneden gelen sesi duydun mu? Tabldot sesiydi o. Yani umarım tabldottu.",rihtim:"Birini rıhtıma atmışlar! Sıra bize de gelir mi sence?",toplan:"Ortalık sessizleşti. Ben en çok bundan korkuyorum."},
  s:[{son:1,q:"Kavgacı'yı kim götürdü?",c:["Üç taneydiler. İkisi tuttu, biri ağzını kapattı. Ses çıkarsaydım beni de... Neyse."]},
     {on:1,q:"Neden bu kadar gerginsin?",c:["Demin camdan iki martı baktı. Tezgahtaki aletleri saydılar. Biri de deftere yazdı."],id:"a"},
     {on:1,q:"Sakin ol. Tam olarak ne dediler?",sonra:"a",ip:"baskin",c:["\"Bu akşam hepsini alırız\" dediler. İki tanesi önden gelecekmiş, kalanlar koridorda bekleyecekmiş.","Ben söylemedim say. Adım geçmesin."]},
     {q:"Sen ne yapıyorsun burada?",c:["Büst. Aslında hocamı yapıyordum ama gagası çıktı. Elim alışmış, her yerde Akbaba görmekten."],dus:"yuz"},
     {q:"Gözlerini kapat, öyle yap.",du:"yuz",c:["Kapattım. Dur, oluyor. Burun çıktı! Bildiğin burun! Hocaya benzemedi ama insana benzedi."]}]},
 {id:"feride",ad:"Feride Hoca",o:"atolye",x:640,y:418,f:1,kac:1,
  ac:{son:"Kırılanları yazıyorum. Biriniz eksik, farkındasınızdır.",_:"Tezgahta çalışacaksan gözlük tak. Gözünü kaybedersen formunu ben dolduruyorum.",tepsi:"Yine yemekhane. Haftada iki tabldot, bir sandalye. Tutanak yazmaktan elim koptu.",rihtim:"Can simidi rıhtımdaymış, iyi. Yaralıyı ona bırak, sen aletlere göz kulak ol.",toplan:"Kapıyı kapalı tutun. İçimde kötü bir his var."},
  s:[{son:1,q:"Onu nasıl çıkardılar?",c:["Koridordan. Kargaşa sizin dikkatinizi dağıtmak içindi, aletler bahaneydi. Hüseyin'e sorun, her izi o görür."]},
     {q:"Burada ne arıyorlar?",c:["Alet. Çekiç, pense, testere. Elinde alet olan insan her şeyi tamir eder, onlar da bunu istemiyor.","Geçen ay heykel bölümünden başladılar. Şimdi sıra bizde. Ustanın köşesine dokunmasınlar yeter, orayı bir tek Metalci bilir."],id:"a"},
     {q:"Ustamdan kalan bir şey var mı?",rol:"metalci",ip:"cekmece",dus:"usta",c:["Var. Dipteki kırık çekmeceye bak, bir yay ve küçük bir pil koymuştu. \"Bizimki bir gün lazım eder\" derdi.","Seni bizimki diye anardı, bilirsin."]},
     {q:"Usta sana bir şey bıraktı mı?",degil:"metalci",sart:["ile",12],ip:"cekmece",yol:"cay",red:["Usta... Senin ustan mıydı? Değildi. Çırağı da değilsin.","Neyse, ağzın iş görmedi, ayağın görsün. Kantindeki Elif'ten bana bir çay getir, sonra konuşuruz."],c:["Tamam, güvenilir birine benziyorsun. Dipteki kırık çekmecede bir yay, bir de küçük pil var. Metalci'ye haber ver, onundur."]},
     {q:"Çayınız geldi hocam.",ister:"cay2",ip:"cekmece",c:["Soğumuş. Olsun, üç yıldır sıcağını içemedim zaten.","Dipteki kırık çekmecede bir yay, bir de küçük pil var. Metalci'nindir, haber ver ona. Çay için de teşekkür etmiyorum, soğuk."]},
     {q:"Ustam benim için ne derdi?",du:"usta",c:["\"Elinden iş geliyor, ağzından laf gelmiyor\" derdi. Sonra eklerdi: \"Böylesi iyi.\""]},
     {q:"Neden hâlâ buradasın?",c:["Kapıyı biri kilitlemeli de ondan. Ben gidersem anahtarı martıya verirler, bir daha da açılmaz."]}]},
 {id:"burak",ad:"Burak",o:"yemekhane",x:692,y:342,f:-1,
  ac:{son:"Atölyede kavga olmuş. Ben yemekhanedeydim, imza bile atarım.",_:"Sıraya gireceksen söyleyeyim, mercimek bitti. Mercimek yazıyor ama bitti.",tepsi:"Vay be! Birinin bunu yapacağı belliydi. Ben olmadım, çok şükür.",rihtim:"Aşçı kayıt tutuyor, sakın o tarafa bakma. Rıhtıma git, seninkine bak.",toplan:"Yemek dağıtımı bitti. Zaten yemek de yoktu."},
  s:[{son:1,q:"Kavgacı buradan geçti mi?",c:["Geçmedi. Aşçı da kayıtları toplayıp gitti. Listesiyle beraber."]},
     {q:"Burada itiraz eden olmuyor mu?",c:["Oldu bir kere. Mimarlıktan bir çocuktu. Adını sordular, söyledi. Ertesi gün dolabı boştu."],id:"a",dus:"dolap"},
     {q:"Adını nereye yazdılar?",sonra:"a",ip:"liste",dus:{kavgaci:"kadikoy"},c:["Tezgahın arkasında bir liste var. Kim ses çıkarırsa oraya geçiyor. Listeye giren okuldan alınıyor.","Nereye götürdüklerini bilen yok. Bilen varsa da susuyor."]},
     {q:"Hüseyin Abi'nin bir ricası var.",ister:"paspas",ver:"paspas2",c:["Tabldotu düşürme mi dedi? İçinde ne var ki düşsün.","Söz, iki elimle tutarım. Selam söyle."]},
     {q:"Tabldotun neden boş?",c:["Boş değil, ince. Bak ışığa tutunca pirinç görünüyor."]}]},
 {id:"elif",ad:"Elif",o:"kantin",x:592,y:596,f:1,
  ac:{son:"Yine siz. Oturacaksanız sessiz oturun, başım derde girmesin.",_:"Otur istersen. Çay beş sikke oldu ama sandalye hâlâ bedava.",tepsi:"Karşıda kıyamet kopuyor. Kantinci bile kafasını uzattı, hiç âdeti değildir.",rihtim:"Birini rıhtıma sürüklediler, camdan gördüm. Yanında çenesi durmayan biri vardı.",toplan:"Seninkiler rıhtımda toplanıyor galiba. Kaçırma."},
  s:[{son:1,q:"Bir şey gördün mü?",c:["Kapı aralıktı, üç şapka geçti. Dördüncüsü yerde sürünüyordu. Rıhtıma çıktılar."]},
     {q:"Vitrindeki simitler kimin?",c:["Onlar süs. Sahicilerini her sabah bir martı sayarak alıyor. Saymayı da simitle öğrenmiş."],id:"a"},
     {q:"Simidi bu kadar mı seviyorlar?",sonra:"a",ip:"simit",c:["Sevmek mi? Geçen gün bir simit parçası düşürdüm, kapıdaki nöbetçi peşinden rıhtıma kadar gitti. Kapı yarım saat boş kaldı."]},
     {q:"Tezgahın altındaki kağıtlar ne?",rol:"elicabuk",ip:"isaret",dus:"karga",c:["Senin gözünden de bir şey kaçmıyor. Tahsilat defteri. Arasında bir kağıt var, üstünde karga çizili.","Kantinci o işareti görünce defteri çat diye kapattı. Cihangir'in arka sokağındaki duvarda da aynısı var, martılar oraya giremiyor."]},
     {q:"Feride Hoca çay istiyor.",ister:"cay",ver:"cay2",c:["Şekersiz mi dedi? Demez o, yutkunur sadece. Al, bu benimkiydi, soğudu zaten.","Söyle ona, borcu deftere yazdım."]},
     {q:"Eskiden öyle defter tutan biri olsa?",du:"defter",c:["Olabilir. Herkesin o işte bir tanıdığı var. Bıraktıysa bıraktığını söylesin, yeter.","Çayın bitti mi? Yenisi beş sikke."]},
     {q:"Kantinci nasıl biri?",dus:{lafebesi:"defter"},c:["Eskiden kantini Nermin Abla işletirdi, veresiye yazardı. Bu da yazıyor ama başka deftere.","O defteri tezgahın altında saklıyor. Bakmak için gözü keskin, eli çabuk biri lazım."],id:"k"}]},
 {id:"huseyin",ad:"Hüseyin Abi",o:"koridor",x:868,y:426,f:-1,
  ac:{son:"Koridoru yine batırmışsınız. Çabuk söyleyin, işim var.",_:"Bas bas, daha yeni sildim. Zaten günde üç kere tüy süpürüyorum.",tepsi:"Yemekhaneyi de ben sileceğim şimdi. Tabldotu atan bari çorbasız atsaydı.",rihtim:"Demin buradan birini sürükleyerek geçirdiler. Yere bak, ayak izi hâlâ duruyor.",ses:"Atölyeden ses geliyor evladım, ben yaşlıyım, siz koşun!",kavga:"Atölyeye koş evladım! Paspası istersen al, sapı sağlam."},
  s:[{son:1,q:"Kırmızı montlu birini geçirdiler mi?",ip:"iz1",c:["Görmedim. Ama arka kapının önünde sürükleme izi var, daha yeni sildiğim yerde.","İki kişi taşımış, biri çırpınmış. Kapı da açık kalmış. Kapatın çıkarken."]},
     {q:"Kaç yıldır buradasın abi?",c:["Otuz bir yıl. Bu binanın her deliğini bilirim. Yeni güvenlikler kapıyı itecek mi çekecek mi, hâlâ bilmiyor.","Plandan anlayan biri gelse oturur saatlerce anlatırım. Haritacı bir çocuk vardı mesela."],id:"a"},
     {q:"Plandaki servis merdiveni nerede?",rol:"haritaci",ip:"merdiven",dus:"tarif",c:["Sen onu nereden biliyorsun? Kaç yıldır kimse sormadı. Rıhtımın yan tarafına iner, kapısı kilitli.","Anahtarı bende değil. Ama kilit eskidir, eli yatkın birine dayanmaz."]},
     {q:"Kimsenin bilmediği bir yol var mı?",sonra:"a",degil:"haritaci",sart:["ile",11],ip:"merdiven",yol:"paspas",red:["Gizli yol ararken önüne bakmadın, kovaya bastın. Kova devrildi, koridor göl oldu.","Kızmıyorum. Ama git Burak'a söyle, bu akşam tabldotu elinden düşürmesin. İkinciyi silemem."],c:["Tatlı dillisin, hadi söyleyeyim. Rıhtımdan yukarı bir servis merdiveni çıkar. Kapısı kilitli ama yeri planda durur."]},
     {q:"Burak söz verdi abi.",ister:"paspas2",ip:"merdiven",c:["İnandın mı? Ben de inanmadım. Ama gidip sordun ya, o yeter.","Rıhtımdan yukarı bir servis merdiveni çıkar. Kapısı kilitli, yeri eski planda durur."]},
     {q:"Temiz bir bez var mı abi?",ister:"bez",ver:"bez2",c:["Temiz mi? Dur, şu cam bezi olur. Camı hiç görmedi, endişelenme."]},
     {q:"Boşalan dolapları sen mi topladın?",du:"dolap",c:["Ben topladım. Attım sanıyorlar. Hepsi bodrumda, kutularda. Üstlerine adlarını da yazdım.","Dönerlerse montları lazım olur."]},
     {q:"Tutkalı neden az sürdün?",du:"duvar",c:["Çizen gece gelip söker belki dedim. Gelmedin. Ben de ellemedim.","Acelesi yok. O tutkal her gün biraz daha bırakıyor."]},
     {q:"Afişin köşesi neden kalkık?",gizli:12,ip:"afis",dus:{firca:"duvar"},c:["Gördün demek. Atölyenin dışındaki o koca Akbaba'yı ben yapıştırdım, bile bile az tutkal sürdüm.","Altında güzel bir resim vardı, kıyamadım. Üstündeki damgaya da dikkat et, resmi evraka bastıkları damga."]}]},
 {id:"defne",ad:"Defne",o:"koridor",x:450,y:452,f:1,
  ac:{son:"Konuşacaksanız hızlı konuşun, filmim bitiyor.",_:"Okul gazetesi, Defne. Gazete kapatıldı ama ben kapatılmadım. Bir şey gördün mü?",tepsi:"Yemekhanede kavga var! Kim başlattı? İsim verme, onlar da soruyor çünkü.",rihtim:"Rıhtıma birini attılar, fotoğrafı var bende. Yüzü görünmüyor, merak etme.",ses:"Atölyede bir şeyler kırılıyor! Ben çekiyorum, siz gidin!",kavga:"Kapıdan içeri martı doluyor! Koş!"},
  s:[{son:1,q:"Kavgayı çektin mi?",ip:"iz3",c:["Çektim. Hepsi bulanık, bir kare hariç: kırmızı bir mont kolu, arkada Galata Kulesi'nin ışığı.","Fotoğrafı veremem, tek kopya. Baktığınız yeter."]},
     {q:"Sen neler gördün?",c:["Her hafta birkaç öğrenci eksiliyor. Bölüme soruyorum, nakil oldu diyorlar. Nereye? Cevap yok."],id:"a"},
     {q:"Eksilenlerin ortak yanı ne?",sonra:"a",ip:"liste",dus:{kavgaci:"kadikoy"},c:["Hepsi bir şeye itiraz etmiş. Yemeğe, fiyata, afişe. Martılar bir liste tutuyor, adı yazılan gidiyor."]},
     {q:"Fotoğraftaki şu ışık ne?",gizli:11,ip:"kule",c:["İyi yakaladın. Galata Kulesi. Üç gecedir çekiyorum, ışığı bir kere bile sönmedi.","Şu bulanık çizgi de martı. Net çekemiyorum çünkü oradakiler çok hızlı. Bizimkiler öyle değil."]},
     {q:"Manşeti yeniden bassak?",du:"manset",c:["Matbaa mühürlü ama duvarlar açık. Eli kalem tutan birini bulursan bana getir."]},
     {q:"Karelerinde elinde plan olan biri var mı?",du:"tarif",c:["Şurada bir kadın var, kolunun altında rulo planlar. Martılar önünden gitmiyor, arkasından geliyor.","Tanıyor musun? Tamam, sormuyorum."]},
     {q:"Gazeteyi neden kapattılar?",dus:"manset",c:["Son manşetimiz \"Simit nerede?\" idi. İki kelime, bir soru işareti. Matbaayı mühürlediler.","Artık duvardan başka sayfam yok. Bana duvarı iyi boyayan biri lazım."],id:"g"},
     {q:"Manşeti duvara çizsek?",rol:"firca",ip:"kule",c:["Ciddi misin? Şu karşı duvar bomboş duruyor. Siz çizin, ben çekerim. Matbaaya ne gerek var!","Al, bu fotoğraf da sizin olsun: Galata Kulesi. Işığı üç gecedir sönmedi, içindeki martılar da çok hızlı."]}]},
 {id:"riza",ad:"Balıkçı Rıza",o:"rihtim",x:985,y:432,f:-1,
  ac:{son:"Biraz öteye, olta sallıyorum. Ne soracaksan sor.",_:"Yavaş yürü, balığı ürkütme. Zaten üç yıldır ürkmüş vaziyetteler.",rihtim:"Gördün mü olanı? Çocuğu çuval gibi attılar. Koş, yardım et, balık bekler.",toplan:"Toplanmışsınız, güzel. Kalabalık iyidir. Tek kuşu avlarlar."},
  s:[{son:1,q:"Az önce buradan bir araba geçti mi?",ip:"iz2",c:["Araba değil, motor. Şu küçük polis teknelerinden. Saati değildi, dikkatimi çekti.","Karaköy'e doğru kırdı burnunu. Gerisine bakmam ben."]},
     {q:"Rastgele! Çıkıyor mu bir şey?",c:["Çıkıyor. On balık tutarsam yedisi vergi, ikisi ceza. Kalanı da ben, işte burada, gördüğün gibi."],id:"a"},
     {q:"Gece burada neler oluyor?",sonra:"a",c:["Gece bir şey olmaz. Sabaha karşı olur. Sis inince motor sesi duyarsın, ışık göremezsin."],id:"b"},
     {q:"Nasıl bir motor sesi?",sonra:"b",ip:"vapur",dus:"vapur",c:["Vapur. Karaköy'den kalkar, tarifede yazmaz. Bakarım hep binen var. İnen görmedim daha.","Bunu benden duymadın. Oltam var, derdim olmasın."]},
     {q:"Vapurdakilere hiç seslendin mi?",du:"vapur",c:["Bir kere. Biri el salladı. Çocuktu, sizin yaşlarda.","O günden beri oltayı yemsiz atıyorum. Burada durmak için bahane işte."]},
     {q:"Haydarpaşa'da çalışanları tanıyor musun?",du:"kadikoy",c:["Yüzlerini tanırım, adlarını soramadım. Akşamları duvar dibine oturup karşıya, bizim tarafa bakarlar.","Birini arıyorsan söyle, bir daha geçersem el sallarım."]},
     {q:"Bu kayık senin mi?",c:["Benim. Kürekleri onlarda. Kayığı bıraktılar ki baktıkça üzüleyim."]}]},
 {id:"cem",ad:"Cem",o:"rihtim",x:385,y:500,f:1,
  hs:"Bak, elim daha iyi. Bunu sana borçluyum, bir gün öderim.",
  ac:{son:"Onu götürdüler, değil mi? Ne lazımsa söyleyin, ben varım.",_:"Yok bir şeyim. Elim mi? Hiç, kapı. Kapıya sıkıştı.",rihtim:"Onu buraya atan martılar var ya, benim elimi de onlar. Neyse, boş ver.",toplan:"İyi ki kalktı ayağa. Ben o kadar cesur değilim."},
  s:[{son:1,q:"Onu götürenleri gördün mü?",c:["Rıhtımdan geçtiler, küçük bir tekneye bindirdiler. Yetişemedim. Karga hepsini yukarıdan gördü, ona sorun."]},
     {q:"Dur, elini sarayım.",rol:"cansimidi",ip:"isaret",dus:"sargi",hat:"Elini sardın",c:["Sağ ol. Kapı değildi zaten, gaga. Peşimden koştular, Cihangir'in arka sokağına saptım.","Duvarda bir karga işareti vardı. Martılar sokağın ağzında durdu, içeri giremedi. Aklında olsun."]},
     {q:"Kapı ısırmaz. Kim yaptı bunu?",degil:"cansimidi",sart:["ile",13],ip:"isaret",yol:"bez",red:["Kapı dedim! Kapı! Bak, böyle, güm! Ay. Ay ay ay. Şimdi daha kötü oldu.","Of. Bana temiz bir bez bulsan? Koridordaki Hüseyin Abi'de olur, onda her şey var."],c:["Tamam, tamam. Martılar. Ama kurtuldum: Cihangir'in arka sokağında duvarda karga işareti var, oraya giremiyorlar."]},
     {q:"Al, bunu eline sar.",ister:"bez2",ip:"isaret",hat:"Eline bez buldun",c:["Sağ ol. Kapı değildi, utandım da ondan. Martılar peşime düştü, Cihangir'in arka sokağına kaçtım.","Duvarda bir karga işareti vardı. Sokağa giremediler. Sen de bil bunu."]},
     {q:"Sargı yetmezse ne yaparız?",du:"sargi",c:["Benimkini sonra geri al, yıkarım. Biri daha kullanır. Annem hep öyle yapar."]},
     {q:"Karganın gagası ne tarafa bakıyordu?",du:"karga",c:["Sola. Dur bir dakika. Ben sana o işareti anlatmadım ki."]},
     {q:"Neden içeri girmiyorsun?",c:["Kapıda kimlik soruyorlar. Kimliğim cebimde, cebim sağımda, sağ elim de bu halde. Can simidi buralardaysa bir baksa keşke."],id:"n"}]},
 {id:"kedi",ad:"Duman",o:"koridor",x:690,y:612,f:1,boy:56,ac:{son:"Uyuyordum. Bu iyi bir şey olsa iyi olur.",_:"Miyav. Evet, konuşuyorum. Herkes konuşuyor, ben canım isteyince.",tepsi:"Yemekhaneden ses geldi. Balık sesi değildi, kalkmadım.",rihtim:"Birini sürükleyerek geçirdiler buradan. Kuyruğuma basmadılar, şansları varmış."},
  s:[{son:1,q:"Kırmızı montlu buradan geçti mi?",c:["Geçirdiler. Arka kapıdan. Kapıyı kapatmadılar, cereyan yaptı. Affetmem."]},
     {q:"Çeneni kaşıyayım mı?",c:["Sağ. Biraz daha sağ. Orası. Şimdi dur. Dur dedim.","Tamam, git şimdi."]},
     {on:1,q:"Buralarda neler duyuyorsun?",id:"a",c:["Her şeyi. Martılar burada fısıldaşırken bana bakıp \"kedi işte\" dediler. Büyük hata."]},
     {on:1,q:"Ne fısıldaştılar?",sonra:"a",ip:"baskin",c:["Atölyeye gideceklermiş, bu akşam. İkisi önden, kalanı bu koridordan. Uykumu bölecekler yani."]},
     {q:"Kurabiye yer misin?",rol:"elicabuk",c:["Kedi kurabiye yemez. Bırak şuraya. Arkanı dön.","Çatırtı mı? Ben bir şey duymadım."]},
     {q:"Martılardan korkmuyor musun?",c:["Onlar benden korkuyor. Kocaman oldular ama içleri hâlâ kuş. Gözünün içine bak, görürsün."]}]},
 {id:"karga",ad:"Genç Karga",o:"rihtim",x:735,y:240,f:1,boy:50,ac:{son:"Kısa kes. Beni seninle görmesinler.",_:"Şşt! Bana bakma. Denize bakıyormuş gibi yap. Güzel, şimdi konuş.",tepsi:"İçeride bağırıyorlar. İyi, kimse bu tarafa bakmıyor.",rihtim:"Attıkları çocuk nefes alıyor, baktım. Yardıma gidin."},
  s:[{son:1,izle:1,ver:"yol",q:"Galata'ya gidip onu alıyoruz.",c:["Alamazsınız. Kapıda iki nöbetçi var, ikisi de sizden hızlı.","Önce Bilge Karga'ya uğrayın. Cihangir'in arka sokağı, duvarda bizim işaret. Ön kapıdan çıkmayın, Hüseyin'in merdiveni var ya, oradan."]},
     {son:1,q:"Onu nereye götürdüler?",ip:"iz3",c:["Yukarıdan görünüyordu. Tekne Karaköy'e yanaştı, oradan yokuş yukarı. Galata Kulesi.","Işığı hiç sönmeyen yer. Bu kadar."]},
     {q:"Merak etme, seni görmedim.",c:["İyi. Öyle kalsın."]},
     {q:"Neden saklanıyorsun?",id:"a",c:["Bahçedeki ağaçta üç kuşaktır otururduk. Martılar geldi, kira istedi. Ağaca kira!"]},
     {q:"Sizinkiler nerede şimdi?",sonra:"a",rol:"elicabuk",ip:"isaret",c:["Sana söylerim, sende bizden bir iz var. Cihangir'in arka sokağı, duvardaki karga işareti. Martı oraya giremez."]},
     {q:"Yaşlı kargalardan tanıdığın var mı?",sonra:"a",gizli:12,c:["Bir tane var. Sormadan cevap verir, cevap verince de bedelini ister. Adını burada söylemem."]}]}
];
/* Kim için kim lazım: [aranan karakter, bunu öğreten soru, defterdeki cümle, çözülünce gelen ipucu] */
const ARANAN={feride:["metalci","a","Ustanın köşesini bir tek Metalci biliyor.","cekmece"],huseyin:["haritaci","a","Plandan anlayan birine anlatacakları var.","merdiven"],elif:["elicabuk","k","Kantincinin defterine bakacak eli çabuk biri lazım.","isaret"],defne:["firca","g","Manşeti için duvarı iyi boyayan biri lazım.","kule"],cem:["cansimidi","n","Eline bakacak biri lazım.","isaret"]};
const ROLI={kavgaci:"Kavgacı'yı",metalci:"Metalci'yi",cansimidi:"Can simidini",haritaci:"Haritacı'yı",lafebesi:"Laf ebesini",elicabuk:"Eli çabuk'u",firca:"Fırça'yı"};
/* İpucu ve düşüncelerin altından çağrılan kişi ve gelince söylediği söz */
const KIMI={
 baskin:["metalci","Atölyeye mi gelecekler? Tezgahı kapıya dayarız, gelsinler."],liste:["kavgaci","Bir liste daha mı? Kadıköy'de de böyle başlamıştı."],cekmece:["metalci","Ustam bunu bana mı ayırmış? Bir dakika ver bana."],
 vapur:["haritaci","Karaköy'den kalkan tarifesiz vapur mu? Annem olsa saatini bile bilirdi."],simit:["lafebesi","Bir simitle açılmayacak kapı yok yani. Bunu bana bırakın."],isaret:["elicabuk","Karga işareti mi? Ben o şekli bir yerden biliyorum."],
 merdiven:["haritaci","Biliyordum! Eski krokide vardı, bir türlü bulamamıştım."],kule:["haritaci","Galata'nın ışığı hep yanıyorsa içeride nöbet de hiç bitmiyordur."],afis:["firca","Altındaki benim resmim. Silindi sanıyordum."],
 manset:["firca","Duvara iki kelime yazmak benim için beş dakika."],dolap:["elicabuk","O dolapların kilidi kırık değil. Anahtarla açmışlar."],yuz:["firca","Ben o yüzü yüz kere çizdim. Gözüm kapalı da çizmemeyi öğreniyorum."]};
const NPCM=Object.fromEntries(NPCLER.map(n=>[n.id,n])), npcVar=(n,ph)=>P2[ph]===2?finVar(n):!KONUK.has(n.id)&&(!n.p2||(!!P2[ph]&&(!n.sart||!!((MODE==="host"?Host.y2:Client.y2)||{})[n.sart])))&&!(n.kac&&["ses","kavga","kayip"].includes(ph));
/* Hikayenin başında herkesin konuşması gereken tek kişi */
const ZOR={kavgaci:"burak",lafebesi:"burak",metalci:"kerem",firca:"feride",haritaci:"riza",cansimidi:"cem",elicabuk:"elif"};
/* Defterde bir cümle yanınca: hangi sahnede ve odada, ne işe yarar, nerede kullanılır */
const ISIK={
 baskin:{ph:["ses"],w:"Kapıyı tutun, tabureleri martılara fırlatın."},
 cekmece:{ph:["serbest"],o:"atolye",yer:[405,515],b:"ÇEKMECEYİ AÇ",y:"+1 YAY  +1 PİL",w:"Tezgahın dibindeki çekmeceye bak."},
 afis:{ph:["serbest"],o:"koridor",yer:[505,396],b:"AFİŞİ KALDIR",y:"DAMGA KOPYALANDI",w:"Dolapların yanındaki afişin köşesini kaldır."}
}, IZLER=["iz1","iz2","iz3"], MERD=[688,322];
/* Bu karakter o soruyu görebilir mi / cevabını alabilir mi */
/* Üç iz de bulundu mu (Mac'te takım, telefonda defter) */
const IZTAM=()=>{const T=MODE==="host"?Host.takim:Client.df&&Client.df.takim;return IZLER.every(i=>(T||[]).some(t=>t[0]===i));};
/* Y: NPC'nin başında duran arkadaşlar; onların bilgisi ve puanı da sayılır */
const sorGor=(q,r,Y=[],ph="serbest")=>(!q.on||!["serbest","son","bitti"].includes(ph))&&(!q.son||["serbest","son"].includes(ph))&&(!q.izle||IZTAM())&&(!q.rol||q.rol===r||Y.includes(q.rol))&&(!q.degil||(q.degil!==r&&!Y.includes(q.degil)))&&(!q.gizli||[r,...Y].some(k=>STAT[k].bil>=q.gizli)), sorAl=(q,r,Y=[],ph)=>sorGor(q,r,Y,ph)&&(!q.sart||[r,...Y].some(k=>STAT[k][q.sart[0]]>=q.sart[1])),
 yardimci=(q,r,Y)=>q.rol?(q.rol===r?null:q.rol):q.sart&&STAT[r][q.sart[0]]<q.sart[1]?Y.find(k=>STAT[k][q.sart[0]]>=q.sart[1])||null:q.gizli&&STAT[r].bil<q.gizli?Y.find(k=>STAT[k].bil>=q.gizli)||null:null;
for(const n of NPCLER)(ROOMS[n.o].npc||(ROOMS[n.o].npc=[])).push(n);

/* Beceremeyince açılan küçük işler */
const ISLER={cay:"Elif'ten çay al",cay2:"Çayı Feride Hoca'ya götür",paspas:"Burak'a haber ver",paspas2:"Hüseyin Abi'ye dön",bez:"Hüseyin Abi'den bez iste",bez2:"Bezi Cem'e götür"};
/* Düşünceler: konuşurken kafaya takılır, düşününce bir sonuca varılır ve birine sorulacak yeni bir soru açılır. Puan ya da güç vermez. [ad, takılan soru, varılan sonuç, kime sorulur] */
const DUSUR=10000, DUSUN={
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
 cem:{kavgaci:"Elini saklıyor. Sen de ilk dayağını böyle saklamıştın.",cansimidi:"Yan yana üç delik. Kapı böyle iz bırakmaz.",metalci:"Kapıya sıkışan el morarır. Bu kanıyor.",haritaci:"Paçasında Cihangir'in çamuru. O yokuştan koşarak inmiş.",lafebesi:"Kötü yalan söylüyor. Sen bu işin ustasısın, nazik ol.",elicabuk:"Sürekli arkasına bakıyor. Kovalanan insan böyle bakar, bilirsin.",firca:"Elini göğsüne bastırmış, eski tablolardaki gibi. Ama bu kan gerçek."},
 kedi:{kavgaci:"Koca okulda senden korkmayan tek canlı.",cansimidi:"Kulağının ucunda eski bir yara. İyi kapanmış. Kendi kendine yapmış.",metalci:"Kaloriferin en sıcak dilimini bulmuş. Tesisatı senden iyi biliyor.",haritaci:"Bütün koridorlar buradan geçiyor. Kedi yerini iyi seçmiş.",lafebesi:"Bununla laf yarışına girme. Kaybedersin.",elicabuk:"Seni iki dakikadır izliyordu. Sen onu yeni gördün.",firca:"Gri üstüne gri, tek darbeyle çizilmiş gibi. Kıskandın."},
 karga:{kavgaci:"Bir martının yarısı kadar yok. Yine de kaçmamış.",cansimidi:"Sol kanadını açmıyor. Sormadan bakma, ürker.",metalci:"Ayağında ince bir tel halka. Birinin işi, elde bükülmüş.",haritaci:"Rıhtımı tepeden görmüş biri. Senin haritanda olmayanı bilir.",lafebesi:"Fısıldıyor ama konuşmak için can atıyor. Bekle.",elicabuk:"Tanıdık bir bakış. Sanki seni o çağırmış.",firca:"Siyah sandığın tüyler mor, mavi, yeşil. Yaklaş, öyle bak."}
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
 metalci:{serbest:["day","Aletler burada, o yok. Aletlerin yeri doldurulur."],yemek:["day","Örs soğuk. Isınması üç vuruş."],tepsi:["day","Paslanmaz çelik sesi. Önce tezgaha, sonra birine çarptı."],rihtim:["bil","Kapıyı çektin, kilidi iki kere yokladın. Şimdi koş."],toplan:["day","Fazla sessiz. Örs bile dinliyor."],ses:["day","O çekiç ustanındı. Geri al."],kavga:["guc","Tezgahın önünden çekilme."],bitti:["day","Aletler tamam. Şimdi insanları say. Bir daha say."]},
 cansimidi:{serbest:["bil","Yaralı mı, bilmiyorsun. En kötüsü bu. Sor, bul."],yemek:["bil","Dört sargı var. Bu okula yetmez."],tepsi:["bil","Bağırış yemekhaneden geliyor. Çantayı yakın tut."],rihtim:["bil","Önce nefesine bak. Sonra kana."],toplan:["ile","Hem gülüyor hem elleri titriyor. İkisi bir arada olur."],ses:["day","Çantayı kap. Yine başlıyoruz."],kavga:["bil","Kimse kalmayacak yerde. Sırayla bak."],bitti:["bil","Yaralıları saydın. Eksik olan yaralı değil."]},
 haritaci:{serbest:["bil","Bir insan iz bırakmadan kaybolmaz. İzleri birleştir."],yemek:["bil","Rıhtımın üç çıkışı var. Birini planda göremedin."],tepsi:["hiz","İçeriden bir ses geldi. Kapı arkanda, on adım."],rihtim:["bil","Adam attılar buraya. Bunu da çizecek misin?"],toplan:["bil","Planlarını gördün. Söyle artık."],ses:["hiz","Koridor, karşı duvar, ilk kapı. Koş."],kavga:["bil","Kapı dar, ikişer ikişer giriyorlar. Kapıyı tut."],bitti:["bil","Herkesin yerini biliyordun. Birininki boş."]},
 lafebesi:{serbest:["ile","Bu akşam kimse konuşmak istemiyor. İşin bu, konuştur."],yemek:["ile","Sessiz bir sıra. Dayanılacak gibi değil."],tepsi:["ile","Bu iş lafla çözülürdü. Geç kaldın."],rihtim:["ile","Nefes al. Söze \"siz\" diye başla, sonra durma."],toplan:["ile","Sana teşekkür edecek. Ne diyeceğini bilemeyeceksin."],ses:["day","Şimdi kaçsan kimse şaşırmaz. Kaçma."],kavga:["ile","Burada laf geçmiyor. Yumruğunu sık, başparmak dışarıda kalsın."],bitti:["ile","Bir sus. Kimin sesi eksik?"]},
 elicabuk:{serbest:["hiz","Taze iz çabuk soğur. Acele et."],yemek:["hiz","Kurabiyeler solda. Martı sağa bakıyor."],tepsi:["hiz","Herkes o tarafa bakıyor. Şimdi."],rihtim:["hiz","Senin cebin dolu, adam yerde. Git."],toplan:["ile","Kurabiye uzat. Teşekkür de olur, özür de."],ses:["hiz","Kapı aralık. Önce sen girersin, hep öyle olur."],kavga:["hiz","Vur, çekil. Vur, çekil."],bitti:["hiz","Telefonun titreyecek gibi oldu. Titremedi."]},
 firca:{serbest:["bil","Boş kalan yeri doldurma. Oradan ne eksildiğine bak."],yemek:["bil","Tuvalin ortası boş. Oraya kimi koyacağını biliyorsun."],tepsi:["ile","Uzaktan bir gürültü. Rengi kırmızı."],rihtim:["bil","Siyah deniz, sarı ışık, yerde biri. Fırçayı bırak, git."],toplan:["bil","Boya kurudu. Hiçbir şey kıpırdamıyor. Bu iyi değil."],ses:["ile","Tuvale dokunurlarsa affetme."],kavga:["bil","Fırçanın sapı da saptır."],bitti:["bil","Kompozisyon bozuk. Bir figür eksik."]}
};
