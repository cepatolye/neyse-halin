// Yarı yapay zekâ kahve falı: fincanı yapay zekâ tarar (tek istek), falı falcının kendi parçaları tarama raporuna göre dizer.
// Tasarruf modunda kotayı yarıya indirir; fal yazdırma düşerse de yedek olur. Kullanılan parça kimlikleri sadece telefonda tutulur.

// ---------------------------------------------------------------- ortak sembol anlamları (falcıdan bağımsız, ikinci tekil)
const ANLAM = {
  kuş: ["Kuş haberdir; beklediğin bir cevap yolda.", "Kuş görünen fincana söz girer; bir telefon, bir mesaj seni arıyor."],
  balık: ["Balık kısmettir, bereket getirir; eline geçecek bir para ya da fırsat var.", "Balık nerede çıksa hayırlıdır; rızkın açılıyor, eli boş dönmezsin."],
  at: ["At murattır; uzun zamandır istediğin bir şeye doğru yol alıyorsun.", "At çıkan fincanda iş yürür; bekleyip duran bir mesele hız kazanıyor."],
  deve: ["Deve zahmetli ama sağlam kısmettir; yorulursun ama eline geçen kalıcı olur.", "Deve uzun yolu da söyler; bir yer değiştirme, bir taşınma lafı var."],
  fil: ["Fil güçtür; arkanda duran, sözü geçen birinin desteği var.", "Fil çıktıysa sırtını dayayacağın biri var; tek başına değilsin."],
  aslan: ["Aslan itibardır; birilerinin gözünde değerin artıyor.", "Aslan güçlü bir koruyucudur; seni kollayan biri var."],
  köpek: ["Köpek sadık dosttur; zor anda yanında duracak biri var.", "Köpek vefadır; eskiden tanıdığın biri arkanı kolluyor."],
  kedi: ["Kedi ev içinde bir nazlanmaya işarettir; kimseyi suçlama, sadece gözünü açık tut.", "Kedi sezgidir; içinden gelen sese kulak ver, yanılmazsın."],
  yılan: ["Yılan kıskançlıktır; ama temkinli durursan o niyet sana erişmeden dağılır.", "Yılan gizli bir engeldir; acele etmezsen kendiliğinden açığa çıkar, sen zarar görmezsin."],
  akrep: ["Akrep bir kıskançlığın işaretidir; sen sözünü tartıp konuşursan iğnesi sana değmez.", "Akrep temkin ister; çevrende sırrını vermeyeceğin biri var, o kadar."],
  örümcek: ["Örümcek ağ kurmaktır; sabırla ördüğün bir iş yavaş yavaş tutuyor.", "Örümcek biriken paradır derler; azar azar ama eksilmeden."],
  tavşan: ["Tavşan çabuk gelen fırsattır; düşünmeye çok vakit yok, kaçırma.", "Tavşan kısa ama tatlı bir sevinçtir."],
  kaplumbağa: ["Kaplumbağa yavaş ama emin ilerlemedir; acele etme, yol seni götürüyor.", "Kaplumbağa ev demektir derler; sağlam, ağır ama senin olan bir yuva."],
  kelebek: ["Kelebek hafiflemedir; üstündeki bir ağırlık kalkıyor, için ferahlıyor.", "Kelebek kısa bir sevinçtir; tadını çıkar."],
  güvercin: ["Güvercin barıştır; küs olduğun biriyle aranın düzelmesine bir yol var.", "Güvercin güzel sözdür; gönlünü yumuşatacak bir konuşma var."],
  kartal: ["Kartal yükseliştir; işinde ya da çevrende bir basamak yukarı çıkıyorsun.", "Kartal mevki demektir; emeğin görülüyor."],
  baykuş: ["Baykuş bir uyarıdır; laf taşıyanlara kulak asma, kendi bildiğini dinle.", "Baykuş bilgeliktir de; bu işte senin aklın herkesinkinden önde."],
  anahtar: ["Anahtar çözülen düğümdür; kilitli kalmış bir işin anahtarı eline geçiyor.", "Anahtar mal mülk de demektir; bir ev, bir hak meselesi çözülmeye bakıyor."],
  yüzük: ["Yüzük sözdür, bağdır; verilmiş ya da verilecek bir söz var.", "Yüzük çıkan fincanda bir bağ kuruluyor; gönül de olabilir, ortaklık da."],
  taç: ["Taç itibardır; emeğinin karşılığını görüp başının göğe ereceği bir iş var.", "Taç onurlanmaktır; birileri seni el üstünde tutuyor."],
  bayrak: ["Bayrak resmî iştir; bir daireden, bir kurumdan beklediğin cevap lehine dönüyor.", "Bayrak kazanılan iştir; uğraştığın bir meselede sen öne çıkıyorsun."],
  zarf: ["Zarf evraktır; imza, yazı, bir belge seni bekliyor.", "Zarf bir yazı demektir; resmî bir kâğıt işinde gönlün rahat olsun."],
  makas: ["Makas ayrılık der ama iyi yüzü de var: sana yaramayanı kesip atacaksın.", "Makas bir dargınlıktır; ama kesilen şey zaten seni yoruyordu."],
  bıçak: ["Bıçak keskin bir karardır; uzun zamandır ertelediğin bir şeyi kesip atma vakti.", "Bıçak çekişmedir; ama sen sözünü yumuşak tutarsan kesmez."],
  nal: ["Nal uğurdur; bereketli bir dönem, eline geçen artar.", "Nal çıkan fincan şanslı fincandır; başladığın iş tutar."],
  çapa: ["Çapa yerleşmektir; savrulup durduğun bir işte ayağın yere basıyor.", "Çapa sağlam dayanaktır; güvendiğin şey seni bırakmaz."],
  terazi: ["Terazi haktır; bir karar tartılıyor, hakkın yerini bulmaya bakıyor.", "Terazi dengedir; iki şey arasında ölçüyü bulacaksın."],
  mum: ["Mum umuttur; söndü sandığın bir iş için ışık hâlâ yanıyor.", "Mum dilektir; tuttuğun dilek yanıp duruyor, sönmemiş."],
  araba: ["Araba yoldur, harekettir; bir gidiş geliş, yer değiştirme var.", "Araba işin hızlandığını söyler; duran şey yürüyor."],
  gemi: ["Gemi uzak yerden gelen kısmettir; ağır ama sağlam geliyor.", "Gemi büyük iştir; geç de olsa limana yanaşıyor."],
  uçak: ["Uçak hızlı yoldur; bir seyahat ya da ani bir değişiklik var.", "Uçak yükselen bir iştir; beklemediğin kadar çabuk ilerliyor."],
  bavul: ["Bavul yolculuktur; bir gidiş ya da taşınma lafı açılıyor.", "Bavul toparlanmaktır; dağınık işlerini derleyip yola çıkıyorsun."],
  merdiven: ["Merdiven basamak basamak yükseliştir; adım adım ilerliyorsun.", "Merdiven emekle çıkılan yoldur; her basamak bir öncekinden kolay."],
  köprü: ["Köprü iki yakayı birleştirir; arası açık iki şeyi bağlayan sen olacaksın.", "Köprü geçiştir; zor bir dönemin öbür yakasına geçiyorsun."],
  zincir: ["Zincir bağdır; biri sana bağlı, sen de ona; bu bağın kıymetini bil.", "Zincir birbirini getiren işlerdir; biri bitince öbürü sırayla gelir."],
  ağaç: ["Ağaç köktür, sağlamlıktır; ailen, evin arkanda duruyor.", "Ağaç büyümektir; diktiğin şey yavaş ama sağlam boy atıyor."],
  çiçek: ["Çiçek sevinçtir; gönlünü açacak güzel bir şey var.", "Çiçek iltifattır; birinin gözünde güzel duruyorsun."],
  kalp: ["Kalp gönül işidir; birinin aklı sende, sen de bunu seziyorsun.", "Kalp sevgidir; gönlünün olduğu yerde bir sıcaklık var."],
  dağ: ["Dağ aşılacak bir engeldir; zahmetli ama tepeye çıkınca ferahlarsın.", "Dağ büyük bir hedeftir; gözüne kestirdiğin şey yüksek ama yolu var."],
  ev: ["Ev hanedir; evinle, yuvanla ilgili bir düzenleme, bir yenilik var.", "Ev yerleşmektir; kafanda kurduğun düzen bir yere oturuyor."],
  kapı: ["Kapı yeni bir başlangıçtır; tıkalı sandığın bir yol var, öyle değil.", "Kapı bir girişin işaretidir; yeni bir çevreye, yeni bir işe adım atıyorsun."],
  insan: ["İnsan şekli hayatına giren biridir; onun sözü bu fincanda ağır basıyor.", "İnsan şekli bir kişiyi gösterir; aklından çıkmayan biri var, o da seni düşünüyor."],
  göz: ["Göz nazardır; ama bu fincanda koruyucu duruyor, sana değmez.", "Göz dikkat demektir; seni izleyen, örnek alan biri var."],
  el: ["El yardımdır; uzanan bir el var, geri çevirme.", "El bir destektir; işini kolaylaştıracak biri çıkıyor."],
  ay: ["Hilal yeni bir dönemdir; kapanan bir sayfanın ardından taze bir başlangıç.", "Ay çıkan fincanda gönül aydınlanır; karanlık sandığın yer ışıklanıyor."],
  yıldız: ["Yıldız talihtir; parlak bir talih işareti, dileğine yakın.", "Yıldız dilektir; gönlünden geçen şey yolunu buluyor."],
  güneş: ["Güneş aydınlıktır; içini karartan bir mesele aydınlanıyor.", "Güneş başarıdır; emeğinin üstüne ışık vuruyor."],
  şemsiye: ["Şemsiye korunmadır; bir sıkıntının arasından sen ıslanmadan çıkarsın.", "Şemsiye koruyan biridir; başına bir şey gelmesin diye uğraşan var."],
  bulut: ["Bulut geçici kasvettir; durup duruyor ama yerinde kalmaz.", "Bulut kafa karışıklığıdır; biraz bekle, dağılır."]
};
// Taramanın serbest metnindeki şekil adı -> anlam anahtarı (ilk eşleşen)
const ESANLAM = [["kuş", /kuş|kanat/], ["balık", /balık/], ["at", /(?<!\p{L})at(?:[ıi]|lı)?(?!\p{L})/u], ["deve", /deve/], ["fil", /(?<!\p{L})fil(?!\p{L})/u],
  ["aslan", /aslan/], ["köpek", /köpek/], ["kedi", /kedi/], ["yılan", /yılan/], ["akrep", /akrep/], ["örümcek", /örümcek/], ["tavşan", /tavşan/],
  ["kaplumbağa", /kaplumbağa/], ["kelebek", /kelebek/], ["güvercin", /güvercin/], ["kartal", /kartal/], ["baykuş", /baykuş/], ["anahtar", /anahtar/],
  ["yüzük", /yüzük/], ["taç", /(?<!\p{L})taç/u], ["bayrak", /bayrak/], ["zarf", /zarf|mektup/], ["makas", /makas/], ["bıçak", /bıçak|kılıç|hançer/],
  ["nal", /(?<!\p{L})nal(?!\p{L})/u], ["çapa", /çapa/], ["terazi", /terazi/], ["mum", /(?<!\p{L})mum/u], ["araba", /araba|otomobil/], ["gemi", /gemi|kayık|tekne|sandal/],
  ["uçak", /uçak/], ["bavul", /bavul|valiz/], ["merdiven", /merdiven/], ["köprü", /köprü/], ["zincir", /zincir/], ["ağaç", /ağaç|fidan|dal(?!\p{L})/u],
  ["çiçek", /çiçek|gül(?!\p{L})|lale|papatya/u], ["kalp", /kalp/], ["dağ", /(?<!\p{L})dağ(?!ın|ıl)|tepe/u], ["ev", /(?<!\p{L})ev(?!\p{L})|çatı/u], ["kapı", /kapı/],
  ["insan", /insan|kadın|adam|figür|silüet|kişi|yüz(?!ük)/u], ["göz", /(?<!\p{L})göz/u], ["el", /(?<!\p{L})el(?!\p{L})|avuç/u], ["ay", /hilal|(?<!\p{L})ay(?!\p{L})/u],
  ["yıldız", /yıldız/], ["güneş", /güneş/], ["şemsiye", /şemsiye/], ["bulut", /bulut/]];
