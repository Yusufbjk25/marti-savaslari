/* ================= Ekip birbirini tanıyor: kim kimin neyini biliyor ================= */
/* sen: kendi sayfanda yazan. f: [tanışma, derdi, asıl hikâye] */
const HIK={
 kavgaci:{sen:"Kadıköylüsün. Martılar Haydarpaşa'ya yerleşince sizi dövdüler. Sen kaçtın, Kadir kaçamadı.",f:["Kadıköylü. İlk o itiraz etti.","Kadir diye bir arkadaşı var. Haydarpaşa'da zorla çalıştırıyorlar.","Martılar geldiğinde o kaçmış, Kadir kaçamamış. Hep önden yürümesi bundan."]},
 metalci:{sen:"Üsküdarlısın. Rüstem Usta'nın çırağıydın. Usta gitti, aletleri ve borcu sana kaldı.",f:["Üsküdarlı. Demirden anlar, az konuşur.","Atölyede tek başına yaşıyordu. Martılar her tamirin yarısını alıyordu.","Ustası örsünü borcuna karşılık bırakmış. Ona \"sattım\" demiş, üzülmesin diye."]},
 cansimidi:{sen:"Cihangirlisin. Baban Cihangir'de, annen Üsküdar'da eczacı. İkisi de martılara haraç ödüyor.",f:["Cihangirli. Düşeni o kaldırır.","Annesi karşı yakada. Her gece dokuzda ışığı iki kere yakıp söndürüyorlar.","Dokuz yaşında yaralı bir adamın elini bir saat tutmuş. Çantasız gezmemesi bundan."]},
 haritaci:{sen:"Beşiktaşlısın. Annen şehir plancısı. Martılara bilmeden yol tarif ettin, anneni o yoldan gelip aldılar.",f:["Beşiktaşlı. Yolu bir kere görse yeter.","Annesini martılar aldı. Yolu onlara bilmeden o tarif etmiş.","Annesi şimdi Amiral'in planlarını çiziyor. Her planda bir yanlış var, galiba bilerek."]},
 lafebesi:{sen:"Fatihlisin. Kapalıçarşı'da on yedi numara babanın dükkânıydı. Martılar için haraç topladın, sonra bıraktın.",f:["Fatihli. Konuşarak her kapıyı açar.","Çarşıda ona \"bizi sattın\" diyorlar. Sebebini geçiştirdi.","Üç yıl önce martılar için haraç topladı. Sıra babasının dükkânına gelince bıraktı. Ailesi gitti, o özür dilemek için kaldı.","Babası her mektubun altına tek bir sayı yazıyor: on yedi."]},
 elicabuk:{sen:"Cihangirlisin. Küçükken kargalara su ve sargı taşırdın. Bilge Karga seni nereden tanıyor, hâlâ bilmiyorsun.",f:["Cihangirli. Kilit ondan sorulur.","Küçükken kargalara bakarmış. Kapı açmayı da bir kargadan öğrenmiş.","Her gece penceresine su koyarmış, sabah bardak boş olurmuş. Kimin içtiğini hiç görmemiş."]},
 firca:{sen:"Beşiktaşlısın. Duvarlara balık çizerdin. Martılar üstünü sana boyattı, yerine Amiral'i çizdirdi.",f:["Beşiktaşlı. Duvarları konuşturur.","Balıklı duvarlarının üstünü martılar ona boyatmış.","Amiral'in ilk portresini o çizmiş. Hepsini tek tek silecek."]}};
/* Fatih'te herkes Laf ebesi'nin geçmişinden başka bir parça buluyor */
const IZLAF={kavgaci:["c_marti2","Kapıdaki martı ona \"Bizim Tahsildar\" dedi, selam yolladı."],cansimidi:["c_nabiz2","Yakup Dede onu küçüklüğünden tanıyor. \"Gerisini ona sor\" dedi."],haritaci:["c_kroki2","Krokide on yedi numaranın üstü çizili. Babasının dükkânıymış."],firca:["c_biyik2","Afişlerin altında onun yüzü var: \"Ayın Tahsildarı\"."],elicabuk:["c_fincan2","Nuri Usta'nın rafında onun imzaladığı bir makbuz duruyor."]};

