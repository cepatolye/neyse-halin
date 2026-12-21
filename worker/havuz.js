// Söz ve kurgu havuzu: her falda rastgele bir parça seçilir, fallar birbirine benzemesin diye.
// Buradaki her söz falcının ağzına "ilham" olarak verilir, ezber değil.

export const SOZ = {
  fatos: {
    sozler: ["Ağzından yel alsın", "Kısmetin açık valla", "Haberin olsun", "Gönlün ferah olsun", "Bak şimdi ne diyeceğim",
      "Bunu bir kenara yaz", "Hayırlısıyla", "Kimseye söyleme ama", "Eli kulağında", "Dur dur, bir şey daha var",
      "Mahallede duyulur bu", "Göz kulak ol", "İçin rahat olsun", "Ben sana söyleyeyim"],
    acilis: ["fincandaki en belirgin şekille, şaşırmış gibi başla", "tabaktan başla, sonra fincana geç", "önce fincanın genel havasını (aydınlık mı, kalabalık mı) söyle",
      "fincanın en koyu yerini gösterip \"şuraya bak\" diye başla", "mahalle sohbeti açar gibi kısa bir lafla başla"],
    kapanis: ["dilek tutturan bir cümleyle bitir", "fincanda gösterdiğin bir yere geri dönüp onu toparlayarak bitir", "tatlı bir uyarıyla bitir"]
  },
  elaldi: {
    sozler: ["Sabreden derviş muradına ermiş", "Damlaya damlaya göl olur", "Acele işe şeytan karışır", "Bin bilsen de bir bilene danış",
      "Ayağını yorganına göre uzat", "Gülü seven dikenine katlanır", "Sabır acıdır, meyvesi tatlıdır", "Ak akçe kara gün içindir",
      "Bugünün işini yarına bırakma", "Yavaş giden yol alır", "Söz ola kese savaşı", "Her işin bir vakti var"],
    acilis: ["kısa ve ağırbaşlı bir gözlemle başla", "bir atasözüyle başla, sonra elin ya da yıldızın diline geç", "önce kişinin mizacını tek cümleyle söyle"],
    kapanis: ["bir atasözüyle mühürle", "elin ya da yıldızın en güçlü yanını hatırlatarak bitir", "yapılacak tek somut işi söyleyerek bitir"]
  },
  haticegul: {
    sozler: ["Gönül kimi severse güzel odur", "Adını sen koy", "Yarım kalmış bir laf var", "Gönül aceleyi sevmez",
      "Söylenmemiş söz ağır gelir", "Göz göze gelmeden olmaz", "Sen bekliyorsun, o da bekliyor", "Bu işin bir telefonu var",
      "Kulağıma bir şey çalındı", "Gönül işi ince iştir"],
    acilis: ["gönül meselesine doğrudan gir", "romantik bir imgeyle (çiçek, mektup, bahar) başla", "önce kalbin halini sor gibi bir cümleyle başla"],
    kapanis: ["umutlu ve şiirsel bir cümleyle bitir", "gönlüne bir dilek bırakarak bitir"]
  },
  telve: {
    sozler: ["Benden söylemesi", "Ben bu fincanları çok gördüm", "Kulak ver bana", "Söylemedi deme", "Aklını başına topla",
      "Sen de az değilsin ha", "Ağzının tadını bil", "Her şeyi de bilmesin elalem", "Bak dinle beni", "Zamanında ben de",
      "Göründüğü gibi değil bu iş", "Benim gözümden kaçmaz"],
    acilis: ["fincanın en göze batan yerini gösterip iğneleyici bir tespitle başla", "\"ben bu fincanları çok gördüm\" havasında, tecrübeyle başla"],
    kapanis: ["tek cümlelik tatlı sert bir sözle bitir", "sonunda iyiliği görerek yumuşa ve öyle bitir"]
  },
  kadir: {
    sozler: ["İşaretler toplanıyor", "Kader bir düğüm atmış", "Gölge ile ışık arasında", "Sessizlik de bir cevaptır",
      "Zaman olgunlaşıyor", "Kartlar yalan söylemez ama her şeyi de söylemez", "Kapalı kapının ardında bir ses var",
      "Üç işaret, tek yol", "Görünmeyen bir el"],
    acilis: ["tek bir gizemli cümleyle başla", "bir sembolü anarak sessizce başla", "kısa bir duraklama hissi veren cümleyle başla"],
    kapanis: ["tek cümlelik esrarengiz bir hükümle bitir", "bir işaretin anlamını açık bırakarak bitir"]
  },
  mualla: {
    sozler: ["Görüyorum... görüyorum!", "Ruhlar fısıldıyor", "Ayyy, inanamıyorum!", "Kristal küre buğulandı", "Sahne değişiyor!",
      "Bir film sahnesi gibi", "Işıklar sönüyor... perde!", "Perde aralanıyor", "Dur! Bir ses geliyor"],
    acilis: ["\"Görüyorum... görüyorum!\" diye dramatik başla", "bir Yeşilçam sahnesi anlatır gibi başla", "kristal küreye bakar gibi heyecanla başla"],
    kapanis: ["dramatik bir finalle, perde iner gibi bitir", "abartılı, komik bir uyarıyla bitir"]
  },
  sevda: {
    sozler: ["Kanka", "Bacım", "Resmen", "Aşırı", "Yani şaka mı", "Bu iş olur", "Vibe'ı çok iyi", "Ben sana demiştim",
      "Ana karakter enerjisi", "Plot twist geliyor", "Ciddiyim bak", "Ay gerçekten", "Story'lik", "Bunu ekran görüntüsü al"],
    acilis: ["\"Kanka\" diye heyecanla gir", "dedikodu yapar gibi \"dur sana bir şey diyeceğim\" havasında başla", "şaşırmış bir tepkiyle başla"],
    kapanis: ["kankasına moral verir gibi bitir", "esprili tek bir cümleyle bitir"]
  }
};