const SADECE_NET = new Set(["kuş", "balık", "göz", "kalp"]);

// ---------------------------------------------------------------- falcı parçaları
// {yer} gündelik yer ("sapın yanında"), {Yer} cümle başında; {sekil} şeklin adı; {anlam} sembol anlamı
const P = {
  fatos: {
    acilis: {
      koyu: ["Aman, fincan kalabalık! Telve oturmuş, her duvarda bir laf var. Bak şimdi ne diyeceğim.",
        "Ay bu fincan konuşkan çıktı valla. Koyu koyu dolmuş ama içinde aydınlık yerler de var, sırayla gidelim.",
        "Fincanı çevirince bir baktım, telve tutmuş; ev kahvesi gibi koyu. Koyu fincan dolu gündem demek, dinle bakalım."],
      acik: ["Ay ne güzel, fincan ferah! Telve ince ince dağılmış, aydınlık bir fincan bu. Bak şimdi ne diyeceğim.",
        "Fincanın havası açık valla, için rahat olsun. İnce telveli fincan dileğe yol verir, sırayla bakalım.",
        "Şöyle bir çevirdim, aydınlık bir fincan çıktı. Az telve, çok söz; dinle bakalım."],
      karisik: ["Hah, fincan karışık; bir yanı koyu, bir yanı aydınlık. Tam pazar yeri gibi, her tezgâhta başka bir laf var.",
        "Fincana baktım; ne çok koyu ne çok açık, orta karar bir fincan. Orta karar fincan işini düzene sokan fincandır, dinle.",
        "Bak şimdi, fincanda hem dolu hem boş yerler var. Sırayla, ağzından dibe doğru gidelim."]
    },
    doku: {
      koyu: ["{Yer} telve koyu koyu toplanmış. Koyu yer dolu gündemdir; şu sıralar aklını meşgul eden, bitmeyen bir iş var. Ama koyuyu ben hep \"şimdilik\" diye okurum, kalıcı değil.",
        "{Yer} bir yığın var, tencerenin dibi tutmuş gibi. Biriktirdiğin bir mesele bu; konuşmadıkça ağırlaşıyor. Bir kere açtın mı hafifler.",
        "Şuraya bak, {yer} telve kalınlaşmış. Ağır bir gündem bu, belki bir hesap, belki bir kırgınlık. Yükü tek başına çekme; birine anlattığın gün dağılıyor."],
      akinti: ["{Yer} ince ince akıntılar var, su yolu gibi. Akıntı hareket demek; durgun sandığın bir iş kıpırdamaya başlamış.",
        "{Yer} telve süzülmüş, ince çizgiler bırakmış. Bunlar yol izidir; bir gidiş geliş, bir koşturma var hayatında.",
        "Bak, {yer} incecik izler uzanıyor. İz nereye giderse iş oraya gider; seninki yerinde saymıyor, yürüyor."],
      kanal: ["{Yer} telvenin arasından beyaz bir yol açılmış, tertemiz. Beyaz yol ferahlıktır; tıkalı sandığın bir işin önü açık.",
        "Şuraya bak, {yer} beyaz bir damar geçiyor. Fincanda beyaz kanal yol demektir; sıkıştığın yerden bir çıkış var.",
        "{Yer} koyunun içinden beyaz bir şerit kıvrılıyor. Pazarda kalabalığın arasından yol bulmak gibi; sen de buluyorsun, hem de kolay."],
      benek: ["{Yer} serpme serpme benekler var, susam gibi. Benek ufak paradır, küçük küçük kısmet; birikince hatırı sayılır.",
        "{Yer} irili ufaklı taneler dağılmış. Bunlar küçük sürprizlerdir; beklemediğin yerden ufak bir sevinç var.",
        "Bak, {yer} nokta nokta telve tutmuş. Ufak ufak işler bunlar; tek tek bakınca küçük, toplayınca seni rahatlatıyor."],
      bos: ["{Yer} bembeyaz bir boşluk var, temiz çarşaf gibi. Boş beyaz yer ferahlıktır; o tarafta için rahat.",
        "{Yer} telve hiç tutmamış, aydınlık kalmış. Aydınlık yer dertsiz yerdir; orada seni yoran bir şey yok.",
        "Şuraya bak, {yer} açık açık duruyor. Bu ferahlık senin; uzun zamandır ilk defa rahatladığın bir alan var."],
      halka: ["{Yer} telve halka yapmış, yüzük gibi dönüyor. Halka sözdür, bağdır; verilmiş bir söz yerini bulmaya bakıyor.",
        "{Yer} bir çember dolanmış. Çevrende seni saran bir kalabalık var; ama halkanın bir yeri açık, sıkışmışlık yok.",
        "Bak, {yer} yuvarlak bir iz var. Halka gördüm mü aklıma söz gelir; birine verdiğin ya da senden beklenen bir söz var."],
      sis: ["{Yer} telve sis gibi dağılmış, buğulu cam gibi. Henüz netleşmemiş bir iş bu; acele etme, kendiliğinden berraklaşıyor.",
        "{Yer} her şey puslu, şekil vermiyor. Karar veremediğin bir mesele var; biraz bekle, sis kalkar.",
        "Şuraya bak, {yer} telve serpilmiş ama toplanmamış. Dağınık bir gündem; önce birini bitir, sonra öbürüne geç."],
      karisik: ["{Yer} biraz koyu biraz açık, alacalı bir doku var. İyisiyle kötüsüyle karışık bir dönem bu; ama terazi iyiye ağır basıyor.",
        "{Yer} telve ne yığılmış ne dağılmış, orta karar durmuş. Bu iş ne seni üzer ne sevindirir; sessizce yoluna girer.",
        "Bak, {yer} hareketli bir doku var. Hareketli yer hareketli gündem demek; evden dışarıya bir koşturma."],
      aralik: ["{Yer} koyu telvenin arasında beyaz boşluklar açılmış, dantel gibi. Dert var ama arasından aydınlık sızıyor; bu işin çaresi kendi içinde.",
        "Şuraya bak, {yer} telve kalın ama arası delik deşik, beyaz yerler görünüyor. Sıkıştığın bir mesele bu; ama nefes alacak yerin hep var.",
        "{Yer} koyuyla beyaz iç içe geçmiş. Bir yanda dert, bir yanda ferahlık; hangisine bakarsan o büyüyor, sen aydınlığa bak."],
      dalga: ["{Yer} telvenin kenarı dalga dalga olmuş, deniz kıyısı gibi. İnişli çıkışlı bir dönem bu; bir gün keyifli, bir gün durgun, ama dalga hep kıyıya vurur.",
        "{Yer} kıvrım kıvrım bir iz var. Kıvrımlı yol uzun ama varır; düz gitmeyen bir işin sonunda yine istediğin yere çıkıyorsun.",
        "Bak, {yer} telve dalgalanmış. Gönlün de böyle şu sıralar, gelgitli; telaşlanma, durulur."],
      leke: ["{Yer} küçük koyu bir leke var. Küçük leke küçük dert demek; büyütme, bir telefonla, bir sözle hallolacak bir iş.",
        "{Yer} ufacık bir leke duruyor. Aklının bir köşesinde kalmış ufak bir mesele; bir çay içimi konuşmayla biter.",
        "Şuraya bak, {yer} tek bir leke var, çevresi temiz. Tek başına duran dert yayılmaz; kendi yerinde kalıyor, sana değmiyor."]
    },
    toparla: {
      karma: ["Toparlarsam: fincanında ağır bir yer var ama yanında hep bir aydınlık açılmış. Yani dert var, çaresi de yanında.",
        "Şimdi hepsini bir araya koyunca, fincan ne kara ne ak; yükün var ama yolun da var, ikisi yan yana yürüyor."],
      agir: ["Toparlarsam: fincan dolu ama tıkalı değil. Yükü paylaştıkça hafifliyor, sen de tek başına taşıma.",
        "Hepsini bir araya koyunca, kalabalık bir fincan bu; ama kalabalık fincan bereketsiz olmaz, sırayla açılıyor."],
      ferah: ["Toparlarsam: fincanın derdi az, yolu çok. Böyle fincana ben gönül rahatlığıyla bakarım.",
        "Hepsini bir araya koyunca, fincan güler yüzlü; ağır bir şey görmedim, sen de kendini yorma."]
    },
    yeranlam: {
      sap: ["Sap tarafı senin evin, kendindir; demek ki bu senin hanende, yakınında.", "Sapa yakın olan sana yakındır; bu iş evinle, kendinle ilgili."],
      karsi: ["Karşı duvar dışarısıdır; bu iş evin dışında, iş yerinde ya da çevrende.", "Sapın karşısı elalemdir; yani bu, dışarıdan gelen bir şey."],
      sag: ["Sağ taraf açılan, gelen taraftır; o yüzden buna iyi gözle bakıyorum.", "Sağa düşen hayra yorulur, bunu da öyle oku."],
      sol: ["Sol taraf geride bıraktığın taraftır; yani bu iş arkanda kalıyor.", "Sol yan gidendir; elinden çıkan, uzaklaşan bir şey bu."],
      agiz: ["Ağız kenarı yakın çevrendir; komşu, arkadaş, her gün gördüğün yüzler.", "Kenara yakın olan göz önündedir; çevrende herkes bunu görüyor."],
      dip: ["Dip gönlün içidir; kimseye söylemediğin taraf.", "Dibe oturan şey içine oturmuştur; dışarıdan belli etmiyorsun."],
      orta: ["Duvarın ortası günlük hayatındır; işin, gücün, koşturman.", "Orta yer ortadaki meseledir; ne çok yakın ne çok uzak."]
    },
    sekil: ["Ay şuraya bak, {yer} bir {sekil} çıkmış, valla net! {anlam}", "{Yer} bir {sekil} var, gördüğün an seçiliyor. {anlam}",
      "Dur dur, bir şey daha var: {yer} apaçık bir {sekil}. {anlam}", "{Yer} telve {sekil} şeklini almış, el yapımı gibi. {anlam}"],
    belirsiz: ["{Yer} şöyle yan bakınca bir {sekil} andırıyor. Tam net değil ama haberin olsun: {anlam}",
      "{Yer} bir leke var, {sekil} andırıyor. {anlam} Ama henüz silik; iş daha olgunlaşıyor.",
      "Bak, {yer} {sekil} gibi bir iz var, belli belirsiz. Silik şekil henüz kesinleşmemiş iştir. {anlam}"],
    zaman: {
      agiz: ["Ağza yakın olduğuna göre bu günlerin işi.", "Kenarda durduğu için uzak değil, eli kulağında.", "Kenara bu kadar yakınsa önümüzdeki günlerde kulağına gelir."],
      orta: ["Duvarın ortasında olduğu için önümüzdeki aylara uzanan bir iş.", "Ortada durduğuna göre hemen değil ama çok da uzak değil.", "Orta yer yakın aylardır; acele etme, sırası geliyor."],
      dip: ["Dipte olduğu için kökü eskiye uzanıyor; çoktandır içinde taşıdığın bir şey.", "Dip geçmiştir; bu iş yeni değil, eskiden kalma.", "Dibe çökmüş; demek ki geride kaldığını sandığın bir mesele."]
    },
    yon: {
      agiza: ["Üstelik ağza doğru uzanıyor; bu iş sana yaklaşıyor.", "İz yukarı, ağza doğru gidiyor; gelen bir şey bu."],
      dibe: ["Ucu dibe iniyor; demek ki bu iş biraz gecikiyor, sabır.", "Aşağı doğru iniyor; aceleye gelmeyecek bir iş."],
      sapa: ["Bir de sapa doğru dönmüş; eve, sana gelen bir şey.", "Yönü sapa doğru; senin tarafına, evine geliyor."]
    },
    bag: ["Şimdi bak, bu iki işaret birbirine değiyor. Demek ki biri öbürünü getiriyor; birini hallettin mi öbürü de yoluna giriyor.",
      "Şuradaki iz ile öbür taraftaki arasında ince bir yol var. İki iş birbirine bağlı; tek tek uğraşma, ikisini birlikte düşün.",
      "Bu işaretler aynı ipe dizilmiş gibi. Bir düğümü çözünce hepsi gevşiyor."],
    gecis: ["Gelelim öbür tarafa.", "Dur, bitmedi.", "Şimdi biraz aşağı inelim.", "Bir de şuraya bakalım."],
    tabak: {
      halka: ["Tabağa gelince, tabakta bir halka var. Tabak dilektir; halka dileğin tuttuğunu söyler, fincanı da doğruluyor.", "Tabakta yuvarlak bir iz kalmış; söz verilmiş, dilek yolunu bulmuş."],
      koyu: ["Tabakta telve toplanmış. Tabağa yük atılmış demektir; fincandaki ağırlığın bir kısmı oraya dökülmüş, hafifliyorsun.", "Tabağa koyu bir kalıp düşmüş; içindeki sıkıntıyı döküp atıyorsun."],
      akinti: ["Tabağa telve akmış, su yolu gibi. Tabağa akan bereket eve girer; fincanın iyi tarafını tabak da doğruluyor.", "Tabakta ince akıntılar var; evine bereket yürüyor."],
      bos: ["Tabak tertemiz kalmış. Temiz tabak açık dilektir; gönlünden geçenin önünde engel yok.", "Tabakta bir şey kalmamış; dileğin hafif, önü açık."],
      genel: ["Tabak da fincanla aynı şeyi söylüyor; hanende bereket eksik olmaz.", "Tabağa baktım; hanen sakin, için rahat olsun."]
    },
    niyet: {
      ask: ["Niyetine gelince, gönül işi bu, fincan da gönle bakıyor. Acele etme; sen bir adım atınca karşı taraf da atacak gibi duruyor.",
        "Niyetin gönülle ilgili. Fincandaki aydınlık yerler senden yana; ama söylemek istediğini içinde tutma.",
        "Gönül işine bakarsan, fincanın sıcak. Ağzından yel alsın, bu işin tatlı bir yanı var."],
      is: ["İş niyetine gelince, fincan seni yerinde saydırmıyor; emeğinin karşılığı geliyor, yeter ki geri durma.",
        "Niyetin işle ilgili. Fincandaki yol izleri işinin yürüdüğünü söylüyor; bir görüşmede ağzından çıkan söz önemli.",
        "İşine bakarsan, fincan hareketli. Hareket iyidir; durgun iş bereket getirmez."],
      para: ["Para niyetine gelince, fincanda bereket var; ama azar azar geliyor, savurma.",
        "Niyetin parayla ilgili. Fincan bolluk demiyor ama darlık da demiyor; eline geçeni toplarsan sıkışmazsın.",
        "Paraya bakarsan, bir alacak verecek meselesi çözülmeye bakıyor; sen hesabını sağlam tut."],
      ev: ["Ev niyetine gelince, fincan hayırlı; bir taşınma ya da yenilenme lafı açılabilir.",
        "Niyetin evle ilgili. Ev işi sabır ister; fincan bu işin oturduğunu söylüyor, telaşa gerek yok.",
        "Evine bakarsan, hanende bir düzenleme var; her şey yerli yerine oturuyor."],
      yol: ["Yol niyetine gelince, fincanda hareket var; bavul hazırlamak için erken değil.",
        "Niyetin yolla ilgili. İzler yürüyor, yol seni bekliyor; bir evrak, bir izin meselesine dikkat et.",
        "Yola bakarsan, fincan seni tutmuyor; gideceksen gönlün rahat gitsin."],
      sinav: ["Sınav niyetine gelince, fincan emeği görüyor; çalıştığının karşılığını alırsın, yeter ki son düzlükte gevşeme.",
        "Niyetin okulla ilgili. Fincandaki düzen sana düzenli çalış diyor; dağınık çalışırsan yorulursun.",
        "Okula bakarsan, fincanda bir basamak var; adım adım çıkıyorsun."],
      aile: ["Niyetin ailenle ilgili. Fincan kırgınlık değil sıcaklık gösteriyor; ilk adımı sen atarsan ortalık yumuşar.",
        "Aile niyetine gelince, hanen sağlam; bir tatlı söz bütün havayı değiştirir.",
        "Ailene bakarsan, fincan sıcak; küslük uzun sürmez, gururu bırak yeter."],
      saglik: ["Niyetin sağlıkla ilgili; ona fincan değil doktor bakar. Ben sadece gönlüne ferahlık dilerim, gerisi ehlinin işi."],
      genel: ["Niyetine gelince, fincan senden yana; aydınlık yerler koyu yerlerden fazla. Gönlünü ferah tut.",
        "Tuttuğun niyete bakarsan, fincan bu işin önünü kapatmıyor; ama aceleye de getirme.",
        "Niyetin için fincan güler yüzlü; hayırlısı neyse o."],
      yok: ["Niyet tutmamışsın ama fincan kendisi söylüyor: önce yarım kalanı bitir, sonra yenisine bak.",
        "Niyet söylemedin; ben de fincanın en aydınlık yerini sana niyet sayıyorum. Oradan gelen iş hayırlı."]
    },
    kapanis: ["Benden söylemesi, gönlün ferah olsun.", "Hadi bakalım, dileğin hayırlısıyla olsun. Ağzından yel alsın.", "Bunu bir kenara yaz, sonra bana anlatırsın.",
      "Hayırlısıyla. Fincanın aydınlık, için rahat olsun.", "Kimseye söyleme ama bu fincan iyi fincan.", "Göz kulak ol yeter, gerisi yoluna giriyor."],
    paylas: ["Koyu yer şimdilik, aydınlık yer kalıcı.", "Beyaz yol açıksa iş ferah biter.", "Telve konuşur, sen de dinle.", "Biriktirdiğin söz ağırlaşır, söyleyince hafifler.",
      "Fincanım aydınlık, gönlüm ferah.", "Azar azar gelen bereket kalıcıdır.", "Hayırlısı neyse o."],
    sira: "yukseklik"
  },
  telve: {
    acilis: {
      koyu: ["Ben bu fincanları çok gördüm; seninki dolu fincan, telve her yere oturmuş. Kulak ver bana.",
        "Hıh, fincan ağır çıkmış. Ağır fincan çok düşünen insanın fincanıdır; sen de az düşünmüyorsun.",
        "Bak dinle beni, bu fincan susmuyor. Koyusu da var aydınlığı da; sırayla gezelim."],
      acik: ["Ben bu fincanları çok gördüm; seninki hafif fincan, telve tutmamış bile. Hafif fincan hafif gönülden çıkar.",
        "Fincanın açık, ferah. Böyle fincanı sık görmem; demek ki derdin sandığın kadar değil.",
        "Bak dinle beni, fincan aydınlık. Aydınlık fincanda laf az olur ama hepsi yerinde olur."],
      karisik: ["Ben bu fincanları çok gördüm; seninki ne ağır ne hafif, tam ortası. Böyle fincan söyleneni dinleyene yarar.",
        "Fincanın alacalı; bir yanı koyu bir yanı açık. Benim gözümden kaçmaz, hepsini tek tek söyleyeceğim.",
        "Hıh, karışık bir fincan. Karışık fincan karışık kafadan çıkar; ama düzene sokmak senin elinde."]
    },
    doku: {
      koyu: ["{Yer} telve kalın oturmuş. Ben bu lekeyi çok gördüm: kafada çevrilen, söylenmeyen bir mesele çıkar. Ama koyu telve benim gözümde hep \"şimdilik\" demektir, kalıcı değil.",
        "{Yer} koyu bir yığın var. Böylesi çok kurcalanmış dertten olur; kurcaladıkça koyulaşır. Bıraktığın gün açılır, ben söyleyeyim.",
        "{Yer} telve basmış, kara kara duruyor. Göründüğü gibi değil bu iş; korktuğun kadar büyük değil, sen büyütmüşsün."],
      akinti: ["{Yer} incecik akıntılar inmiş. Ben bu izleri çok gördüm; yerinden oynayan bir işin izidir. Durduğunu sandığın şey yürüyor.",
        "{Yer} telve süzülüp çizgi çizgi olmuş. Bunlar yoldur; bir gidiş geliş, bir koşuşturma var, sen de farkındasın.",
        "{Yer} ince bir iz uzanıyor. Böyle iz yarım kalmış bir işten kalır; o iş seni bırakmamış, usul usul geri geliyor."],
      kanal: ["{Yer} telvenin arasında beyaz bir yol açılmış. Ben beyaz yolu çok gördüm, hep iyiye çıkar; önün açık.",
        "{Yer} beyaz bir damar geçiyor. Kapalı sandığın işin arasından yol bulunmuş; sen bulmasan fincan bulmuş.",
        "{Yer} koyunun içinde beyaz bir kanal var. Yolun ucu açık; uğraştığın iş tıkalı değil."],
      benek: ["{Yer} telve tane tane serpilmiş. Ben bu benekleri bilirim; ufak para, küçük kısmet. Az deme, damlaya damlaya göl olur.",
        "{Yer} nokta nokta taneler var. Bunlar ufak sürprizlerdir; beklemediğin yerden küçük bir sevinç.",
        "{Yer} serpinti var. Serpinti dağınık işten olur; bir sürü küçük iş, hepsine birden yetişmeye çalışıyorsun."],
      bos: ["{Yer} telve tutmamış, bembeyaz. Ben bu boşluğu çok gördüm; dertsiz yerdir, orada seni yoran bir şey yok.",
        "{Yer} açık kalmış. Aydınlık yer ferah gönüldür; o tarafta için rahat.",
        "{Yer} hiçbir şey yok, tertemiz. Boş yer boş laf değildir; sana soluk aldıran bir alan var orada."],
      halka: ["{Yer} telve halka çevirmiş. Ben halkayı hep söz diye okurum; verilmiş bir söz var, tutulmaya bakıyor.",
        "{Yer} bir çember dönüyor. Etrafında kalabalık var, seni sarıyorlar; ama halkada açıklık var, sıkışmamışsın.",
        "{Yer} yuvarlak bir iz kalmış. Söz meselesi bu; sen sözünü tutarsın, karşı taraf da tutacak gibi."],
      sis: ["{Yer} telve sis gibi dağılmış. Böylesi kararsız kafadan çıkar; netleşmemiş bir iş var, zorlama, kendi berraklaşır.",
        "{Yer} puslu, şekil vermiyor. Ben bu pusu çok gördüm; beklemek lazım, sis kalkınca yol görünür.",
        "{Yer} telve buğu gibi yayılmış. Ne olduğunu sen de tam bilmiyorsun; acele etme."],
      karisik: ["{Yer} alacalı bir doku var, biraz koyu biraz açık. İyisi kötüsü karışık bir dönem; ama terazi iyiye basıyor.",
        "{Yer} telve kıpır kıpır, hareketli. Hareketli yer hareketli günlerdir; evde durmuyorsun.",
        "{Yer} ne yığılmış ne dağılmış. Orta karar bir iş bu; ne seni üzer ne sevindirir, yoluna girer."],
      aralik: ["{Yer} koyu telvenin arasından beyaz yerler görünüyor. Ben bunu çok gördüm; dertli ama çıkışı olan fincan budur, sıkıştım deme.",
        "{Yer} telve kalın ama arası açık, delik deşik. Kafanı meşgul eden şey sandığın kadar kapalı değil; arasından yol var.",
        "{Yer} koyuyla beyaz birbirine karışmış. Bir yanda yük, bir yanda ferahlık; ben sana söyleyeyim, ferahlık ağır basıyor."],
      dalga: ["{Yer} telvenin kenarı dalga dalga. Ben bu dalgayı bilirim; inişli çıkışlı günler, ama dalga kıyıya vurur, sen de varırsın.",
        "{Yer} kıvrım kıvrım bir iz var. Düz gitmeyen bir iş bu; dolanır dolanır, sonunda yine istediğin yere çıkar.",
        "{Yer} telve dalgalanmış. Gönlün de gelgitli şu sıralar; telaşlanma, durulur."],
      leke: ["{Yer} küçük koyu bir leke var. Ben bu lekeyi bilirim; küçük dert, büyütme. Bir sözle hallolur.",
        "{Yer} ufacık bir leke duruyor. Aklının köşesinde kalmış bir mesele; düşündüğün kadar büyük değil.",
        "{Yer} tek bir leke var, çevresi temiz. Tek duran dert yayılmaz; yerinde kalıyor, sana değmiyor."]
    },
    toparla: {
      karma: ["Toparlayayım: fincanın tatlı sert, benim gibi; yükü de var, yolu da. Yolu yükten ağır basıyor, ben söyleyeyim.",
        "Hepsini bir araya koyunca, dert de çare de aynı fincanda; çaresini bulmuşsun, sadece adım atmamışsın."],
      agir: ["Toparlayayım: fincanın ağır ama tıkalı değil. Bunca yükü kaldıran fincan, yarın hafifini de kaldırır.",
        "Hepsini bir araya koyunca, dolu bir fincan; ama dolu fincan boş fincandan iyidir, söyleyecek sözü var."],
      ferah: ["Toparlayayım: böyle hafif fincana ben laf bile sokamam. Derdin az, yolun açık.",
        "Hepsini bir araya koyunca, fincanın ferah; ben ağır bir şey görmedim, sen de arama."]
    },
    yeranlam: {
      sap: ["Sap senin evin, kendindir; ben buna hane meselesi derim.", "Sapa yakın olan sana yakındır; bu iş kendi kapının önünde."],
      karsi: ["Karşı taraf dışarısıdır: iş, çevre, elalem.", "Sapın karşısı yabancıdır; bu iş evin dışından geliyor."],
      sag: ["Sağ yan açılan yandır; bunu hayra yorarım.", "Sağa düşen gelendir; ben buna iyi bakarım."],
      sol: ["Sol yan geride bıraktığın yandır; arkanda kalan bir iş.", "Sol giden taraftır; elinden çıkıp uzaklaşan bir şey."],
      agiz: ["Ağız kenarı göz önüdür; çevren bunu görüyor, sen de saklamıyorsun.", "Kenar yakın çevredir; komşu, arkadaş, akraba."],
      dip: ["Dip gönlün içidir; kimseye açmadığın yer.", "Dibe oturan içe oturur; dışarıya belli etmiyorsun ama ben görüyorum."],
      orta: ["Ortası günlük işindir, gücündür.", "Orta yer ortadaki meseledir; ne evde ne dışarıda, ikisinin arasında."]
    },
    sekil: ["{Yer} bir {sekil} var, benim gözümden kaçmaz. {anlam}", "Ben bu fincanları çok gördüm ama {yer} böyle net bir {sekil} az çıkar. {anlam}",
      "{Yer} bak, apaçık bir {sekil}. {anlam}", "{Yer} telve {sekil} olmuş, inkâr edemezsin. {anlam}"],
    belirsiz: ["{Yer} yan bakınca bir {sekil} andırıyor. Pek emin değilim ama silik şekil de konuşur. {anlam}",
      "{Yer} {sekil} gibi bir leke var, belli belirsiz. {anlam} Silik olduğuna göre iş daha olgunlaşmamış.",
      "{Yer} şöyle bir {sekil} andıran iz kalmış. {anlam}"],
    zaman: {
      agiz: ["Ağza bu kadar yakınsa uzak değil, bu günlerin işi.", "Kenarda duruyor; demek ki eli kulağında.", "Ağız kenarı yakın zamandır, sen sayana kadar gelir."],
      orta: ["Ortada duruyor; hemen değil ama çok da bekletmez.", "Duvarın ortası yakın aylardır; sabredersen sırası gelir.", "Ortaya oturmuş; telaş etme, vakti var."],
      dip: ["Dipte olduğuna göre eskiden kalma; çoktandır içinde.", "Dip kök demektir; bu mesele dün bugün başlamamış.", "Dibe çökmüş; ben buna eski hesap derim."]
    },
    yon: {
      agiza: ["Üstelik ağza doğru tırmanıyor; sana geliyor bu iş.", "İz yukarı uzanmış; yaklaşan bir şey."],
      dibe: ["Ucu dibe iniyor; acele etme, bu iş biraz ağır yürür.", "Aşağı inmiş; geciken bir iş bu ama gitmiş değil."],
      sapa: ["Yönü sapa dönük; senin evine, sana doğru.", "Sapa bakıyor; kendi hanene gelen bir şey."]
    },
    bag: ["Şuradaki iz ile öbür yandaki aynı fincanda boşuna durmuyor; biri öbürünü getiriyor.",
      "Bu iki işaret birbirine değiyor. Ben bunu hep bağ diye okurum; birini çözersen öbürü de çözülür.",
      "Aralarında ince bir yol var; iki iş birbirine bağlı, ayrı ayrı uğraşma."],
    gecis: ["Gelelim öbür yana.", "Dur bakalım, devamı var.", "Şimdi saat yönüne dönelim.", "Bir de şuraya bak."],
    laf: ["Sen de az değilsin ha.", "Aklını başına topla, gerisi kolay.", "Söylemedi deme.", "Ağzının tadını bil, yeter.", "Her şeyi de bilmesin elalem.", "Kulak ver bana, boşuna söylemiyorum."],
    tabak: {
      halka: ["Tabakta bir halka var. Halka sözdür; tabak da fincanı doğruluyor, hanede verilmiş bir söz yerini bulmuş.", "Tabağa halka düşmüş; ben bunu dilek tuttu diye okurum."],
      koyu: ["Tabağa telve yığılmış. Fincandan tabağa yük atılmış demek; içindeki ağırlık azalıyor.", "Tabakta koyu bir kalıp var; dökülen yük, hafifleyen gönül."],
      akinti: ["Tabağa telve akmış. Akan bereket eve girer, ben söyleyeyim.", "Tabakta su yolu gibi izler var; hanene bereket yürüyor."],
      bos: ["Tabak tertemiz. Temiz tabak açık dilektir; önünde engel yok.", "Tabakta bir şey kalmamış; dileğin hafif, kolay."],
      genel: ["Tabak fincandan farklı bir şey demiyor; ikisi de aynı yolu gösteriyor.", "Tabağa baktım; hanen sakin, bereketin eksik değil."]
    },
    niyet: {
      ask: ["Niyetin gönül işi. Ben bu işleri çok gördüm; söylenmeyen söz ağır gelir, sen söylemezsen karşı taraf da söylemez.",
        "Gönül niyetine gelince, fincan sıcak duruyor. Ama nazı fazla kaçırma.",
        "Niyetin gönülle ilgili. Fincan sana \"bekle\" demiyor, \"ses ver\" diyor."],
      is: ["İş niyetine gelince, fincan seni yerinde saydırmıyor. Emeğin boşa gitmez; ama kendini de göstermeyi bil.",
        "Niyetin işle ilgili. Fincandaki yollar işinin yürüdüğünü söylüyor; bir konuşmada sözünü sakınma.",
        "İşine bakarsan, fincan hareketli. Ben hareketli fincanı severim; durgun iş insanı çürütür."],
      para: ["Para niyetine gelince, fincan bolluk demiyor ama darlık da demiyor. Az olsun benim olsun dersen sıkışmazsın.",
        "Niyetin parayla ilgili. Fincanda azar azar gelen bir kısmet var; savurursan elinde kalmaz.",
        "Paraya bakarsan, bir alacak verecek meselesi çözülmeye yüz tutmuş; sen hesabını sağlam tut."],
      ev: ["Ev niyetine gelince, fincan hayırlı duruyor; hanende bir düzenleme, bir yenilik var.",
        "Niyetin evle ilgili. Ev işi sabır ister; fincan bu işin oturduğunu söylüyor.",
        "Evine bakarsan telaşa gerek yok; her şey yerli yerine oturuyor."],
      yol: ["Yol niyetine gelince, fincanda hareket var; ama evrakını, iznini sağlam tut.",
        "Niyetin yolla ilgili. İzler yürüyor; bavulu hazırla ama aceleye getirme.",
        "Yola bakarsan, fincan seni tutmuyor; gideceksen gönlün rahat gitsin."],
      sinav: ["Sınav niyetine gelince, ben fincanda emek görüyorum. Çalıştığın boşa gitmez; son düzlükte gevşeme.",
        "Niyetin okulla ilgili. Fincan düzen istiyor; dağınık çalışırsan yorulursun, düzenli çalışırsan yol alırsın.",
        "Okula bakarsan, fincanda basamak basamak bir çıkış var; sen yeter ki bırakma."],
      aile: ["Niyetin ailenle ilgili. Fincanda kırgınlık değil, kırılmaya korkan bir sevgi var; ilk adımı sen at.",
        "Aile niyetine gelince, hane sağlam; sen bir tatlı söz söylersen ortalık yumuşar.",
        "Ailene bakarsan fincan sıcak; küslük uzun sürmez, gururu bırak yeter."],
      saglik: ["Niyetin sağlıkla ilgili; ona fincan değil doktor bakar, ben karışmam. Gönlüne ferahlık dilerim."],
      genel: ["Niyetine gelince, fincan senden yana; aydınlık yerler koyu yerlerden fazla.",
        "Tuttuğun niyete bakarsan, fincan önünü kapatmıyor; ama aceleye de getirme.",
        "Niyetin için fincan güler yüzlü; hayırlısı neyse o."],
      yok: ["Niyetini söylemedin ama fincan söyledi: önce eski hesabı kapat, yeni yol ondan sonra rahat yürünür.",
        "Niyet tutmamışsın; ben de sana en aydınlık yeri niyet sayıyorum, oradan iyilik var."]
    },
    kapanis: ["Benden söylemesi; fincanın sert ama hayırlı.", "Söylemedi deme; gerisi senin elinde.", "Ben bu fincanları çok gördüm, seninki iyi çıkar.",
      "Benim gözümden kaçmaz; iyilik var bu fincanda, kıymetini bil.", "Tatlı sert söyledim ama iyiliğin için; fincanın hayırlı."],
    paylas: ["Koyu telve benim gözümde hep \"şimdilik\" demektir.", "Ben bu fincanları çok gördüm, seninki iyi çıkar.", "Söylenmeyen söz ağır gelir.",
      "Damlaya damlaya göl olur.", "Göründüğü gibi değil bu iş.", "Fincanım sert ama hayırlı.", "Beyaz yol hep iyiye çıkar."],
    sira: "saat"
  }
};
const YONLENDIR = {
  fatos: { el: "Ay, bu fincan değil, avuç! El falına el falcımız bakıyor, seni ona götüreyim.", yok: "Fotoğrafta fincanın içini seçemedim valla. Fincanın içi görünecek şekilde, ışıkta bir daha çeker misin?" },
  telve: { el: "Bu fincan değil, el. Ben el okumam; el falına el falcısı bakar.", yok: "Bu fotoğrafta fincanın içi görünmüyor. Işığa tut, içini çek, öyle getir bana." }
};