Object.assign(SOZ2,{
 dert:[["metalci","Şimdi anlat."],["lafebesi","Haklılar. Üç yıl önce martılar için kapı kapı haraç topladım. Babamın dükkânına dokunmayacaklardı, öyle dediler."],["metalci","Dokundular mı?"],["lafebesi","Kış bitmeden sıra ona geldi. O gece bıraktım."],["metalci","Ustam \"kırılan şey atılmaz\" derdi."],["lafebesi","Ustan nerede şimdi?"],["metalci","Gitti. Aletleri, borcu, bir de ben kaldık. Atölyede yatıyordum, dün gece onu da aldılar."],["lafebesi","Benimkini ötekilere söyleyecek misin?"],["metalci","Hayır. Onu sen anlatırsın. Yürü, akşama yetişelim."]],
 fgel:[[YD,"Kapıyı ört evladım. Rüzgar değil, martı giriyor."],[NU,"Laf ebesi. Bu sefer yalnız gelmemişsin."],["lafebesi","Bu sefer özür de getirmedim usta. Yardım istemeye geldik."],["kavgaci","Niye herkes sana öyle bakıyor?"],["lafebesi","Nasıl bakıyorlar?"],["metalci","Anlatacak. Değil mi?"],["lafebesi","Anlatacağım. Burada değil."],[YD,"Önce bir şey dinleyin. Dün iki delikanlı kapıdaki martıya sandalyeyle vurdu. Martı sandalyeyi nereden aldıklarını sordu."],["haritaci","Galata'dakiler hızlıydı. Buradakiler..."],[YD,"Buradakiler düşmüyor. Üç yıldır bir tanesini yerde görmedim."]],
 fmarti:[["kavgaci","Üç kere vurdum."],["cansimidi","Elin nasıl?"],["kavgaci","Elim kaybetti. Bir de \"bizim Tahsildar'a selam söyle\" dedi."],["cansimidi","Tahsildar kim?"],["kavgaci","Laf ebesi'ne bakıyordu."]],
 fnabiz:[[YD,"Ne diyor nabzım?"],["cansimidi","Düzenli. Biraz hızlı."],[YD,"O bıyıklı kapıdan girince hızlanır. Elimizde büyüdü sayılır."],["cansimidi","Laf ebesi mi? Ne oldu ona burada?"],[YD,"Gerisini bana sorma evladım. Ona sor."]],
 fkroki:[["haritaci","On yedi numaranın üstünü çizmişler."],[NU,"Ben çizmedim. Sahibi giderken kendi çizdi."],["haritaci","Kimdi sahibi?"],[NU,"Şuradaki bıyıklının babası. İyi adamdı. Hâlâ iyidir, burada değil sadece."]],
 fafis:[["firca","Bu afişlerin altında eski bir tane daha var. \"Ayın Tahsildarı.\""],[YD,"Görmeyin diye üstünü ben kapattım."],["firca","Bu Laf ebesi'nin yüzü."],[YD,"Üç yıl önceki yüzü. Şimdiki daha iyi."]],
 fkutu:[["elicabuk","Fincanın altında bir makbuz vardı. İmza tanıdık."],[NU,"Elin yine hızlı. Bırak onu yerine."],["elicabuk","Laf ebesi mi imzaladı bunu?"],[NU,"Üç yıl önce, şu masada. Kalem de benimdi."]],
 fkilit:[["metalci","On yedi numaranın kilidi duruyor mu usta?"],[NU,"Duruyor. Her ay yağlıyorum."],["metalci","Ekip daha bilmiyor. Anlatmasını bekliyorum."],[NU,"Bekle. Ama çok bekletme."]],
 fizler:[["elicabuk","Ben bir şey soracağım. Çarşıda bir makbuz buldum, imza senin."],["firca","Ben de bir afiş buldum. \"Ayın Tahsildarı\" yazıyor, yüz senin."],["haritaci","Krokide on yedi numaranın üstü çizili. Babanın dükkânıymış."],["kavgaci","Kapıdaki martı sana selam yolladı. \"Bizim\" dedi."],["cansimidi","Yakup Dede \"ona sor\" dedi. Soruyorum."],["lafebesi","... Oturun. Bunu bir kere anlatacağım."]],
 fyat:[["haritaci","Ateş sönüyor."],["lafebesi","Bırakın sönsün. Bu sefer kimse bekçilik yapmasın."]]
});
/* Ekip sobada birbirini tanırken Kavgacı da onları Arda'ya anlatıyor */
SOZ2.kekip=[[{kim:"arda2"},"Camdaki onlar mıydı?"],["kavgaci","Onlardı. Biri hiç susmaz, biri hiç konuşmaz. İkisine de güvenirim."],[{kim:"arda2"},"Ne zamandır tanışıyorsunuz?"],["kavgaci","Dün akşamdan beri."],[{kim:"arda2"},"Bir gün mü?"],["kavgaci","Uzun bir gündü. Kaşımı sardılar. Kimse benden bir şey istemedi."]];
SOZ2.harac3=[...SOZ2.harac3,["elicabuk","Babanı tanıyorum. Küçükken dükkânınızdan sargı çalmıştım, bir kargaya lazımdı."],["cansimidi","Demek sendin. Babam sana \"kuş bakan çocuk\" derdi."]];
/* Kavgacı dönünce herkes soruyor */
SOZ2.k1=[...SOZ2.k1.slice(0,3),["cansimidi","Sana orada bir şey yaptılar mı?"],["kavgaci","Bana yapmadılar. Bir isim gördüm. Kadir."],["haritaci","Kim o?"],["kavgaci","Kadıköy'den arkadaşım. Haydarpaşa'da taş taşıtıyorlar. Gece vardiyasında."],["metalci","Onu da alırız."],["kavgaci","Alacağız. Sırası var."],...SOZ2.k1.slice(3)];