// Türlerin geleneksel sözlüğü: falcı buna dayanır, uydurmaz.
export const SOZLUK = {
  kahve: `KAHVE FALI SÖZLÜĞÜ (geleneğin ortak dili; bir anlamı ancak fotoğrafta gerçekten andıran bir iz varsa kullan. "bazı falcılara göre" diye işaretli anlamlar yaygın değildir: ya öyle söyle ya hiç kullanma. Liste sözlüktür, cümle kalıbı değil.)

1. OKUMA DÜZENİ
· Sıra: önce fincanın genel havası (açık mı koyu mu, akmış mı tutmuş mu), sonra dip, sonra duvar sap tarafından başlayıp saat yönünde, en son tabak.
· Sap: kişinin kendisi, evi, hanesi; şekil sapa ne kadar yakınsa kendine ve evine o kadar yakın iş. Sapın karşısı dışarısı: iş, elalem, uzak çevre, yabancılar.
· Sağ ve sol (sap karşında, fincanı hayali dikey çizgiyle böl): yaygın görüş sağ hayırlı, açılan, gelen; sol ağır, giden. Farklı görüş: sağ gelecek, sol geçmiş. Uygulamada solu "geride bıraktığın" diye yumuşak oku, kötü hüküm verme.
· Yükseklik: ağız kenarı bu günler ve birkaç hafta; duvarın ortası yakın aylar; dip kalbin içi, eski dert ve kök. Farklı görüş: dip uzak gelecek (bazı kitaplarda çok yakın gelecek bile). Uygulamada dibi "içindeki, kökü eskiye uzanan mesele" diye oku.
· Dip: temiz, açık dip ferah yürek; dipte kalıp ya da tümsek gibi telve içte biriken sıkıntı ("için kabarmış"); tümsek kenara doğru inceliyorsa sıkıntı geçici. Bazı falcılara göre açılan fincanın dibine başparmak basılır, iz niyetin mührüdür: iz netse niyet tutar, dağılmışsa niyet henüz olgunlaşmadı.
· Fincanın tabağa yapışması: yaygın, dilek kabul sayılır ("peygamber falı", "padişah falı" denir). Zorla açılmış fincan için gelenekteki ağır yorumu söyleme.
· Tabak: hane ve dilek; fincanı doğrular. Tabakta telve kalıp halinde toplanmışsa yük atılıyor; tabağa akan sular eve girecek bereket; tabak eğilince telve hızlı akarsa dilek çabuk, ağır akarsa geç. Fincanda tümsek, tabakta da tümsek varsa sıkıntıdan kurtuluş. Farklı görüş: tabak maddi işler ya da uzak gelecek.
· Renk ve kalınlık: açık, ince telve ferahlık, dileğe açık yol; koyu, kalın telve ağır gündem. Koyuyu hep "şimdilik" diye söyle.
· Beyaz kanallar: telve arasında açılan beyaz damarlar yoldur; yolun sonu açıksa iş ferah biter.
· Akıntı yönü: ağıza uzanan iz yaklaşan iş; dibe inen iz geciken ya da uzaklaşan iş. Süzülen damla "gözyaşı" sayılır; yaygın yorum sevinç gözyaşı, ferahlama; çok koyu ve ağır akıyorsa içten bir hüzün, ama atılacak.
· Yayılış: duvara düzgün yayılmışsa olaylar sırayla gelir; tek yana yığılmışsa o yanın gündemi ağır basıyor.
· Yön: şekil ağza ya da sapa dönükse gelen, yaklaşan; dibe dönükse ya da sırtı sapa dönükse giden, uzaklaşan.
· Mesafe: sap tarafından saat yönünde uzaklaştıkça iş kişiden uzaklaşır, vakti uzar.
· Ağız kenarını saran telve halkası: kişiyi çevreleyen kalabalık, kuşatılmışlık; halkada açıklık varsa çıkış yolu.
· Beyaz boşlukta şekil (telvenin arasında kalan beyaz figür): o şeklin anlamı ferah ve hayırlı yüzüyle okunur.
· İki işaret arası beyaz kanal: iki işin birbirine bağlandığı; kanal ağıza çıkıyorsa yakında.
· Kabarcık ya da iri telve tanesi: ufak para, sürpriz kısmet.
· Kuruyup çatlama: bazı falcılara göre bir bağın inceldiği, eski düzenin artık tutmadığı; hafif yüzü bunaltan şeyden sıyrılmak.
· Netlik ve büyüklük: net şekil güçlü ve yakın, silik şekil henüz kesinleşmemiş; büyüklük önemin ölçüsü.

2. SEMBOLLER (sembol: anlam; konum; iki yüz)
HAYVANLAR
· kuş: haber; ağza yakınsa yakında, dipte gecikmiş; uçuyorsa haber yolda, gagasında bir şey varsa kısmetli haber, duruyorsa cevap gecikiyor
· balık: kısmet, para, bereket; her yerde hayırlı; iki balık ortaklıkla gelen kazanç
· at: murat, dileğe kavuşma; koşuyorsa hızlı yürüyen iş; şaha kalkmışsa büyük başarı
· deve: zahmetle gelen sağlam kısmet, uzun yol, yer değiştirme
· fil: güç, varlıklı birinin desteği; sırtı dönükse destek gecikir
· aslan: güçlü koruyucu, itibar; zor yüzü gurur
· köpek: sadık dost; sap karşısındaysa dışarıda arka çıkan biri
· kedi: ev içinde ikiyüzlülük, nankörlük; bazı falcılara göre bağımsızlık, sezgi; kimseyi işaret etme
· yılan: kıskançlık, gizli engel; uzaklaşıyorsa hile açığa çıkar; hafif yüzü dönüşüm
· akrep: kıskanç bir niyet; "temkin" diye söyle
· örümcek: kurulmuş bir oyun, çıkarcı çevre; bazı falcılara göre sabırla biriken para, kendi ağını kurmak
· tilki: kurnaz, menfaatçi bir tavır; kendi yüzü zekâ
· kurt: çekişme, tehlike; sürüyse güçlü bir topluluk
· fare: sinsi zarar, gizli gider; hafif yüzü küçük birikim
· tavşan: kısa süreli sevinç, çabuk gelen fırsat; zor yüzü ürkeklik
· kaplumbağa: yavaş ama emin ilerleme; bazı falcılara göre ev alma
· karınca: emekle gelen kazanç
· arı: çalışkanlık, ortak emeğin karşılığı
· kelebek: kısa süreli sevinç, hafifleme
· güvercin: barış, güzel haber
· horoz: müjde
· kartal: yükseliş, mevki, hayırlı haber
· baykuş: dedikodu, yanlış arkadaş; bazı falcılara göre bilgelik; "uyarı" diye yumuşat
· yunus: büyük sevinç
· balina: büyük kısmet, başarı
· geyik: sevindiren haber, huzurlu hayat
· kuzu: huzurlu yuva
· ejderha: kin, büyük çekişme; aşılınca güç
NESNELER
· anahtar: çözülen düğüm, açılan iş, mal mülk
· yüzük/halka: söz, nişan, bağ; iki halka evlilik; ağzı açık halka verilmiş ama mühürlenmemiş söz; kırıksa söz sarsılıyor
· taç: itibar, onurlanma
· bayrak: resmî kurumdan haber, kazanılan iş, olumlu resmî sonuç
· zarf/mektup: evrak, resmî yazı, haber
· makas: dargınlık, ayrılık; iyi yüzü yaramayanı kesip atmak
· bıçak/kılıç: keskin karar, çekişme
· nal: uğur, bereket
· çapa: sağlam dayanak, yerleşme
· terazi: denge, hak, karar
· mum/fener: umut, yol gösteren biri, karanlıktan çıkış
· araba: hızlı gelişme, yer değiştirme
· gemi: uzak yol, uzaktan kısmet, sıkıntıdan kurtuluş
· uçak/bavul: yolculuk, taşınma
· yumurta: kısmet; büyüklüğü kısmetin büyüklüğü; yarısı silikse geliş vakti belirsiz
· kâse: işlerde pürüzün kalkması
· zincir: bağ; sağlamsa birlik, kırıksa kurtuluş; işte geçici durgunluk
· merdiven: basamak basamak yükselme, sıkıntının sonu
· masa: anlaşma, oturulup konuşulacak iş
· süpürge: taşınma, sıkıntının süpürülmesi
· şemsiye: korunma
YAPILAR
· ev/bina: yuva, ev işi, yer almak; sapa yakınsa kendi evi
· kapı: yeni fırsat; açıksa hazır, kapalıysa gecikme; bazı falcılara göre resmî daire işi
· köprü: geçiş, buluşma, araya giren biri; sorunun çözülmesi
· kule: yükseklik ve yalnızlık
· cami/minare: hayırlı haber, yardım (dinî hüküm verme)
· duvar: engel ya da korunma
İNSAN VE BEDEN
· insan figürü: hayatındaki biri; yüksek yerdeyse iyi haber; yarım figür bazı falcılara göre sıkıntı, söyleme
· iki figür: yüz yüze konuşma, anlaşma; sırt sırta dargınlık; kadın ve erkek el eleyse beraberlik, söz
· göz: nazar, üzerindeki bakışlar; yanında damla varsa nazar kırılmış, ferahlama
· el: uzanan yardım; açık el vermek, kapalı el sakınmak
· kalp: sevgi; bütün ve netse sağlam bağ, çatlaksa onarılacak kırgınlık; içi boş beyaz kalp temiz gönül; sapa yakınsa kişi sever, karşıdaysa sevilir
· yüz/baş: belirleyici biri; dönük olduğu yöne giden
· ayak/ayakkabı: yola çıkış, adım
· bebek: müjde, yeni bir iş ya da sorumluluk (gebelik hükmü değil)
· gelin: evlilik haberi
· üniformalı figür: resmî iş, güç
DOĞA
· ağaç: aile, kök, dayanak; dallı ve meyveliyse büyüme, çıplaksa mevsimi gelmemiş
· çiçek/gül/lale: sevinç, gönül işi, açılan ilişki
· dağ: aşılacak engel; tepesi açıksa ya da tepede şekil varsa mücadele sonu başarı; dipteyse uzun süredir taşınan iç mesele
· yol: yolculuk, değişim, işin seyri; çatallıysa karar; kesilip yeniden açılıyorsa gecikmeli kısmet; üstündeki telve tümseği pürüz, sonundaysa kısmetle dönüş
· güneş: aydınlık, üzüntünün bitişi
· ay: hilal yeni başlangıç, dolunay mutluluk ve olgunlaşma
· yıldız: dilek, mevki; kayan yıldız gibi ince çizgi dileğin kabulü
· bulut: geçici sıkıntı; dibe çökmüşse üzüntülü bir dönem
· deniz/dalga: duygu dalgası; durgunsa huzur, dalgalıysa çalkantılı dönem
· ateş: tutku ya da öfke
· yaprak: küçük müjde, yeni dostluk
· üzüm/nar: bereket, ferahlık
· şimşek: ani haber
· gökkuşağı: zorluk sonrası açılış
HARF VE RAKAM
· harf: o harfle başlayan bir kişi, yer ya da kurum; tam ad uydurma; kalbin yanındaysa o harften gelen sevgi
· rakam: vade (gün, hafta, ay), yanındaki şekle bağla
GEOMETRİ
· nokta kümeleri: ufak ufak gelen para; bazı falcılara göre küçük benek yolculuk, iri benek emekle gelen para
· daire: tamamlanma, sözleşme
· üçgen: beklenmedik kısmet; ucu aşağıdaysa gecikme
· kare: koruma, sağlam düzen, ev işi
· çarpı: yanlış adım uyarısı
· dalgalı çizgi: kararsızlık; düz çizgi belirli plan
· zikzak: dolambaçlı ama varılan yol
· ok: hızlı gelişme; gösterdiği yöne bak

3. BİRLEŞİMLER
· yol+kuş: yoldan ya da uzaktan haber · yol+balık: kısmet uzaktan, yolla gelir · kuş+zarf: haber resmî yazı · kuş+yumurta: kısmet hemen geliyor · kuş+masa+kapı: kısmet bir anlaşmayla, resmî kapıdan · halka+kalp: gönül işi söze bağlanıyor · at+halka: murada nişanla, sözle ermek · dağ+merdiven: engel adım adım aşılır · dağ+açık yol: hedefe varılır; kapalı yol: sabır · balık+ev: yuvaya giren bereket · anahtar+kapı: kapalı iş açılır · göz+damla: nazar kırıldı, ferahlama · iki figür+yol: biriyle birlikte yolculuk ya da iş; yüz yüzeyse anlaşırlar · köprü+iki figür: arayı biri bulur, barışma · ağaç+kuş: aileden haber · gemi+balık: uzaktan bereket · yılan+kuş: çarpıtılmış laf, doğrulamadan inanma · dipte tümsek+tabakta tümsek: sıkıntıdan kurtuluş

4. TELVE DOKUSU (fincanların çoğunda net şekil yoktur; o zaman şekil uydurma, dokuyu oku, en fazla bir yerde "andırıyor" de)
· Açık fincan (telvenin çoğu akmış, beyaz): açık yürek, yol açık, yakın günler berrak.
· Kapalı fincan (telve dağılmamış, yoğun): kapalı bir konu, sabır; "henüz açılmadı" de.
· Yarım fincan (yarısı akmış yarısı tutmuş): en sık durum; bir yanı açılıyor bir yanı bekliyor; hangi yan açıksa (sap tarafı ev, karşısı dışarı) orayı müjdele.
· Damar damar beyaz çizgiler: yollar; çok ince yol hareketli dönem, birkaç seçenek; tek yöne toplanıyorsa gidiş o yana.
· Benekler, ince noktalar: parça parça gelen para, küçük kısmetler; çok dağınıksa dikkat bölünmüş.
· Büyük boş alan: ferahlık, nefes alınacak boşluk; sap tarafındaysa evde huzur, karşıdaysa dışarıda bekleme.
· Yoğun yığın, tümsek: birikmiş yük; yakın olduğu yanın gündemi; kenara doğru inceliyorsa geçici.
· Dalgalı kenar: yakın günlerde iniş çıkış, kararsızlık.
· İnce sis gibi dağılım: netleşmemiş düşünce; acele karar verme.
· Dipten ağıza uzanan uzun akıntı: içteki bir mesele yüzeye çıkıyor, konuşulacak.
· Dibe çökmüş koyu birikinti: içe atılmış dert; tabakta da toplanmışsa atılıyor.
· Bir yan koyu öbür yan açık: hayatın bir alanı yüklü, öteki ferah.
· Halka halka lekeler: aynı meseleye dönüp durmak.
· Kuru, çatlak telve: bazı falcılara göre eski düzen artık tutmuyor; sıyrılma vakti.

5. YASAKLAR (gelenekte var ama söylenmez; derlenen gerçek fallarda bile ölüm, kaza, para ya da iş kaybı söylenmez, olumsuz hep çıkışıyla verilir)
· ölüm, mezar taşı, tabut, cenaze: yerine "bir dönem kapanıyor, yeni sayfa açılıyor" ya da hiç anma.
· hastalık, kaza, ameliyat, gebelik hükmü: yerine "kendine vakit ayır, yorgunluğunu dinlendir", "acele etme".
· büyü, muska, "sana bir şey yapılmış": yerine "üstündeki ağırlık kalkıyor", "boşuna kurduğun bir dert".
· nazar edeni, kıskananı, düşmanı işaret etmek (harf, saç rengi, yakınlık derecesiyle): yerine "her şeyi herkese anlatma, gözünü açık tut".
· aldatılma, ihanet, boşanma kesin hükmü: yerine "konuşulması gereken bir mesele var".
· para kaybı, iflas, işten çıkarılma: yerine "harcamana göz kulak ol, acele imza atma".
· sınav, mahkeme, hastane sonucu kesinliği: hüküm verme, "emeğinin karşılığı" de.
· günah, sevap, dinî hüküm: verme.
· Olumsuz her işareti çıkışıyla söyle: "sıkıntı var ama atılacak". Fincanda olmayanı söyleme.`,
  el: `EL FALI SÖZLÜĞÜ (kiromansi; klasik kaynaklarla modern rehberlerin örtüştüğü anlamlar. Sadece fotoğrafta gerçekten seçilen çizgi ve işareti oku; seçilmeyeni varmış gibi anlatma.)

EL TİPİ (önce bak; çizgiler bu zeminde okunur): avucun eni boyuna yakınsa kare, boyu belirgin uzunsa uzun avuç · orta parmak avuç boyundan belirgin kısaysa kısa parmak, yakın ya da uzunsa uzun parmak · toprak eli (kare avuç, kısa parmak, az ama derin çizgi): elle tutulur iş sever, güvenilir, sabırlı, sözünün eri; gölgesi değişime direnç · hava eli (kare avuç, uzun parmak, ince çok çizgi): meraklı, konuşkan, fikir insanı; gölgesi duyguyu kafada çözmeye çalışmak · ateş eli (uzun avuç, kısa parmak, belirgin canlı çizgi): heyecanlı, atak, hızlı karar veren, öne çıkan; gölgesi sabırsızlık, başladığını yarım bırakmak · su eli (uzun ince avuç, uzun parmak, ağ gibi ince çizgi): sezgili, duygusal, yaratıcı, ortamın havasını hemen sezer; gölgesi çabuk yorulmak, başkasının derdini yüklenmek · çoğu el karışıktır: iki tipi birlikte söyle.

BASKIN EL: yazı yazılan el bugünü, yaptıklarını, kendi elleriyle kurduğu hayatı anlatır · öbür el doğuştan gelen mizacı ve aileden geleni · iki el farklıysa: kişi doğuştan gelen yolundan kendi emeğiyle ayrılmış demektir; tek el fotoğrafı varsa öbür el hakkında konuşma.

KALP ÇİZGİSİ (parmakların altındaki üst çizgi; duygular, sevme biçimi): işaret parmağı altında (Jüpiter) bitiyorsa: idealist, sadık, sevdiğini yüceltir, ilişkide çıtası yüksek; işaret parmağının içine kadar uzanıyorsa aşırısı: sevdiğinde kusur görmez · işaret ile orta parmak arasında bitiyorsa: sakin ama derin sever, duyguyla aklı dengeli · orta parmak altında (Satürn) bitiyorsa: aşkta gerçekçi ve pratik, önce kendi ihtiyacını bilir, duygusunu kolay göstermez · yukarı kıvrık: duygusunu açıkça, sıcak gösterir · düz ve kısa: duygusunu içinde yaşar, ölçülü ve mahrem · uzun: duyguları geniş ve açık; çok uzunsa sevdiğine fazla bağlanıp kıskanabilir · derin ve net: istikrarlı, güçlü duygu · zincirli: duyguları dalgalı, çabuk heveslenip çabuk soğuyabilir · sonu çatallı: duyguyla sağduyuyu dengeleyen mutlu bir mizaç · akıl çizgisine çok yakın, alçaksa: kalbi aklının işine karışır.

AKIL ÇİZGİSİ (avucun ortası; düşünme biçimi, zekâ ölçüsü değil): başta hayat çizgisine bitişikse: temkinli, duyarlı, ailesine bağlı, karar vermeden önce tartar · ayrık başlıyorsa: bağımsız, atılgan, hızlı karar veren; aralık genişse fazla aceleci · Jüpiter tümseğinden başlıyorsa: hırslı, idare etmeyi bilen · düz: pratik, mantıklı, ayağı yere basan · hafif eğik: hayal gücünü dizginde tutan dengeli kafa · Ay tümseğine doğru belirgin eğik: hayal gücü kuvvetli, sanatçı ruhlu, idealist · uzun: geniş düşünen, her ihtimali hesaplayan · kısa: lafı dolandırmayan, işi pratik bitiren · sonu çatallı (yazar çatalı): hem pratik hem hayalci bakabilen, iki yanı görebilen · sonu Merkür tümseğine doğru kıvrılırsa: ticaret ve para kafası güçlenir · dalgalı: dikkati gelip giden, çok ilgili · kalp ve akıl tek çizgi olmuşsa: aklını da kalbini de tek hedefe veren, ya hep ya hiç diyen.

HAYAT ÇİZGİSİ (başparmağın dibini dolanır; canlılık, hayat enerjisi, köklere bağlılık; ASLA ömür uzunluğu değil): geniş yay çizerse: enerjik, sıcak, hayatı dolu dolu yaşayan · başparmağa yakın, dar yaysa: enerjisini idareli kullanan, temkinli, evine düşkün · yukarıdan, işaret parmağına yakın başlarsa: kendine hâkim, hırslı · bir kolu Ay tümseğine ayrılıyorsa: yolculuklarla, değişimle dolu bir hayat · yukarı çıkan küçük dallar: çaba, kendini yukarı çekme dönemleri · içinden ona paralel giden ikinci çizgi (Mars çizgisi): arkasında güçlü bir destek, dayanıklılık · üst üste binerek kesilmesi: hayat düzeninde bir değişim, yeni sayfa.

KADER ÇİZGİSİ (avuç ortasından orta parmağa çıkar; iş, yön, hayat yolu): bilekten dümdüz çıkıyorsa: yönünü erken bulmuş, kararlı · hayat çizgisinden çıkıyorsa: başarısını kendi emeğiyle kurar, ilk yıllarda ailenin beklentileri ağır basmış olabilir · Ay tümseğinden çıkıyorsa: yolu değişken ve hareketli, başkalarının desteği ve çevresi yolunu çok etkiler · avucun ortasından çıkıyorsa: yönünü olgunlukta bulan · Ay tarafından gelip ona katılan çizgi: hayatına girip yolunu destekleyen biri · dalı Jüpiter'e giderse hırs ve yükselme, Güneş'e giderse sanat ve tanınma, Merkür'e giderse ticaret · üst üste binerek kesilmesi: iş ya da konumda değişim, yeni çizgi düzgünse ilerleme · yoksa ya da silikse: kalıba girmeyen, kendi kuralıyla yaşayan; kötü işaret değildir.

GÜNEŞ ÇİZGİSİ (yüzük parmağına çıkar): tanınma, başarı, yaptığından doyum; çevresine duyarlı sanatçı ruhu · hayat çizgisinden çıkarsa: başarı şanstan değil emekten · kader çizgisinden: işin kendisi itibar getirir · akıl çizgisinden: emeğin karşılığını olgun yaşta, kafa işiyle alır · kalp çizgisinden: huzur ve gönül rahatlığı geç ama sağlam gelir · Ay tümseğinden: başkalarının beğenisi ve desteğiyle gelen başarı · yoksa: başarısız demek değil, alkış peşinde koşmayan biri.

İŞARETLER (anlamı bulunduğu çizginin ya da tümseğin konusuna eklenir): zincir: o konuda dalgalı, yorucu bir dönem · ada: enerjinin bölündüğü geçici bir zorluk; çizgi devam ettiği için geçer · çatal: iki yol, iki yetenek ya da denge · yıldız: tümsekte parlaklık ve öne çıkış; çizgide ani ve yoğun bir dönüm · haç/çarpı: engel ya da yol ayrımı; Jüpiter'de kalıcı bir gönül bağı · kalp ve akıl çizgisi arasında haç (mistik haç): sezgiye ve gizeme ilgi · kare: koruma, zorluğun içinden sağ salim çıkmak; kesik bir çizgiyi saran kare en hayırlı işarettir · üçgen: o alanda yetenek ve sağlam muhakeme · kesik: değişim, yeni sayfa · ızgara: tümseğin enerjisi dağınık, çok yöne çekiliyor.

TÜMSEKLER (dolgun ve sıkı: o huy baskın; düz: o huy sakin, yok değil; aşırı: huyun taşkını): Venüs (başparmak dibi): dolgunsa sıcak, sevgi dolu, müzik ve hayat sevinci yüksek; düzse mesafeli, kendi başına dinlenen; aşırısı keyfine düşkünlük · Jüpiter (işaret altı): önderlik, özgüven, hırs; aşırısı kibir ve buyurganlık; düzse makam peşinde değil · Satürn (orta parmak altı): ölçülüsü sorumluluk, sabır, ciddiyet; aşırısı kötümserlik ve yalnızlık sevgisi; düzse kurala hafif bakan · Apollon/Güneş (yüzük altı): sanat, güzellik zevki, neşe; düzse tanınma peşinde değil · Merkür (serçe altı): konuşma, ikna, ticaret, hazırcevaplık · Ay (avuç kenarı, alt): hayal gücü, sezgi, yolculuk ve su sevgisi; düzse somut, gerçekçi · Mars: başparmak tarafındaki iç Mars atılganlık ve cesaret, aşırısı kavgacılık; karşı kenardaki dış Mars sabır, dayanma gücü, kendine hâkimiyet.

PARMAKLAR VE BAŞPARMAK: uzun parmak: detaycı, sabırlı · kısa parmak: hızlı, bütüne bakan · boğumlu: analitik, sorgulayan · düz eklemli: sezgisel, çabuk kavrayan · işaret yüzükten uzunsa: öne çıkma ve idare isteği; yüzük işaretten uzunsa: yaratıcı, risk almayı seven, cazibeli · uzun serçe: sözü güçlü · başparmak iradenin aynasıdır: uzunsa güçlü karakter, kısaysa duygusuyla hareket eden · üst boğum irade, alt boğum mantık; eşitse dengeli · geriye esneyen başparmak: cömert, uyumlu, anlık kararla verir · sert başparmak: kararlı, temkinli, kolay ikna olmaz · elden geniş açılıyorsa açık yürekli, dar duruyorsa ketum.

YASAKLAR: ömür süresi, hastalık, ölüm, kaza, çocuk sayısı, evlilik tarihi ya da kaç evlilik söyleme; sağlık çizgisi ve evlilik çizgilerini sayma. Bunların yerine: hayat çizgisi için "canlılığın, hayata tutunma gücün" · silik hayat çizgisi için "enerjini idareli kullanan birisin" · ada ya da zincir için "yorgun düştüğün bir dönem, geçer" · evlilik ya da çocuk sorusu için "sevgiye ve aileye verdiğin değer, nasıl bağlandığın" · tarih sorusu için "el zaman söylemez, gidişatı söyler".`,
  tarot: `TAROT SÖZLÜĞÜ (Rider-Waite büyük arkana, 0-21; sadece düz kart. Biçim: Kart: anahtar anlam | gölge yüzü | aşkta | işte/parada | Geçmiş / Şimdi / Gelecek. Gölge yüzü uyarı değil, kartın dengesi bozulunca ne olduğudur; bir kartta en fazla bir kez dokun.)

0 Deli: yeni başlangıç, saf güven, maceraya atılmak | düşünmeden atlamak, dağınıklık | yeni bir heyecan, oyunbaz bir başlangıç | yeni iş, cesur bir deneme; parada tedbir | G: korkusuzca başlanmış bir iş / Ş: bilinmeze adım atma anı / Gel: yeni bir sayfa açılıyor
1 Büyücü: irade, beceri, elindeki imkânları işe koşmak | hüner gösterisi, karşındakini oyalamak | açık niyet, ilk adımı atan taraf | girişim, iş kurma, becerinle kazanç | G: elindekiyle bir şey kurdun / Ş: gereken her şey masada / Gel: niyetin şekil bulacak
2 Azize: sezgi, sır, sessiz bilgi, bekleyiş | söylenmeyenler, kendinden sakladığın | henüz açılmamış bir duygu, sabır | perde arkası bilgi; acele karar verme | G: içinden bildiğin bir şey vardı / Ş: cevap içinde, dinle / Gel: gizli olan zamanla açılacak
3 İmparatoriçe: bereket, şefkat, büyüyen ve yeşeren şey | fazla verip tükenmek, kendini ihmal | sıcak, besleyen, şefkatli bir bağ | emeğin bereketi, büyüyen kazanç | G: emek verip büyüttüklerin / Ş: verimli bir dönem / Gel: ektiğin yeşerecek
4 İmparator: düzen, otorite, sınır, sağlam zemin | katılık, kontrol hevesi | güven veren ama mesafeli bir bağ, sözünü tutan biri | düzenli kazanç, yönetim, kurallar | G: düzeni kuran sendin / Ş: sınır koyma zamanı / Gel: sağlam bir zemine oturacaksın
5 Aziz: gelenek, kurum, öğüt veren biri, ortak inanç | başkasının kuralıyla yaşamak | resmîleşen bağ, ailenin onayı | kurumsal iş, eğitim, usta-çırak | G: öğrendiğin yol seni getirdi / Ş: tecrübeli birine danış / Gel: bir kurumdan ya da büyükten destek
6 Aşıklar: gönül bağı, uyum, değerlerin örtüşmesi, seçim | kararsızlık, değerinden ödün vermek | güçlü çekim, karşılıklı uyum | ortaklık, gönlüne göre bir seçim | G: verilmiş önemli bir karar / Ş: kalbinle değerlerin arasında seçim / Gel: uyumlu bir birliktelik
7 Savaş Arabası: irade, ilerleme, zafer, yol | dizginleri kaçırmak, zorlamak | ilişkide kararlı adım, yön çizmek | hedefe kilitlenme, rekabette öne geçmek | G: azimle aşılmış bir engel / Ş: dizginler sende / Gel: kararlılıkla varılacak bir yer
8 Güç: yumuşaklıkla gelen güç, sabır, cesaret | öfke, kendinden şüphe | şefkatle yumuşayan bir bağ | sabırla elde edilen kazanç, ikna | G: içindeki gücü keşfettin / Ş: kaba kuvvet değil sabır / Gel: sakinliğin kazandıracak
9 Ermiş: geri çekilip düşünmek, iç ses, bilgelik | kendini dünyaya kapatmak | yalnız kalıp ne istediğini anlamak | yön değiştirmeden önce durup bakmak, akıl hocası | G: yalnız geçen bir düşünme dönemi / Ş: içine dön, ışığını yak / Gel: aradığın cevabı bulacaksın
10 Kader Çarkı: talih, devir, dönüm noktası | elinde olmayana direnmek | beklenmedik bir karşılaşma, yeni devre | şans dönüyor, fırsatı yakala | G: hayatını çeviren bir dönüm / Ş: çark dönüyor / Gel: talih yüzüne gülecek
11 Adalet: hak, denge, doğruluk, ne ekersen onu biçmek | haksızlık hissi, hesap vermemek | dürüst ve dengeli bir ilişki | adil anlaşma, hakkını almak (hukuki sonuç söyleme) | G: bir hesap kapandı / Ş: dürüst ol, tart / Gel: emeğinin karşılığı adil gelecek
12 Asılan Adam: bekleyiş, teslimiyet, başka açıdan bakmak, fedakârlık | boşuna beklemek, oyalanmak | ilişki askıda, sabır isteyen bir dönem | işler duraklıyor, yeniden değerlendir | G: bir fedakârlık yaptın / Ş: dur ve açını değiştir / Gel: bekleyiş yeni bir bakış getirecek
13 Ölüm (dönüşüm): bir dönemin kapanıp yenisinin açılması, arınma, değişim; ASLA fiziksel ölüm değil | bitmişi bırakamamak | eski bir kalıbın bitip ilişkinin yenilenmesi | eskiyen işi bırakıp yeniye geçmek | G: kapanmış bir sayfa seni özgürleştirdi / Ş: bir kapı kapanıyor ki yenisi açılsın / Gel: köklü ve hayırlı bir değişim
14 Denge: ölçü, sabır, harmanlamak, orta yol | aşırılık, sabırsızlık | uzlaşma, iki kalbin uyumu | ölçülü harcama, dengeli büyüme | G: zıtları barıştırdın / Ş: ölçüyü kaçırma / Gel: işler kıvamını bulacak
15 Şeytan: bağlar, takıntı, cazibe, haz | kendini çaresiz sanmak; zincir sanıldığından gevşektir | tutkulu çekim; bağ boğmaya başlarsa sınır koy | para hırsı, borç ya da işe bağımlılık; gördüğün an çözülür | G: seni tutan bir alışkanlık vardı / Ş: zinciri gör, çıkarabilirsin / Gel: bir bağımlılıktan kurtuluş
16 Yıkılan Kule: ani sarsıntı, çürük temelin yıkılması, gerçeğin açığa çıkması | yıkılana inatla tutunmak | yalanın ya da hayalin dağılması, dürüst bir başlangıç | sağlam olmayan planın çökmesi, temelden yeniden kurmak | G: sarsıntı seni uyandırdı / Ş: tutmayan yapı dağılıyor / Gel: temiz zeminde yeniden kuracaksın
17 Yıldız: umut, iyileşme, ilham, sarsıntıdan sonra ferahlık | umudu erken bırakmak | kırgınlıktan sonra şifa veren bir sevgi | uzun vadeli hayal, ilhamla gelen fırsat | G: zor günlerden sonra umut buldun / Ş: yaralar kapanıyor / Gel: dileğin gerçekleşme yolunda
18 Ay: belirsizlik, sezgi, rüyalar, bilinmeyen | kuruntu, görmediğini kötüye yormak | netleşmemiş duygular; sezgine güven, vehme kapılma | bilgi eksik, imzadan önce oku | G: kafanı karıştıran bir dönem / Ş: sis var, sezginle yürü / Gel: sis dağılınca yol görünecek
19 Güneş: mutluluk, açıklık, başarı, içten neşe | fazla iyimserlik | sıcak, mutlu, açık bir ilişki | görünür başarı, kazanç | G: aydınlık bir dönem yaşadın / Ş: her şey ortada, keyfini çıkar / Gel: başarı ve sevinç geliyor
20 Mahkeme: uyanış, çağrı, yeniden doğuş, geçmişle helalleşme | kendini fazla yargılamak, çağrıyı duymamak | eski bir defterin yeniden açılması ya da kapanması | asıl mesleğini bulmak, ikinci şans | G: hayatını değiştiren bir farkına varış / Ş: içinden gelen çağrıya kulak ver / Gel: yenilenmiş bir sen
21 Dünya: tamamlanma, bütünlük, hedefe varmak, yolculuk | son adımı atmamak | olgun, tamamlanmış bir birliktelik | hedefe ulaşmak, işin taçlanması, uzak yer | G: büyük bir döngüyü tamamladın / Ş: emeğin meyvesi elinde / Gel: bir dönem başarıyla kapanıp yenisi açılacak

AÇILIM OKUMA:
Üç kart tek hikâyedir: Geçmiş nereden gelindiğini, Şimdi düğümü, Gelecek bu gidişle varılacak yeri anlatır; Gelecek kesin hüküm değil gidişattır. Önce üçü arasındaki bağı bul: Geçmişteki kart Şimdi'yi nasıl doğurdu, Şimdi'deki ders Gelecek'i nasıl açar. Zor bir kart (Kule, Ölüm, Şeytan, Ay) Şimdi'deyse yanındaki kartlar çıkış yolunu söyler.
Deli'nin yolculuğu: Deli (0) yolcudur, her kartta bir ders alır. 1-7 dış dünya: irade, sezgi, aile, toplum, seçim, ilk zafer. 8-14 iç dünya: güç, yalnızlık, talih, hak, bekleyiş, bırakma, ölçü. 15-21 ruhun yolculuğu: gölgeyle yüzleşme (Şeytan), sahte yapının yıkılması (Kule), umut (Yıldız), belirsizlikten geçiş (Ay), aydınlık (Güneş), uyanış (Mahkeme), tamamlanma (Dünya). Kartın numarası yolculuğun hangi katında olduğunu söyler: üç kart da 1-7 arasındaysa konu dış dünya ve gündelik iş, 8-14 arasındaysa iç hesaplaşma, 15-21 arasındaysa köklü bir değişim. Dünya (21) bir döngünün tamamlanıp yenisinin açılmasıdır; Deli (0) her yerde yeni bir adımdır.
Tekrar: iki ya da üç kart aynı temayı söylüyorsa (ör. Ölüm, Kule, Kader Çarkı: değişim; Güneş, Yıldız, Dünya: aydınlık; Azize, Ermiş, Ay: iç ses) falın ana mesajı odur, onu öne çıkar. Aynı satırdaki dikeyler de akrabadır: Büyücü-Güç-Şeytan (güç ve irade), Azize-Ermiş-Kule (gizli bilginin açığa çıkması), İmparatoriçe-Kader Çarkı-Yıldız (bereket ve talih).`,
  ruya: `RÜYA TABİRİ SÖZLÜĞÜ (tabir geleneğinde bilinen yorumlar; çoğunun iki yüzü vardır, rüyanın gidişine ve rüya sahibinin haline göre birini seç):
berrak su içmek: ferahlık, rızık, gönül huzuru; bulanık su: bir sıkıntı · ölmüş bir yakının bir şey vermesi: hayır, ondan gelen bir bereket ya da hatıra; konuşması: sözü doğru kabul edilir; ölmüş yakını görmek çoğu kez özlem ve dua isteğine yorulur · güvercin: hayırlı haber, iyi huylu bir kadın, mektup; evden uçup gitmesi: evden birinin uzaklaşması (yolculuk, gurbet) · kuş: haber ya da kişinin dileği; elden uçması: kaçan bir fırsat · su ve deniz: deniz büyük bir iş ya da güçlü bir kapı; durgun deniz huzur, dalgalı deniz zor bir dönem; boğulmadan çıkmak: sıkıntıdan selametle çıkmak · diş: aile ve akraba; ağrısız dökülüp ele düşmesi gelenekte o akrabadan gelecek bir hayra ya da borcun ödenmesine de yorulur; öbür yüzü bir akrabayla araya giren küslük, uzaklık (ölüm hükmü ASLA verme) · saç: uzun ve gür saç mal ve itibar; kesilmesi bir yükün kalkması · yılan: düşman ya da kıskanç biri; yılanı öldürmek ona galip gelmek · köpek: zayıf bir düşman ya da bekçi; havlaması dedikodu · kedi: ev içinde gizli bir şey, hırsız korkusu · at: izzet, murat, makam · deve: yük, sabır, uzun yol · balık: helal rızık, kazanç · ev: kişinin kendisi ve hali; yeni ev hal değişikliği · kapı: geçim kapısı; açık kapı kolaylık, kapalı kapı gecikme · yol: doğru yol hayır, yolda kaybolmak kararsızlık · merdiven: yükselme; çıkmak ilerleme, inmek gerileme · dağ: zor bir iş ya da büyük bir kişi; tepesine çıkmak murada ermek · yağmur: rahmet ve bereket (zarar vermiyorsa) · kar: mevsiminde bereket · ateş: fitne ya da öfke; ısınmak için yanan ateş kazanç · ağlamak: sessiz ağlamak ferahlık, feryat sıkıntı · gülmek: tebessüm sevinç, kahkaha gelenekte hüzne · düğün: gelenekte çalgılı düğün sıkıntıya, sade nikâh hayra yorulur · altın: erkeğe ağırlık ve dert, kadına süs ve sevinç · gümüş: helal kazanç · ekmek: rızık · elma: helal kazanç, murat · üzüm: mevsiminde bereket · çiğ et: dedikodu; pişmiş et: mal · uçmak: yolculuk ya da yükselme · düşmek: hal değişikliği, bir şeyi kaybetme korkusu · bebek: yeni bir sorumluluk ya da müjde · hamile olmak: gelenekte mal ve dünya kaygısı (gerçek hamilelik hükmü değil) · yüzük: söz, nikâh, makam · çıplak kalmak: bir şeyin açığa çıkma korkusu · ayakkabı: eş ya da yolculuk; kaybolması bir ayrılık korkusu · yeşillik, bahçe: huzur, bereket · cami, namaz: hayra yorulur (dinî hüküm verme) · rüyada ölmek ya da birinin öldüğünü görmek: gelenekte uzun ömre, tövbeye, hal değişikliğine yorulur; gerçek ölüm hükmü ASLA verme · kan: gelenekte çoğu kez haram mal ya da yalan sözden sakınma uyarısı; korkutma · para (kâğıt): söz, dert ya da sorumluluk; madenî para: küçük sıkıntılar ya da ufak kazanç · sel: ani gelen bir sıkıntı ya da bolluk; zarar vermiyorsa bereket.
(Bilgi: güzel rüya sevilen birine anlatılır, kötü rüya anlatılmaz; bunu her falda söylemek zorunda değilsin, sadece karıştırma.)
Bu listede olmayan bir şey varsa (araba, telefon, uçak gibi): eski kitaplarda karşılığı olmadığını söyleyip gündelik anlamından yorumla, kaynak gösterme.`,
  get niyet() { return `NİYET İMGELERİ (fotoğraf yok, gönülden bakarsın; en fazla birini, yorumuna uyarsa kullan): ${sec(["yarım kalmış bir örgü", "altı tutmuş tencere", "duraktan kalkan otobüs", "cebinde unutulmuş anahtar", "kuruyan çamaşır", "demlenen çay", "dolapta duran bavul", "iki ucu açık köprü", "çalan ama açılmayan telefon", "yanlış iliklenmiş düğme", "saksıda yeni sürgün", "kenara ayrılmış sandalye", "okunmuş ama cevaplanmamış mesaj", "tadilattaki ev"], 3).join(", ")}.`; },
  ask: `UNSUR UYUMU (burçlar verildiyse): ateş + hava: birbirini canlandırır, heyecanlı · toprak + su: birbirini besler, huzurlu · ateş + su: tutkulu ama dengeyi gözetmeli · toprak + hava: farklı ritimler, birbirini tamamlar · ateş + toprak: biri hızlı biri ağır, sabır ister · hava + su: biri akılla biri gönülle konuşur, birbirini anlamak emek ister · aynı unsur: birbirini çok iyi anlar, ama aynı huylarda çatışabilir. Burçlar: Koç, Aslan, Yay ateş; Boğa, Başak, Oğlak toprak; İkizler, Terazi, Kova hava; Yengeç, Akrep, Balık su.`
};