P.mualla = {
  acilis: {
    koyu: ["Görüyorum... görüyorum! Fincan kapkara bir film perdesi gibi açıldı önümde. Işıklar sönsün, başlıyoruz!",
      "Ayyy, inanamıyorum! Bu fincan sessiz sinema değil, tam bir dram filmi. Telve her köşeye oturmuş, sahne sahne anlatacağım.",
      "Kristal küre buğulandı! Koyu, kalabalık bir fincan bu; her duvarda başka bir sahne var. Perde aralanıyor!"],
    acik: ["Görüyorum... görüyorum! Fincan aydınlık, tıpkı bir yaz akşamı çekilmiş Yeşilçam sahnesi gibi. Başlıyoruz!",
      "Ayyy, ne ferah bir fincan! Telve ince ince dağılmış; bu fincanda gözyaşından çok kahkaha var. Perde aralanıyor!",
      "Kristal küre parladı! Açık, hafif bir fincan bu; az sahne ama hepsi unutulmaz. Işıklar sönsün!"],
    karisik: ["Görüyorum... görüyorum! Fincan yarısı gölge yarısı ışık; tam bir aşk ve entrika filmi. Başlıyoruz!",
      "Ayyy, inanamıyorum! Bu fincanda hem dram hem komedi var. Sahne sahne gideceğim, kemerlerini bağla!",
      "Kristal küre buğulandı... Fincan karışık, ama karışık fincan iyi film çıkarır. Perde aralanıyor!"]
  },
  doku: {
    koyu: ["{Yer} telve kapkara toplanmış, fırtınalı bir gecenin bulutları gibi. Aklını kemiren bir mesele var burada! Ama her fırtınalı gecenin bir sabahı vardır, bu da \"şimdilik\".",
      "Sahne karanlık: {yer} koyu bir yığın var. Biriktirip biriktirip söylemediğin bir söz bu; filmin o en gergin anı. Ama söylediğin an müzik değişiyor!",
      "{Yer} telve kalınlaşmış, tıpkı kötü adamın gölgesi gibi. Ağır bir gündem bu; ama Yeşilçam'da kötü adam hiç kazanmaz, bunu unutma."],
    akinti: ["{Yer} incecik akıntılar süzülmüş, sanki bir kadının yanağından inen gözyaşı! Ama bu sevinç gözyaşı; kıpırdamayan bir iş yürümeye başlamış.",
      "Sahne hareketli: {yer} telve çizgi çizgi akmış. Bir gidiş geliş, bir koşturma var; trenler kalkıyor, kapılar çarpıyor!",
      "{Yer} ince bir iz uzanıyor, filmde peşinden koşulan mektup gibi. Yarım kalmış bir iş seni bırakmamış, geri geliyor!"],
    kanal: ["{Yer} koyunun arasından bembeyaz bir yol açılmış, perdenin arkasından sızan ışık gibi! Tıkalı sandığın işin önü açık.",
      "Ayyy, şuraya bak: {yer} beyaz bir damar geçiyor. Kahramanın kaçış yolu bu! Sıkıştığın yerden bir çıkış var.",
      "{Yer} beyaz bir kanal kıvrılıyor, sahil yolunda giden üstü açık bir araba gibi. Yolun ucu açık, rüzgâr senden yana."],
    benek: ["{Yer} telve tane tane serpilmiş, balo salonunda saçılan konfetiler gibi! Ufak paralar, küçük kısmetler; azı da tatlı.",
      "{Yer} irili ufaklı benekler var. Küçük sürprizler bunlar; filmin ortasında beklenmedik bir misafir gibi tatlı bir sevinç.",
      "Sahne kıpır kıpır: {yer} nokta nokta telve. Ufak ufak işler, ama toplayınca seni rahatlatan bir kazanç."],
    bos: ["{Yer} bembeyaz bir boşluk var, tıpkı gelinliğin eteği gibi! Dertsiz yer burası; o tarafta için ferah.",
      "Sahne aydınlık: {yer} telve hiç tutmamış. Burası filmin o huzurlu deniz kenarı sahnesi; seni yoran bir şey yok.",
      "{Yer} açık kalmış, ışıl ışıl. Bu ferahlık senin; uzun zamandır ilk defa rahatladığın bir alan var."],
    halka: ["{Yer} telve halka yapmış, nişan yüzüğü gibi parlıyor! Halka sözdür; verilmiş bir söz yerini bulmaya bakıyor.",
      "Ayyy, {yer} bir çember dönüyor! Etrafında bir kalabalık var, tıpkı baloda seni saran davetliler gibi; ama halkanın kapısı açık.",
      "{Yer} yuvarlak bir iz kalmış. Söz meselesi bu; filmde verilen o yeminli söz gibi, tutulmaya bakıyor."],
    sis: ["{Yer} telve sis gibi dağılmış, Boğaz'da puslu bir sabah gibi. Henüz netleşmemiş bir iş; acele etme, sis kalkınca vapur görünecek!",
      "Sahne puslu: {yer} hiçbir şey seçilmiyor. Karar veremediğin bir mesele var; biraz bekle, perde aralanacak.",
      "{Yer} telve buğulu camdaki nefes gibi. Ne olduğunu sen de tam bilmiyorsun; zaman her şeyi gösterecek."],
    karisik: ["{Yer} biraz koyu biraz açık, alacalı bir sahne. İyisi kötüsü karışık bir dönem; ama mutlu sona doğru gidiyoruz.",
      "{Yer} telve kıpır kıpır. Hareketli günler bunlar; bir evden bir eve koşturan film kahramanı gibisin.",
      "{Yer} ne yığılmış ne dağılmış; filmin sakin ara sahnesi. Bu iş seni ne üzer ne sevindirir, yoluna girer."],
    aralik: ["{Yer} koyu telvenin arasında beyaz pencereler açılmış! Karanlık bir odaya vuran ışık gibi; dert var ama çaresi de içinde.",
      "Ayyy, {yer} telve kalın ama arası delik deşik, ışık sızıyor. Sıkıştığın bir mesele bu; ama nefes alacak yer hep var!",
      "{Yer} koyuyla beyaz dans ediyor, tango gibi! Bir yanda dert, bir yanda ferahlık; sen ışığa doğru adım at."],
    dalga: ["{Yer} telvenin kenarı dalga dalga, fırtınalı bir deniz gibi! İnişli çıkışlı günler; ama her dalga kıyıya vurur.",
      "{Yer} kıvrım kıvrım bir iz var, dağ yolunda giden bir otobüs gibi. Dolambaçlı ama varacağı yere varıyor.",
      "Sahne çalkantılı: {yer} telve dalgalanmış. Gönlün de şu sıralar gelgitli; telaşlanma, deniz durulur."],
    leke: ["{Yer} küçücük koyu bir leke var, kâğıda düşmüş bir mürekkep damlası gibi. Ufak bir dert; bir telefonla, bir sözle silinir.",
      "{Yer} tek bir leke duruyor. Filmde bir yanlış anlaşılma sahnesi bu kadar; büyütme, bir konuşmayla düzelir.",
      "Ayyy, {yer} minicik bir leke! Çevresi tertemiz; tek başına duran dert yayılmaz, sana değmez."]
  },
  toparla: {
    karma: ["Şimdi bütün sahneleri yan yana koyuyorum: gözyaşı da var, kahkaha da. Ama bu film mutlu sonla biten filmlerden!",
      "Bütün sahneler bir araya gelince ne görüyorum biliyor musun? Dert de çare de aynı filmde oynuyor; başrol çarede."],
    agir: ["Bütün sahneleri yan yana koyuyorum: ağır bir film bu, dramı bol. Ama en ağır filmin bile jeneriği umutla akar!",
      "Sahneleri topladım: fincan kalabalık, kalabalık film de çok konuşulur. Yükü tek başına taşıma, yardımcı oyuncuların var."],
    ferah: ["Bütün sahneleri yan yana koyuyorum: bu bir romantik komedi! Ağır bir sahne görmedim, yolun açık.",
      "Sahneleri topladım: hafif, aydınlık bir film bu. Derdin az, sahnelerin güzel."]
  },
  yeranlam: {
    sap: ["Sap tarafı senin evin, kendindir; bu sahne senin kendi odanda çekiliyor!", "Sapa yakın olan sana yakındır; bu iş evinin içinde."],
    karsi: ["Karşı duvar dışarısıdır; bu sahne sokakta, iş yerinde, kalabalığın ortasında!", "Sapın karşısı elalemdir; bu iş dışarıdan geliyor."],
    sag: ["Sağ taraf açılan, gelen taraftır; bu sahnenin sonu güzel.", "Sağa düşen hayırlıdır, bunu iyi sahnelerden say."],
    sol: ["Sol taraf geride bıraktığın taraftır; bu bir geri dönüş sahnesi, eski bir hatıra.", "Sol yan gidendir; elinden kayıp uzaklaşan bir şey."],
    agiz: ["Ağız kenarı yakın çevrendir; komşular, arkadaşlar, herkes bu sahneyi izliyor!", "Kenar göz önüdür; bu iş çevrende konuşuluyor."],
    dip: ["Dip gönlün içidir; kimsenin görmediği, sadece senin bildiğin sahne.", "Dibe oturan içe oturur; dışarıya hiç belli etmiyorsun."],
    orta: ["Duvarın ortası günlük hayatındır; işin, gücün, koşturman.", "Orta yer filmin ortasıdır; ne başı ne sonu, tam düğüm yeri."]
  },
  sekil: ["Ayyy, inanamıyorum! {Yer} apaçık bir {sekil} var, başrol oyuncusu gibi duruyor! {anlam}", "Dur! Bir ses geliyor... {yer} bir {sekil} çıkmış, net mi net. {anlam}",
    "Sahne değişiyor: {yer} telve {sekil} olmuş, sanki ressam çizmiş! {anlam}", "Görüyorum... {yer} bir {sekil}! {anlam}"],
  belirsiz: ["{Yer} yan bakınca bir {sekil} andırıyor, sisli bir sahnede beliren gölge gibi. {anlam} Ama henüz silik; film daha bitmedi.",
    "{Yer} {sekil} gibi bir leke var, belli belirsiz, tıpkı aralık kapıdan görünen biri gibi. {anlam}",
    "Ruhlar fısıldıyor... {yer} bir {sekil} andıran iz var. Silik şekil henüz kesinleşmemiş iştir. {anlam}"],
  zaman: {
    agiz: ["Ağza bu kadar yakın olduğuna göre bu sahne çok yakında, bu günlerde çekiliyor!", "Kenarda durduğu için uzak değil; kamera dönmeye başladı bile.", "Ağız kenarı yakın zamandır; bu sahne önümüzdeki günlerin."],
    orta: ["Duvarın ortasında olduğuna göre önümüzdeki aylarda vizyona girecek bir iş.", "Ortada duruyor; hemen değil ama çok da bekletmez.", "Orta yer yakın aylardır; sabret, sıran geliyor."],
    dip: ["Dipte olduğu için bu eski bir film; kökü geçmişe uzanıyor.", "Dip geçmiştir; bu sahne yıllar önce çekilmiş, hâlâ oynuyor.", "Dibe çökmüş; demek ki geride kaldığını sandığın bir hikâye."]
  },
  yon: {
    agiza: ["Üstelik ağza doğru tırmanıyor; bu iş sana doğru koşuyor!", "İz yukarı, ağza doğru gidiyor; kahraman geliyor!"],
    dibe: ["Ucu dibe iniyor; demek ki bu iş biraz gecikiyor, sabır.", "Aşağı doğru iniyor; ağır çekim bir sahne bu, acele yok."],
    sapa: ["Bir de sapa doğru dönmüş; kapına doğru gelen bir şey!", "Yönü sapa doğru; bu iş senin evine geliyor."]
  },
  bag: ["Ayyy, bu iki işaret birbirine değiyor! Filmde iki hikâyenin birleştiği an bu; biri öbürünü getiriyor.",
    "Şuradaki iz ile öbür yandaki arasında ince bir yol var; iki sahne aynı senaryonun parçası, birini çözersen öbürü de çözülür.",
    "Bu işaretler aynı ipe dizilmiş, tıpkı bir dizinin bölümleri gibi; bir düğüm çözülünce hepsi açılıyor."],
  gecis: ["Sahne değişiyor!", "Perde aralanıyor...", "Dur! Bir ses geliyor.", "Kamera dönüyor..."],
  tabak: {
    halka: ["Ve final sahnesi tabakta: bir halka! Tabak dilektir; halka dileğin tuttuğunu söylüyor, fincanı da doğruluyor.", "Tabağa bir halka düşmüş, düğün yüzüğü gibi! Dilek yolunu bulmuş."],
    koyu: ["Tabakta telve toplanmış; fincandaki dram tabağa dökülmüş, sen hafifliyorsun!", "Tabağa koyu bir kalıp düşmüş; içindeki yükü döküp atıyorsun, jenerik müziği başlıyor."],
    akinti: ["Tabağa telve akmış, şelale gibi! Tabağa akan bereket eve girer.", "Tabakta ince akıntılar var; evine bereket yürüyor."],
    bos: ["Tabak tertemiz kalmış, bembeyaz bir perde gibi. Temiz tabak açık dilektir; önünde engel yok.", "Tabakta bir şey kalmamış; dileğin hafif, mutlu son yakın."],
    genel: ["Tabak da fincanla aynı filmi oynuyor; hanende bereket eksik olmaz.", "Tabağa baktım; hanen sakin, sahne huzurlu."]
  },
  niyet: {
    ask: ["Ve şimdi niyetine geliyoruz: gönül işi! Bu film bir aşk filmi; sen bir adım atarsan karşı taraf da atacak gibi duruyor.",
      "Niyetin gönülle ilgili, ayyy! Fincandaki aydınlık sahneler senden yana; ama söylemek istediğini içinde tutma, film sessiz kalmasın.",
      "Gönül niyetine bakıyorum... Fincan sıcak, tıpkı yağmurda bir şemsiye altında buluşan iki kişi gibi."],
    is: ["Niyetin işle ilgili! Fincan seni yerinde saydırmıyor; emeğinin alkışı geliyor, yeter ki sahneden çekilme.",
      "İş niyetine gelince, kamera senin üzerinde; bir görüşmede ağzından çıkan söz filmin kaderini değiştirir.",
      "İşine bakıyorum: fincan hareketli, set kurulmuş. Durgun iş film çıkarmaz, sen hareketlisin."],
    para: ["Para niyetine gelince, fincanda bereket var; ama azar azar geliyor, savurma.",
      "Niyetin parayla ilgili! Fincan bolluk demiyor ama darlık da demiyor; eline geçeni toplarsan sıkışmazsın.",
      "Paraya bakıyorum: bir alacak verecek meselesi çözülmeye bakıyor; sen hesabını sağlam tut."],
    ev: ["Ev niyetine gelince, fincan hayırlı; bir taşınma ya da yenilenme lafı açılabilir.",
      "Niyetin evle ilgili! Ev işi sabır ister; fincan bu işin oturduğunu söylüyor, telaşa gerek yok.",
      "Evine bakıyorum: hanende bir düzenleme var, dekor değişiyor."],
    yol: ["Yol niyetine gelince, fincanda hareket var; bavul hazırlamak için erken değil!",
      "Niyetin yolla ilgili! İzler yürüyor; bir evrak, bir izin meselesine dikkat et, gerisi yol filmi.",
      "Yola bakıyorum: fincan seni tutmuyor; gideceksen gönlün rahat gitsin."],
    sinav: ["Sınav niyetine gelince, fincan emeği görüyor; çalıştığının karşılığını alırsın, yeter ki son sahnede gevşeme.",
      "Niyetin okulla ilgili! Fincan düzen istiyor; dağınık çalışırsan yorulursun.",
      "Okula bakıyorum: fincanda bir basamak var, adım adım çıkıyorsun."],
    aile: ["Niyetin ailenle ilgili! Fincan kırgınlık değil sıcaklık gösteriyor; ilk adımı sen atarsan barışma sahnesi geliyor.",
      "Aile niyetine gelince, hanen sağlam; bir tatlı söz bütün havayı değiştirir.",
      "Ailene bakıyorum: fincan sıcak; küslük uzun sürmez, gururu bırak yeter."],
    saglik: ["Niyetin sağlıkla ilgili; ona fincan değil doktor bakar. Ben sadece gönlüne ferahlık dilerim."],
    genel: ["Ve niyetine geliyoruz: fincan senden yana; aydınlık sahneler karanlıklardan fazla.",
      "Tuttuğun niyete bakıyorum: fincan bu işin önünü kapatmıyor; ama aceleye de getirme.",
      "Niyetin için fincan gülümsüyor; hayırlısı neyse o."],
    yok: ["Niyet tutmamışsın ama fincan kendi senaryosunu yazmış: önce yarım kalanı bitir, sonra yeni filme başla.",
      "Niyet söylemedin; ben de fincanın en aydınlık sahnesini sana niyet sayıyorum. Oradan gelen iş hayırlı."]
  },
  kapanis: ["Işıklar sönüyor... perde!", "Ve jenerik akıyor... Benden söylemesi, film güzel bitiyor!", "Perde iniyor! Bu filmi bir kenara yaz, sonra bana anlatırsın.",
    "Kristal küre sönüyor... Fincanın aydınlık, için rahat olsun. Perde!", "Ayyy, ne filmdi ama! Hayırlısıyla. Perde!"],
  paylas: ["Her fırtınalı gecenin bir sabahı vardır.", "Yeşilçam'da kötü adam hiç kazanmaz.", "Benim fincanım mutlu sonla biten filmlerden.", "Perde aralanıyor, sıra bende.",
    "Dert de çare de aynı filmde, başrol çarede.", "Sis kalkınca vapur görünür."],
  sira: "yukseklik"
};
P.sevda = {
  acilis: {
    koyu: ["Kanka dur, fincanın aşırı dolu çıkmış! Telve her yere yayılmış, sana tek tek sayacağım.",
      "Ay gerçekten, bu fincan resmen konuşuyor! Koyu koyu dolmuş, ama içinde güzel şeyler de var. Hazır mısın?",
      "Bacım bak, fincan kalabalık! Bu kadar telveli fincan bol olaylı demek, sırayla gidiyoruz."],
    acik: ["Kanka fincanın aşırı ferah! Telve ince ince dağılmış, vibe'ı çok iyi. Sayıyorum bak.",
      "Ay gerçekten, ne aydınlık bir fincan! Az telve, bol iyi enerji. Tek tek söylüyorum.",
      "Bacım fincanın resmen ışıl ışıl! Ağır bir şey yok gibi, ama dur, sayayım."],
    karisik: ["Kanka fincanın karışık; bir yanı koyu bir yanı açık. Tam dizi bölümü gibi, sayıyorum bak.",
      "Ay dur sana bir şey diyeceğim: fincan ne çok koyu ne çok açık. Ortası iyidir, tek tek gidelim.",
      "Bacım bak, fincanda hem dram hem iyi haber var. Sayarak gidiyorum, en güzelini sona sakladım."]
  },
  doku: {
    koyu: ["{yer} telve koyu koyu toplanmış. Kafanı meşgul eden, bitmeyen bir iş var kanka. Ama koyu telve \"şimdilik\" demek, kalıcı değil, ciddiyim.",
      "{yer} bir yığın var. Biriktirip söylemediğin bir şey bu; konuşmadıkça ağırlaşıyor. Bir kere açtın mı hafiflersin, resmen.",
      "{yer} telve kalınlaşmış. Ağır bir gündem bu, belki bir hesap, belki bir kırgınlık. Tek başına taşıma, birine anlat."],
    akinti: ["{yer} ince ince akıntılar var. Duruyor sandığın bir iş kıpırdamaya başlamış, haberin olsun.",
      "{yer} telve süzülmüş, çizgi çizgi olmuş. Bir gidiş geliş, bir koşturma var hayatında; aşırı hareketli dönem.",
      "{yer} incecik bir iz uzanıyor. Yarım kalmış bir iş seni bırakmamış kanka, geri geliyor."],
    kanal: ["{yer} telvenin arasından beyaz bir yol açılmış. Beyaz yol ferahlık demek; tıkalı sandığın işin önü açık!",
      "{yer} beyaz bir damar geçiyor, aşırı net. Sıkıştığın yerden bir çıkış var, bu iş olur.",
      "{yer} koyunun içinden beyaz bir şerit kıvrılıyor. Yolun ucu açık bacım, rahat ol."],
    benek: ["{yer} benek benek telve var. Ufak para, küçük kısmet demek; azı da tatlıdır.",
      "{yer} irili ufaklı taneler dağılmış. Küçük sürprizler bunlar; beklemediğin yerden ufak bir sevinç.",
      "{yer} nokta nokta telve tutmuş. Ufak ufak işler, ama toplayınca seni rahatlatıyor."],
    bos: ["{yer} bembeyaz bir boşluk var. Dertsiz yer burası, o tarafta için rahat olsun.",
      "{yer} telve hiç tutmamış, tertemiz. Seni yoran bir şey yok orada, vibe'ı çok iyi.",
      "{yer} açık açık duruyor. Bu ferahlık senin; uzun zamandır ilk defa rahatladığın bir alan var."],
    halka: ["{yer} telve halka yapmış, yüzük gibi! Halka söz demek; verilmiş bir söz yerini bulmaya bakıyor.",
      "{yer} bir çember dönüyor. Çevrende seni saran bir kalabalık var, ama halkanın bir yeri açık, sıkışmamışsın.",
      "{yer} yuvarlak bir iz var. Birine verdiğin ya da senden beklenen bir söz var kanka."],
    sis: ["{yer} telve sis gibi dağılmış. Henüz netleşmemiş bir iş; acele etme, kendiliğinden netleşiyor.",
      "{yer} her şey puslu. Karar veremediğin bir şey var; biraz bekle, sis kalkar.",
      "{yer} telve serpilmiş ama toplanmamış. Dağınık bir gündem; önce birini bitir, sonra öbürüne geç."],
    karisik: ["{yer} biraz koyu biraz açık bir doku var. İyisi kötüsü karışık bir dönem; ama terazi iyiye basıyor.",
      "{yer} telve kıpır kıpır. Hareketli günler, evde durmuyorsun resmen.",
      "{yer} ne yığılmış ne dağılmış. Seni ne üzecek ne sevindirecek bir iş, sessizce yoluna giriyor."],
    aralik: ["{yer} koyu telvenin arasında beyaz boşluklar açılmış. Dert var ama arasından ışık sızıyor; çaresi de içinde.",
      "{yer} telve kalın ama arası delik deşik. Sıkıştığın bir şey var, ama nefes alacak yerin hep var kanka.",
      "{yer} koyuyla beyaz iç içe. Bir yanda dert bir yanda ferahlık; sen aydınlık tarafa bak."],
    dalga: ["{yer} telvenin kenarı dalga dalga. İnişli çıkışlı günler bunlar; ama dalga hep kıyıya vurur.",
      "{yer} kıvrım kıvrım bir iz var. Dolambaçlı ama sonunda istediğin yere çıkıyor.",
      "{yer} telve dalgalanmış. Gönlün de gelgitli şu sıralar, telaşlanma, durulur."],
    leke: ["{yer} küçük koyu bir leke var. Küçük dert demek; büyütme, bir mesajla hallolur.",
      "{yer} ufacık bir leke duruyor. Aklının köşesinde kalmış ufak bir mesele; bir kahve sohbetiyle biter.",
      "{yer} tek bir leke var, çevresi temiz. Tek duran dert yayılmaz, sana değmiyor."]
  },
  toparla: {
    karma: ["Şimdi hepsini topluyorum kanka: dert de var çare de, ama çare resmen önde.", "Toparlarsam: fincan ne kara ne ak; yükün var ama yolun da var, ikisi yan yana."],
    agir: ["Toparlarsam: fincan dolu ama tıkalı değil. Yükü paylaştıkça hafifliyor, tek başına taşıma.", "Hepsini toplayınca: kalabalık fincan, ama kalabalık fincan olaylı ve bereketli olur."],
    ferah: ["Toparlarsam: fincanın derdi az, yolu çok. Ana karakter enerjisi bu!", "Hepsini toplayınca: fincan aşırı hafif, ağır bir şey görmedim kanka."]
  },
  yeranlam: {
    sap: ["Sap tarafı senin evin, kendin; yani bu sana çok yakın.", "Sapa yakın olan sana yakındır; bu iş evinle, kendinle ilgili."],
    karsi: ["Karşı duvar dışarısı demek; iş, okul, çevre.", "Sapın karşısı elalem; bu iş dışarıdan geliyor."],
    sag: ["Sağ taraf açılan, gelen taraf; bunu iyiye say.", "Sağa düşen hayırlıdır, bunu iyi listeye yaz."],
    sol: ["Sol taraf geride bıraktığın taraf; arkanda kalan bir iş bu.", "Sol yan giden taraf; elinden çıkıp uzaklaşan bir şey."],
    agiz: ["Ağız kenarı yakın çevren; arkadaşlar, her gün gördüğün yüzler.", "Kenar göz önü demek; çevrende bunu herkes görüyor."],
    dip: ["Dip gönlünün içi; kimseye söylemediğin taraf.", "Dibe oturan içe oturur; dışarıya belli etmiyorsun ama ben anladım."],
    orta: ["Duvarın ortası günlük hayatın; işin, okulun, koşturman.", "Orta yer tam ortadaki mesele; ne çok yakın ne çok uzak."]
  },
  sekil: ["{yer} bir {sekil} var, aşırı net! {anlam}", "{yer} resmen bir {sekil} çıkmış, gördüğün an seçiliyor. {anlam}",
    "{yer} telve {sekil} olmuş, şaka mı! {anlam}", "{yer} apaçık bir {sekil}. Bunu ekran görüntüsü al. {anlam}"],
  belirsiz: ["{yer} yan bakınca bir {sekil} andırıyor. Tam net değil ama {anlam_k}",
    "{yer} {sekil} gibi bir leke var, belli belirsiz. {anlam} Silik olduğu için iş daha olgunlaşıyor.",
    "{yer} bir {sekil} andıran iz var. {anlam}"],
  zaman: {
    agiz: ["Ağza yakın olduğuna göre bu günlerin işi.", "Kenarda olduğu için uzak değil, eli kulağında.", "Ağız kenarı yakın zaman demek; önümüzdeki günlerde duyarsın."],
    orta: ["Duvarın ortasında olduğu için önümüzdeki aylara uzanıyor.", "Ortada duruyor; hemen değil ama çok da uzak değil.", "Orta yer yakın aylar demek; acele etme, sırası geliyor."],
    dip: ["Dipte olduğu için kökü eskiye uzanıyor.", "Dip geçmiş demek; bu iş yeni değil, eskiden kalma.", "Dibe çökmüş; geride kaldı sandığın bir şey."]
  },
  yon: {
    agiza: ["Üstelik ağza doğru uzanıyor; sana yaklaşıyor bu iş!", "İz yukarı gidiyor; gelen bir şey bu."],
    dibe: ["Ucu dibe iniyor; biraz gecikiyor, sabır.", "Aşağı doğru iniyor; aceleye gelmeyecek bir iş."],
    sapa: ["Bir de sapa doğru dönmüş; sana gelen bir şey.", "Yönü sapa doğru; senin tarafına geliyor."]
  },
  bag: ["Ve plot twist: bu iki işaret birbirine değiyor! Biri öbürünü getiriyor; birini hallettin mi öbürü de yoluna giriyor.",
    "Bak şuradaki iz ile öbür taraftaki arasında ince bir yol var. İki iş birbirine bağlı kanka, ikisini birlikte düşün.",
    "Bu işaretler aynı ipe dizilmiş gibi. Bir düğümü çözünce hepsi gevşiyor, ciddiyim."],
  gecis: [],
  say: ["Birincisi, ", "İkincisi, ", "Üçüncüsü, ", "Dördüncüsü, "],
  tabak: {
    halka: ["Bonus: tabakta bir halka var! Tabak dilek demek; halka dileğin tuttuğunu söylüyor.", "Bonus olarak tabağa bir halka düşmüş; dilek yolunu bulmuş kanka."],
    koyu: ["Bonus: tabakta telve toplanmış. Fincandaki ağırlığı tabağa dökmüşsün, hafifliyorsun.", "Tabağa koyu bir kalıp düşmüş; içindeki yükü atıyorsun resmen."],
    akinti: ["Bonus: tabağa telve akmış. Tabağa akan bereket eve girer.", "Tabakta ince akıntılar var; evine bereket yürüyor."],
    bos: ["Bonus: tabak tertemiz. Temiz tabak açık dilek demek; önünde engel yok.", "Tabakta bir şey kalmamış; dileğin hafif, önü açık."],
    genel: ["Tabak da fincanla aynı şeyi söylüyor; evinde bereket eksik olmaz.", "Tabağa baktım; evin sakin, için rahat olsun."]
  },
  niyet: {
    ask: ["Niyetine gelince kanka, gönül işi bu! Sen bir adım atarsan karşı taraf da atacak gibi duruyor.",
      "Niyetin gönülle ilgili. Fincandaki aydınlık yerler senden yana; söylemek istediğini içinde tutma.",
      "Gönül işine bakarsan, fincan aşırı sıcak. Bu işin tatlı bir yanı var, ciddiyim."],
    is: ["İş niyetine gelince, fincan seni yerinde saydırmıyor; emeğinin karşılığı geliyor, yeter ki geri durma.",
      "Niyetin işle ilgili. Fincandaki yollar işinin yürüdüğünü söylüyor; bir görüşmede ağzından çıkan söz önemli.",
      "İşine bakarsan fincan hareketli. Hareket iyidir kanka, durgun iş sıkar."],
    para: ["Para niyetine gelince, fincanda bereket var; ama azar azar geliyor, savurma.",
      "Niyetin parayla ilgili. Fincan bolluk demiyor ama darlık da demiyor; eline geçeni toplarsan sıkışmazsın.",
      "Paraya bakarsan, bir alacak verecek meselesi çözülmeye bakıyor; hesabını sağlam tut."],
    ev: ["Ev niyetine gelince, fincan hayırlı; bir taşınma ya da yenilenme lafı açılabilir.",
      "Niyetin evle ilgili. Ev işi sabır ister; fincan bu işin oturduğunu söylüyor.",
      "Evine bakarsan, bir düzenleme var; her şey yerli yerine oturuyor."],
    yol: ["Yol niyetine gelince, fincanda hareket var; bavul hazırlamak için erken değil!",
      "Niyetin yolla ilgili. İzler yürüyor; bir evrak, bir izin meselesine dikkat et.",
      "Yola bakarsan fincan seni tutmuyor; gideceksen gönlün rahat gitsin."],
    sinav: ["Sınav niyetine gelince, fincan emeği görüyor; çalıştığının karşılığını alırsın, yeter ki son düzlükte gevşeme.",
      "Niyetin okulla ilgili. Fincan düzenli çalış diyor; dağınık çalışırsan yorulursun kanka.",
      "Okula bakarsan, fincanda bir basamak var; adım adım çıkıyorsun."],
    aile: ["Niyetin ailenle ilgili. Fincan kırgınlık değil sıcaklık gösteriyor; ilk adımı sen atarsan ortalık yumuşar.",
      "Aile niyetine gelince, evin sağlam; bir tatlı söz bütün havayı değiştirir.",
      "Ailene bakarsan fincan sıcak; küslük uzun sürmez, gururu bırak yeter."],
    saglik: ["Niyetin sağlıkla ilgili; ona fincan değil doktor bakar kanka. Ben sadece gönlüne ferahlık dilerim."],
    genel: ["Niyetine gelince, fincan senden yana; aydınlık yerler koyu yerlerden fazla.",
      "Tuttuğun niyete bakarsan, fincan bu işin önünü kapatmıyor; ama aceleye de getirme.",
      "Niyetin için fincan güler yüzlü; hayırlısı neyse o."],
    yok: ["Niyet tutmamışsın ama fincan kendisi söylüyor: önce yarım kalanı bitir, sonra yenisine bak.",
      "Niyet söylemedin; ben de fincanın en aydınlık yerini sana niyet sayıyorum. Oradan gelen iş hayırlı."]
  },
  kapanis: ["Ben sana demiştim, bu fincan iyi fincan!", "Bunu ekran görüntüsü al, sonra bana anlatırsın kanka.", "Ciddiyim bak, fincanın aydınlık; gönlün ferah olsun.",
    "Story'lik bir fincan bu, kendine iyi davran yeter.", "Hadi bakalım bacım, hayırlısıyla!"],
  paylas: ["Koyu telve şimdilik, aydınlık kalıcı.", "Fincanım aşırı aydınlık.", "Beyaz yol açıksa iş ferah biter.", "Dalga hep kıyıya vurur.",
    "Biriktirdiğin söz ağırlaşır, söyleyince hafifler.", "Ana karakter enerjisi."],
  sira: "sevda"
};
YONLENDIR.mualla = { el: "Ayyy, bu fincan değil, avuç! El falı başka bir filmin konusu, seni el falcımıza götüreyim.", yok: "Kristal küre buğulandı ama fincanın içini göremedim! Fincanın içi görünecek şekilde, ışıkta bir daha çeker misin?" };
YONLENDIR.sevda = { el: "Kanka bu fincan değil, el! El falına el falcımız bakıyor, seni ona götürüyorum.", yok: "Kanka fincanın içini göremedim. Işıkta, içi görünecek şekilde bir daha çeker misin?" };