/* ---------- Laf ebesi anlattıktan sonra: herkes kendi cümlesini seçer ---------- */
const TEPKI={
 kavgaci:["Ben olsam ben de saklardım. Ama bir daha saklama.","Kızgınım. Yarın geçer.","Tamam. Kalk. Yanımda yürü."],
 metalci:["Ben çarşıda öğrenmiştim. Anlatmanı bekledim.","Kırılan şey atılmaz. Ustam öyle derdi.","On yedi numaranın kilidini ben açarım, ne zaman istersen."],
 cansimidi:["Annenle baban iyiler mi şimdi?","Bunu üç yıl tek başına mı taşıdın?","Elin titriyor. Ver bakayım."],
 haritaci:["Ben de yanlış kişilere yol tarif ettim. Seni anlıyorum.","Kaçabilirdin. Kalmışsın.","On yedi numarayı haritaya geri yazıyorum."],
 elicabuk:["Ben de çok şey aldım. Ama hiç isim yazmadım.","Makbuz bende. Yakmak istersen ateş de bulurum.","Gördüm, sormadım. Sen söyle diye."],
 firca:["Ben Amiral'in burnunu çizdim. Kimseye taş atamam.","O afişi yırttım. Yenisini ben çizerim.","Bunu duvara yazmayız. Aramızda kalır."],
 lafebesi:["Bir daha saklamam.","Kızan varsa haklı.","Bu kadar sessiz kalmanız beni korkutuyor."]};
const TEPKIB=["Başını salladı.","Bir şey demedi. Dinledi.","Hafifçe güldü."];
for(const r in TEPKI)MINI["tepki_"+r]=lafYap(r==="lafebesi"?"Ekip":"Laf ebesi",r==="lafebesi"?"cansimidi":"lafebesi",[{a:r==="lafebesi"?"Anlattın. Kimse kıpırdamadı. Son bir şey söyle.":"Anlattı ve sustu. İlk defa susuyor. Sen ne diyeceksin?",s:TEPKI[r].map((w,i)=>[w,1,r==="lafebesi"?"Herkes sana baktı.":TEPKIB[i]])}]);