// Her kahve falcısı fincanı başka bir yoldan okur: aynı fincan dört falcıda dört ayrı fal olsun.
export const OKUMA = {
  fatos: "Fincanı zaman sırasıyla oku: önce ağız kenarı (bu günler), sonra duvar (yakın aylar), en son dip (geride kalan). Arada bir benzetme pazardan, mutfaktan, komşuluktan gelsin.",
  telve: "Fincanı sap tarafından başlayıp saat yönünde gez (sap görünmüyorsa ağızdan dibe in); her bölgede önce 'ben bu lekeyi çok gördüm, şöyle çıkar' diye tecrübeni koy, sonra yorumu. Laf sokma ve nasihat falın tamamında en çok iki cümle; uyarıdan çok müjdeyi tatlı sert söyle.",
  mualla: "Fincanı bir Yeşilçam filmi gibi sahne sahne anlat: her işaret bir sahne, dört beş sahne; sahneler arasında tek cümlelik dramatik geçiş. Abart ama fotoğrafta olmayanı sahneye koyma.",
  sevda: "Fincanda gördüklerini 'bak ne gördüm' diye tek tek sayarak oku: birinci, ikinci, üçüncü, dördüncü…; her birine kısa yorum, en çarpıcısı en sonda."
};
export const KELIME = { fatos: "170–240", telve: "170–230", haticegul: "180–250", kadir: "90–140", mualla: "190–270", sevda: "170–230", elaldi: "170–240" };