export const hazirVar = falci => !!P[falci];

// ---------------------------------------------------------------- yardımcılar
const kucuk = s => String(s ?? "").toLocaleLowerCase("tr-TR");
const buyukIlk = s => s ? s.charAt(0).toLocaleUpperCase("tr-TR") + s.slice(1) : s;
const kucukIlk = s => s ? s.charAt(0).toLocaleLowerCase("tr-TR") + s.slice(1) : s;
function yerAnahtari(yer) {
  const y = kucuk(yer);
  if (/tabak/.test(y)) return "tabak";
  if (/dip/.test(y)) return "dip";
  if (/ağız|kenar|ağzı/.test(y)) return "agiz";
  if (/sağ/.test(y)) return "sag";
  if (/sol/.test(y)) return "sol";
  if (/karşı/.test(y)) return "karsi";
  if (/sap/.test(y)) return "sap";
  return "orta";
}
const YER = { sap: () => "sapın yanında", sag: s => s ? "sapın sağındaki duvarda" : "sağ duvarda", sol: s => s ? "sapın solundaki duvarda" : "sol duvarda",
  karsi: () => "karşı duvarda", dip: () => "dipte", agiz: () => "ağız kenarında", orta: () => "duvarın ortasında", tabak: () => "tabakta" };
function dokuAnahtari(t) {
  const d = kucuk(t);
  if (/halka|çember/.test(d)) return "halka";
  if (/beyaz\s*(kanal|damar|yol|şerit|çizgi)|kanal|damar/.test(d)) return "kanal";
  if (/akıntı|akmış|süzül|(?<!\p{L})iz|çizgi|uzan/u.test(d)) return "akinti";
  if (/koyu|kalın|yoğun|kütle/.test(d) && /beyaz|boşluk/.test(d)) return "aralik";
  if (/dalgal|kıvrım/.test(d)) return "dalga";
  if (/benek|nokta|tane|kabarcık|serpin/.test(d)) return "benek";
  if (/sis|dağınık|dağılım|bulanık|puslu|buğu/.test(d)) return "sis";
  if (/(küçük|ufak|tek)\s+(\p{L}+\s+)?leke/u.test(d)) return "leke";
  if (/koyu|kalın|yoğun|yığın|kütle|birikinti|tümsek|dolu/.test(d)) return "koyu";
  if (/boş|beyaz alan|açık|temiz|ince telve|aydınlık|seyrek|beyaz/.test(d)) return "bos";
  return "karisik";
}
const yukseklik = (x, yk) => { const h = kucuk(x.yukseklik); return /ağız/.test(h) ? "agiz" : /dip/.test(h) ? "dip" : /orta/.test(h) ? "orta" : yk === "dip" ? "dip" : yk === "agiz" ? "agiz" : "orta"; };
const yonAnahtari = v => { const y = kucuk(v); return /ağz|ağız/.test(y) ? "agiza" : /dib|dip/.test(y) ? "dibe" : /sap/.test(y) ? "sapa" : ""; };
function sekilBul(x) {
  const s = kucuk(x.sekil); if (!s.trim()) return null;
  const e = ESANLAM.find(([, r]) => r.test(s)); if (!e) return null;
  const net = kucuk(x.guven) === "net";
  if (SADECE_NET.has(e[0]) && !net) return null;
  return { ad: e[0], net };
}
function niyetBul(k) {
  const m = String(k || "").match(/(?:Bir de niyet tuttum: "|niyetim şu: )([^"]{1,300})/); if (!m) return "yok";
  const n = kucuk(m[1]);
  if (/sağlık|hastal|ameliyat|tedavi|hamile|gebe|bebek bekl|doktor|kanser|tahlil/.test(n)) return "saglik";
  if (/sevgil|aşk|evlen|evlil|nişan|kısmet|flört|barış|sevd|gönül|eşim|eski/.test(n)) return "ask";
  if (/sınav|okul|üniversite|kpss|yks|lgs|ders|diploma|mezun/.test(n)) return "sinav";
  if (/(?<!\p{L})iş|terfi|maaş|mülakat|görüşme|kadro|atama|tayin|patron|şirket|çalış|memur/u.test(n)) return "is";
  if (/para|borç|kredi|kazanç|ikramiye|alacak|miras|satış|kira|zengin/.test(n)) return "para";
  if (/(?<!\p{L})ev(?!\p{L})|evim|daire|taşın|tapu|araba|araç/u.test(n)) return "ev";
  if (/yol|seyahat|gurbet|yurt ?dışı|tatil|vize|gitmek/.test(n)) return "yol";
  if (/anne|baba|kardeş|çocu|aile|oğl|kız/.test(n)) return "aile";
  return "genel";
}