/* ---------- Yan yana gelince: S soran, C cevap veren. A sobada, B ateşin başında ---------- */
const SOHB={A:{
 metalci:[["S","Atölyede tek başına mı yaşıyordun?"],["C","Ustam gittiğinden beri. Yatağım tezgahın altındaydı. Sıcak oluyor."],["S","Martılar ne istiyordu senden?"],["C","Her tamirin yarısını. Bir çaydanlık kulpunun bile yarısını istediler. Kestim, verdim."]],
 cansimidi:[["S","Annen nerede?"],["C","Karşıda, Üsküdar'da. Onun da eczanesi var, onun da vergi memuru."],["S","Görüşebiliyor musunuz?"],["C","Her gece dokuzda ışığı iki kere yakıp söndürüyor. Ben de. O kadar konuşuyoruz."]],
 haritaci:[["S","Yolları kimden öğrendin?"],["C","Annemden. Şehir plancısı. Bana masal yerine sokak anlatırdı. \"Bir varmış, bir çıkmaz varmış.\""],["S","Şimdi nerede?"],["C","Martılar aldı. Biri bana yol sormuştu, tarif ettim. O yoldan geldiler."]],
 lafebesi:[["S","Sen hiç susmaz mısın?"],["C","Susunca insanlar soru soruyor."],["S","Çarşıda sana neden bağırdılar?"],["C","İşte bu soruyu. Fatih'e gidersek bir daha sor. O zaman kaçmam."]],
 elicabuk:[["S","Kapı açmayı kimden öğrendin?"],["C","Bir kargadan. Penceremden giriyordu, kanadını sarmıştım. Nasıl girdiğini merak ettim."],["S","Ailen var mı?"],["C","Çatıda çok akrabam var. Hepsi siyah giyiyor."]],
 firca:[["S","Senin resimlerin nerede?"],["C","Beşiktaş'ta. Üstlerinde Amiral'in burnu var. Kendi elimle boyadım, başımda üç martı duruyordu."],["S","Hepsi gitti mi?"],["C","Altında duruyorlar. Duvar unutmaz."]]},
 B:{
 kavgaci:[["S","Kadir'i nereden tanıyorsun?"],["C","Ekmeğimizi bölerdik. Büyük parçayı hep bana verirdi."],["S","Onu nasıl aldılar?"],["C","Haydarpaşa'ya geldikleri gün hepimizi dövdüler. Ben kaçtım, o kaçamadı. O günden beri önden yürüyorum."]],
 metalci:[["S","O çekici hiç bırakmıyorsun."],["C","Rüstem Usta'nın. Örsünü de borcuna karşılık bırakmış. Bana \"sattım\" demişti."],["S","Neden yalan söylemiş?"],["C","Üzülmeyeyim diye. Üsküdar'a gidince kepengini açacağım. Bir ucundan tutarsanız daha çabuk açılır."]],
 cansimidi:[["S","Neden herkesi sen sarıyorsun?"],["C","Dokuz yaşındaydım. Kapıya yaralı bir adam geldi, babam yoktu. Ne yapacağımı bilemedim."],["S","Ne yaptın?"],["C","Bir saat elini tuttum. Yaşadı. Ama bir daha elim boş kalmasın dedim."]],
 haritaci:[["S","Annen hâlâ plan çiziyor mu?"],["C","Amiral'in baş mimarı yaptılar. Çizgilerini tanıyorum."],["S","Onlara mı çalışıyor yani?"],["C","Her planında bir yanlış var. Menteşe ters, merdiven bir basamak eksik. Bence bize çalışıyor."]],
 lafebesi:[["S","Annenlerle konuşuyor musun?"],["C","Ayda bir mektup. Ben üç sayfa yazıyorum, annem bir sayfa. Babam altına sadece bir sayı yazıyor."],["S","Ne sayısı?"],["C","On yedi."]],
 elicabuk:[["S","Bilge Karga seni nereden tanıyor?"],["C","Bilmiyorum. Ben onu tanımıyorum, o beni tanıyor. Kötü bir his."],["S","Hiç mi bir şey hatırlamıyorsun?"],["C","Küçükken her gece pencereme su koyardım. Sabah bardak boş olurdu. Kimin içtiğini hiç görmedim."]],
 firca:[["S","Amiral'in portrelerini sen mi çizdin?"],["C","İlkini ben çizdim. Sonrakileri benim çizgimle başkaları."],["S","Nasıl bir his?"],["C","Kendi sesinle başkasının bağırması gibi. Beşiktaş'a gidince hepsini tek tek sileceğim."]]}};