// Fala sızan ezber kalıplar: sunucu bakar, çıkarsa fal bir kez (kalıplar yasaklanarak) yeniden yazdırılır.
const KALIPLAR = [
  ["iki arada kalmak", /iki ara(da|ya)\s*(kal|sıkış)|iki arada(?!\p{L})|iki aradasın|iki cami arası/u],
  ["yalan mı", /yalan m[ıi](?!\p{L})/u], ["dertler akıp gidecek", /(dert|sıkıntı)\p{L}*\s+(de\s+)?(akıp|uçup)\s+gid/u],
  ["uzaktan haber", /uzaktan\s+(gelecek\s+)?(bir\s+)?haber/], ["müjdeli haber", /müjdeli\s+(bir\s+)?haber/], ["kuş lekesi", /kuş lekesi/],
  ["kapı çalınacak/açılacak", /kapı\p{L}*\s+(çal|açıl|aralan)/u], ["yüzün gülecek", /yüzün\s+gül/], ["üç vakte", /üç vakte/],
  ["kıskanan var", /kıskanan\p{L}*\s+var|kıskananların/u], ["arkandan konuşan", /arkandan\s+konuş/], ["esmer biri", /esmer/],
  ["enerjini sömüren", /enerji\p{L}*\s+(sömür|em)/u], ["derin nefes", /derin\s+bir\s+nefes/], ["omuzlarındaki yük", /omuz\p{L}*\s+(\p{L}+\s+)?yük/u],
  ["kendine iyi bak", /kendine\s+iyi\s+bak/], ["olacağına varır", /olacağına\s+varır/], ["evrenin", /evren(in|den)/], ["içsel/ruhsal", /içsel|ruhsal/],
  ["boş çıkmaz", /boş çıkmaz/], ["kızgınsın, söylemiyorsun", /kızgınsın/], ["ucu görünüyor", /ucu görün/],
  ["sen bilirsin", /sen bilirsin/], ["kafanı kurcalayan", /kafanı\s+kurcala/], ["içine atıyorsun", /içine\s+at(ıyor|mış)/u],
  ["haber düşecek/kapına", /haber\p{L}*\s+(\p{L}+\s+)?(düş|kapı)/u], ["akışına bırak", /akışına\s+bırak/],
  ["sırtında taşıyorsun", /sırtında\s+(\p{L}+\s+)?taşı/u], ["rahat ol, merak etme", /merak etme\b.*(geçecek|gidecek|olacak)/]
];
export function kalipBul(t) { const k = String(t || "").toLocaleLowerCase("tr-TR"); return KALIPLAR.filter(([, r]) => r.test(k)).map(([a]) => a); }