// ---------------------------------------------------------------- birleştirme
export function hazirFal({ falci, ad, b, kullanici, gecmis = [] }) {
  const p = P[falci]; if (!p || !b || typeof b !== "object") return null;
  if (!b.fincan_ici) return { yonlendir: b.avuc ? "el" : "yok", metin: YONLENDIR[falci][b.avuc ? "el" : "yok"] };
  const eski = new Map(gecmis.map((x, i) => [x, i]));   // 0 = en yeni
  const kullanilan = [], bas = new Set();
  // aday listesinden seç: bu falda ve yakın geçmişte kullanılmayan; hepsi kullanıldıysa en eskisi
  const sec = (liste, onek) => {
    const adaylar = liste.map((m, i) => ({ m, id: `${onek}.${i}` })).filter(a => !kullanilan.includes(a.id));
    const ilk = m => { const w = kucuk(m.split(/\s/)[0]).replace(/[^\p{L}]/gu, ""); return m.startsWith("{") || w.length < 3 ? "" : w; };
    const temiz = adaylar.filter(a => !eski.has(a.id) && !(ilk(a.m) && bas.has(ilk(a.m))));
    const havuz = temiz.length ? temiz : adaylar.sort((x, y) => (eski.get(y.id) ?? 1e9) - (eski.get(x.id) ?? 1e9)).slice(0, 1);
    const a = havuz[Math.floor(Math.random() * havuz.length)]; if (!a) return "";
    kullanilan.push(a.id); if (ilk(a.m)) bas.add(ilk(a.m)); return a.m;
  };
  const f = falci[0];
  const g = kucuk(b.genel);
  const hava = /koyu|kalabalık|yoğun|dolu|ağır|kapalı/.test(g) ? "koyu" : /açık|ferah|ince|aydınlık|seyrek|hafif/.test(g) ? "acik" : "karisik";

  // bölgeler: tabak ayrı; aynı yer bir kez (şekilli olan öne)
  const tum = (Array.isArray(b.bolgeler) ? b.bolgeler : []).slice(0, 8).map(x => {
    const yk = yerAnahtari(x.yer);
    return { x, yk, h: yukseklik(x, yk), sek: sekilBul(x), d: dokuAnahtari(`${x.doku || ""} ${x.sekil || ""}`), yon: yonAnahtari(x.yon) };
  });
  const tabak = b.tabak ? tum.find(r => r.yk === "tabak") : null;
  const gorulen = new Set(), bolge = [];
  for (const r of [...tum.filter(r => r.sek), ...tum.filter(r => !r.sek)]) {
    if (r.yk === "tabak" || gorulen.has(r.yk)) continue;
    gorulen.add(r.yk); bolge.push(r);
  }
  if (bolge.length < 2) return null;   // az bölgeyle fal yarım kalır: eski yol yazsın
  const SAAT = ["sap", "sag", "karsi", "sol", "agiz", "orta", "dip"], YUK = { agiz: 0, orta: 1, dip: 2 };
  bolge.sort(p.sira === "sevda" ? (a, c) => (!!a.sek - !!c.sek) || YUK[a.h] - YUK[c.h] : p.sira === "saat" ? (a, c) => SAAT.indexOf(a.yk) - SAAT.indexOf(c.yk) : (a, c) => YUK[a.h] - YUK[c.h] || SAAT.indexOf(a.yk) - SAAT.indexOf(c.yk));
  const dk = new Set(), secilen = [];
  for (const r of bolge) if (secilen.length < 4 && (r.sek || !dk.has(r.d))) { secilen.push(r); dk.add(r.d); }
  for (const r of bolge) if (secilen.length < 3 && !secilen.includes(r)) secilen.push(r);
  secilen.sort((a, c) => bolge.indexOf(a) - bolge.indexOf(c));
  let sayi = 0;

  const tespit = r => {
    const yer = YER[r.yk](!!b.sap);
    const on = p.say ? p.say[sayi] + (sayi === secilen.length - 1 && sayi > 1 && r.sek ? "ve en çarpıcısı bu: " : "") : ""; sayi++;
    let m;
    if (r.sek) {
      const anlam = sec(ANLAM[r.sek.ad], `a.${r.sek.ad}`);
      m = sec(r.sek.net ? p.sekil : p.belirsiz, `${f}.${r.sek.net ? "s" : "b"}`).replace("{anlam_k}", kucukIlk(anlam)).replace("{anlam}", anlam).replace("{sekil}", r.sek.ad);
    } else m = sec(p.doku[r.d], `${f}.d.${r.d}`);
    m = m.replace(/^\{(?:Yer|yer)\}/, buyukIlk(yer)).replace(/\{Yer\}|\{yer\}/g, yer);
    const celiski = (r.yk === "sol" && (r.yon === "agiza" || r.yon === "sapa")) || (r.yk === "sag" && r.yon === "dibe");
    if (p.yeranlam[r.yk] && !celiski && !(r.yk === "sap" && !b.sap)) m += " " + sec(p.yeranlam[r.yk], `${f}.ya.${r.yk}`);
    const zm = r.yk === "dip" || r.yk === "agiz" ? r.yk : r.h;
    m += " " + sec(p.zaman[zm], `${f}.z.${zm}`);
    if (r.yon && (r.sek || r.d === "akinti" || r.d === "kanal") && !(r.yon === "sapa" && !b.sap)) m += " " + sec(p.yon[r.yon], `${f}.y.${r.yon}`);
    return on ? on + kucukIlk(m) : m;
  };

  let ac = sec(p.acilis[hava], `${f}.a.${hava}`);
  if (ad && ad.length > 1 && !/^x$/i.test(ad) && Math.random() < 0.6) ac = `${ad}, ${kucukIlk(ac)}`;
  const par = [[ac, tespit(secilen[0])].join(" ")];
  const orta = [];
  secilen.slice(1).forEach((r, i) => {
    if (i === 1 && p.gecis.length) orta.push(sec(p.gecis, `${f}.g`));
    orta.push(tespit(r));
    if (i === 0 && p.laf && Math.random() < 0.7) orta.push(sec(p.laf, `${f}.l`));
  });
  if (String(b.bag || "").trim().length > 3) orta.push(sec(p.bag, `${f}.bg`));
  par.push(orta.join(" "));
  const son = [];
  if (tabak) { const tk = ["halka", "koyu", "akinti", "bos"].includes(tabak.d) ? tabak.d : tabak.d === "kanal" ? "akinti" : "genel"; son.push(sec(p.tabak[tk], `${f}.t.${tk}`)); }
  const agir = tum.filter(r => ["koyu", "leke"].includes(r.d)).length, acik = tum.filter(r => ["bos", "kanal", "aralik"].includes(r.d)).length;
  const tp = agir && acik ? "karma" : agir >= acik ? "agir" : "ferah";
  son.push(sec(p.toparla[tp], `${f}.tp.${tp}`));
  const nk = niyetBul(kullanici);
  son.push(sec(p.niyet[nk], `${f}.n.${nk}`), sec(p.kapanis, `${f}.k`));
  par.push(son.join(" "));
  let metin = par.join("\n\n") + "\nPAYLAŞ: " + sec(p.paylas, `${f}.p`);
  if (falci === "sevda") { let n = 0; metin = metin.replace(/,?\s(kanka|bacım)(?=[\s,.!?])/g, (m) => ++n > 2 ? "" : m); }
  return { metin, ids: kullanilan };
}