/* Aralarında zaten bir bağ olanlar başka konuşur */
const SOHO={"A:cansimidi>elicabuk":[["S","Babam bana uğurlu bir düğme verdi. Siyah, dört delikli."],["C","... O benim düğmem."],["S","Nasıl senin?"],["C","Sizden sargı çalmıştım. Ertesi gün kapıya onu bıraktım. Ödeşelim diye."]],
 "A:elicabuk>cansimidi":[["S","Baban beni tanıdı. Kızmadı bile."],["C","Babam kızmaz, sayar. Kaç sargı gitmiş, kaç kişi iyileşmiş."],["S","Annen de mi öyle?"],["C","Annem Üsküdar'da. Her gece dokuzda ışığı iki kere yakıp söndürüyor. Ben de. O kadar konuşuyoruz."]],
 "B:firca>haritaci":[["S","Annen Amiral'e de duvar çizdi mi hiç?"],["C","Bütün karargahları o çiziyor. Ama her planında bir yanlış var."],["S","Ben de Amiral'in portresinde bir kaşı eksik bıraktım."],["C","O zaman ikiniz iyi anlaşırsınız."]],
 "B:haritaci>firca":[["S","Balıklı duvarı silince altından ne çıkacak?"],["C","Balıklar. Üstünde de benim çizdiğim ilk Amiral. Ondan daha çok utanıyorum."],["S","Silerken yanında olabilir miyim?"],["C","Fırça iki tane zaten."]],
 "B:lafebesi>metalci":[["S","Kimseye söylemedin. Neden?"],["C","Ustam bana örsünü \"sattım\" demişti. Meğer borcuna bırakmış. Kim neyi neden saklar, bilirim."],["S","Ona kızdın mı?"],["C","Hayır. Üsküdar'da kepengini açacağım. Sen de gel, konuşursun, ben çalışırım."]]};
Object.assign(SLAYT,{flaf:[
 ["p2-laf1",["\"Çarşıda büyüdüm. On yedi numara babamın dükkânıydı.\"","\"On yaşında pazarlık yapıyordum. Kimse bana hayır diyemezdi.\""],[.2,.5,.8,.5]],
 ["p2-laf2",["\"Bir gün bir martı geldi. 'Sende yetenek var' dedi. 'Hayır dersen dükkânı kapatırız' dedi.\"","\"İkisini aynı cümlede söyledi. Ben ilk yarısını duydum.\""],[.8,.5,.2,.5]],
 ["p2-laf3",["\"Bir kış kapı kapı haraç topladım. Kapıyı bana açıyorlardı. Çarşının çocuğuydum ben.\""],[.1,.5,.9,.5]],
 ["p2-laf4",["\"Sonra listede on yedi numarayı gördüm. Babam bir şey demedi. Anahtarı önüme koydu.\"","\"O gece bıraktım. Annemle babam şehirden gitti. Ben kaldım. Özür dileyecek biri kalsın diye.\""],[.5,.3,.5,.7]]]});
for(const i of [1,2,3,4])YDK["p2-laf"+i]="carsi";
/* Çarşıdaki işlerin ardına eklenen küçük keşifler */
{const ek=(r,sonra,A)=>{const L=IST[r],i=L.findIndex(a=>a.id===sonra);L.splice(i+1,0,{ph:"fcarsi",...A});};
 ek("haritaci","c_kroki",{id:"c_kroki2",q:"KROKİDEKİ ÇİZİĞİ SOR",a:"Bir dükkânın üstü karalanmış",yer:[["carsi",510,506]],t:"NURİ USTA'YA GÖSTER",soh:"fkroki"});
 ek("firca","c_biyik",{id:"c_biyik2",q:"ALTTAKİ AFİŞE BAK",a:"Kâğıdın altından eski bir yüz görünüyor",yer:[["carsi",888,442]],t:"KÖŞESİNİ KALDIR",soh:"fafis"});
 ek("elicabuk","c_fincan",{id:"c_fincan2",q:"FİNCANIN ALTINA BAK",a:"Rafta bir kâğıt kaldı",yer:[["carsi",506,426]],t:"KÂĞIDI ÇEK",soh:"fkutu"});
 ek("metalci","c_levye",{id:"c_kilit",q:"NURİ USTA'YLA KONUŞ",a:"Aklında on yedi numara var",yer:[["carsi",510,506]],t:"SOR",soh:"fkilit"});}