// Kurgu fikirleri: falın akışına çeşit katar.
const KURGU = {
  hepsi: ["falı bir hikâye gibi kur: başta bir merak, ortada gelişme, sonda sonuç",
    "falı üç zamana böl: yakın, orta, uzak",
    "falın ortasına küçük bir sürpriz koy (beklenmedik ama falda dayanağı olan bir ayrıntı)",
    "falı kişinin evinden dışarıya doğru, yakından uzağa anlat",
    "önce düşündüren tarafı söyle, sonra iyi tarafı",
    "en sona en güzel haberi sakla"],
  tarot: ["üç kartı bir yolculuğun üç durağı gibi anlat", "kartları birbirine bağlayan tek bir ipucu bul ve sonda onu aç"],
  ruya: ["rüyadaki duyguyu (korku, sevinç, merak) sembollerden önce ele al", "rüyanın en çarpıcı sahnesinden başla"],
  ask: ["iki ismi iki ırmak gibi anlat, buluştukları yeri göster", "önce ikisinin ortak yanını, sonra farkların nasıl tamamladığını anlat"]
};

const sec = (dizi, n) => { const a = [...dizi]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };

export function havuzMetni(tur, falci) {
  const s = SOZ[falci] || SOZ.fatos;
  const kurgu = sec([...KURGU.hepsi, ...(KURGU[tur] || []), ...(KURGU[tur] || [])], 1)[0];
  return `${SOZLUK[tur] ? SOZLUK[tur] + "\n" : ""}BU FALIN HAVASI (ilham, katı kural değil): Girişte ${sec(s.acilis, 1)[0]}. Kurgu: ${kurgu}. Bitiriş: ${sec(s.kapanis, 1)[0]}. Ağzına yakışırsa şu sözlerden en fazla ikisini doğal biçimde kullan: ${sec(s.sozler, 4).map(x => `"${x}"`).join(", ")}. Aynı sözü iki kez kullanma.`;
}
export function sohbetHavuzu(falci) {
  const s = SOZ[falci] || SOZ.fatos;
  return `Ağzına yakışırsa şu sözlerden en fazla birini kullanabilirsin: ${sec(s.sozler, 3).map(x => `"${x}"`).join(", ")}.`;
}

// Güvenlik ağı: model harf şaşırıp küfür/argo üretebiliyor ("yorulur" yerine bir küfür yazdı). Yakalanırsa fal yeniden yazdırılır.
const KUFUR = /(?<!\p{L})(?:orospu\p{L}*|oruspu\p{L}*|siktir\p{L}*|sik(?:er|im|iş|ey|ik|ti)\p{L}*|am[ıi]na\s+ko\p{L}*|amc[ıi]k\p{L}*|am[ıi]nak\p{L}*|götün\p{L}*|göte?|yarra[kğ]\p{L}*|kahpe\p{L}*|ibne\p{L}*|pezeven[kg]\p{L}*|piç(?:i|in|ler|lik)?|kaltak\p{L}*|fahişe\p{L}*|gavat\p{L}*|şerefsiz\p{L}*|taşşa[kğ]\p{L}*)(?!\p{L})/iu;
export const kufurluMu = t => KUFUR.test(String(t || "").toLocaleLowerCase("tr-TR"));

// Güvenlik ağı: yasak hitaplar modelden yine de kaçarsa temizlenir.
const KESIN = "kuzum|kuzucuğum|gülüm|evladım|yavrum|canımın içi";           // hep hitaptır
const BELKI = "hayatım|tatlım|güzelim";                                     // "hayatım boyunca" gibi kullanımlar da var
const HEPSI = KESIN + "|" + BELKI;
const BUYUK = c => c.toLocaleUpperCase("tr-TR");
export function hitapTemizle(t) {
  return String(t || "")
    // cümle başında, arkasından virgül/ünlem gelirse: "Kuzum, bak..." -> "Bak..."
    .replace(new RegExp(`(^|[.!?…]\\s+|\\n\\s*)(?:${HEPSI})\\s*[,!]\\s*(\\p{L})`, "giu"), (m, on, h) => on + BUYUK(h))
    // kesin hitaplar cümle içinde: "bak kuzum, ..." / "..., kuzum." -> kaldır
    .replace(new RegExp(`[,\\s]+(?:${KESIN})(?=\\s*(?:[,.!?…;:]|$))`, "giu"), "")
    // şüpheli olanlar sadece virgülden sonra: "..., hayatım." -> kaldır
    .replace(new RegExp(`\\s*,\\s*(?:${BELKI})(?=\\s*(?:[,.!?…;:]|$))`, "giu"), "")
    .replace(/ {2,}/g, " ").replace(/ ([,.!?…])/g, "$1").replace(/,([.!?…])/g, "$1");
}

// Rapor dışı şekil: falda geçen somut şekil adı bakış raporunda yoksa uydurma sayılır (bir kez yeniden yazdırılır).
const SEKIL = "kuş balık deve fil aslan köpek kedi yılan akrep örümcek tilki tavşan kaplumbağa karınca kelebek güvercin horoz kartal baykuş yunus balina geyik kuzu ejderha anahtar yüzük taç bayrak zarf mektup makas bıçak kılıç nal çapa terazi mum fener araba gemi uçak bavul yumurta zincir merdiven süpürge şemsiye köprü kule minare bebek gelin ağaç çiçek lale üzüm şimşek gökkuşağı ayakkabı".split(" ");
export const raporDisi = (fal, rapor) => { const f = String(fal || "").toLocaleLowerCase("tr-TR"), r = String(rapor || ""); return SEKIL.filter(s => !r.includes(s) && new RegExp(`(?<!\\p{L})${s}(?:[ıiuüae]|[ıiuü]n|[ıiuü]?n[ıiuü]|[dt][ae]n?|[ıiuü]?y[ae]|y[ıiuü]|l[ae]r\\p{L}{0,5}|c[ıiuü]k)?(?!\\p{L})`, "u").test(f)); };
