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
    acilis: ["iğneleyici ama sevimli bir tespitle başla", "\"ben bu fincanları çok gördüm\" havasında, tecrübeyle başla", "önce kişiyi tatlı sert bir uyarıyla karşıla"],
    kapanis: ["tatlı sert bir nasihatle bitir", "sonunda iyiliği görerek yumuşa ve öyle bitir"]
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
  kahve: `KAHVE FALI SÖZLÜĞÜ (gelenekteki anlamlar; sadece fotoğrafta gerçekten andıran bir leke varsa kullan):
kuş: haber; iyi mi kötü mü yanındaki işaret söyler · yol: değişim, yolculuk ya da bir işin seyri; çatallı yol: karar; kesik yol: yarıda kalan iş · balık: kısmet, kazanç · at: murat, hızlı yürüyen iş · deve: zahmetle gelen sağlam kazanç, uzun soluklu iş · fil: güç, kalıcı destek · aslan: güçlü bir destekçi, itibar · köpek: sadık dost · kedi: ev içinde dikkat, ikiyüzlülük · yılan: kıskançlık ya da sinsi bir engel (kimseyi işaret etme) · örümcek: para birikimi, ağ kurmak · kelebek: kısa süreli sevinç · ağaç: aile, kök, dayanak · çiçek: sevinçli gelişme · dağ: aşılacak engel; tepesi açıksa aşılır · merdiven: basamak basamak yükselme · köprü: zor bir geçiş, araya giren biri · kapı: yeni bir fırsat · anahtar: bir düğümün çözülmesi · yüzük/halka: söz, bağ; ağzı açık halka: verilmiş ama mühürlenmemiş söz · kalp: sevgi · göz: nazar · el: uzanan yardım · hilal: yeni başlangıç · güneş: başarı, aydınlık · yıldız: dilek · bulut: geçici sıkıntı · ev: yuva, ev işi · araba: hızlı gelişme · gemi: uzaktan gelen kısmet · bayrak: kazanılan bir iş · zarf/kâğıt: evrak, resmî iş · taç: itibar · yüz yüze iki figür: bir konuşma · nokta kümeleri: ufak ufak gelen para · beyaz açık yer: ferahlık · koyu yığın: birikmiş yük, ağır iş · yukarı tırmanan çizgi: çaba, yükselme · duvardan dibe ya da tabağa akan telve: yükün akıp gitmesi, hafifleme (geleneksel anlam; ama "dertler akıp gidecek" diye ezber cümleyle söyleme, kendi sözünle anlat) · dağınık telve: kafa karışıklığı · ayakkabı: yolculuk · tepe: küçük engel ya da dilek · oturan figür: bekleyen biri · insan yüzü/figürü: hayatına girecek ya da aklındaki biri (kimseyi tarif etme) · at nalı: şans · kılıç/bıçak: tartışma, araya giren soğukluk · minare/cami: duanın kabulü · horoz: haber, uyanış · kartal: yükseliş · tavşan: ürkeklik, fırsatı kaçırma korkusu · hilal ile yıldız yan yana: resmî bir iş.
YER: fincanın ağzına yakın kenar bu günler, duvarın ortası yakın aylar, dip geride kalanlar ve derindeki dert (bazı falcılar dibi uzak gelecek diye okur); sap görünüyorsa sap tarafı kişinin kendisi ve evi, karşısı dışarısı; yaygın görüşe göre sapın sağı ilerisi ve gelecek işler, solu geride kalanlar. Tabak dilek ve kısmettir; fincan tabağa yapışmışsa dilek kabulüne, berekete yorulur.
Bu liste sözlüktür, cümle kalıbı değil: anlamı kendi cümlenle ve bu fincana bağlayarak söyle.`,
  el: `EL FALI SÖZLÜĞÜ (gelenekte yazı yazılan el bugünü ve yapılanı, öbür el doğuştan geleni anlatır): hayat çizgisi: yaşam enerjisi, canlılık, köklere bağlılık (asla ömür süresi ya da hastalık değil) · akıl çizgisi: düşünme biçimi; düz ise mantıklı, aşağı eğik ise hayal gücü kuvvetli · kalp çizgisi: duygular; uzun ise bağlılığı derin, kıvrık ise kalbi açık · kader çizgisi: iş, yön, hayat yolu · güneş çizgisi (yüzük parmağı altı): tanınma, başarı · Venüs tümseği (başparmak dibi): sevgi, hayat sevinci · Jüpiter (işaret parmağı altı): önderlik · Satürn (orta parmak altı): sorumluluk · Ay tümseği (serçe parmak tarafında, bileğe yakın dış kenar): hayal gücü, yolculuk · Merkür tümseği (serçe parmak altı): söz, ticaret, iletişim · başparmak: irade · çatallanma: önünde iki seçenek · ada: geçici bir zorluk · kesik: hayatta bir değişim, yeni sayfa · çizginin derin ve net olması: o yanın güçlü, silik olması: o yan daha oturmamış · iki çizginin başlangıçta bitişik olması (hayat ve akıl): temkinli, ailesine bağlı; ayrık olması: erken bağımsızlık, atılganlık · kalp ve akıl çizgisinin tek bir yatay çizgi olması: aklı ile gönlü ayrılmayan, ne yaparsa bütün varlığıyla yapan biri. Çizgilerin zaman sırası yoktur; el falını "yakın, orta, uzak" diye bölme.
SAĞLIK, ÖMÜR, HASTALIK YORUMU YAPMA.`,
  tarot: `TAROT SÖZLÜĞÜ (büyük arkana; önce düz anlam, "|" sonrası gölge yüzü):
Deli: yeni başlangıç, cesaret, saf güven | düşünmeden atlamak · Büyücü: elindeki imkânlar, beceri, işe girişmek | hüner gösterisi, karşındakini kandırma · Azize (Başrahibe): sezgi, sır, bekleyiş, perde arkası | söylenmeyen şeyler, kendinden sakladığın · İmparatoriçe: bereket, şefkat, büyüyen iş | fazla verip tükenmek · İmparator: düzen, otorite, sınır koymak | katılık, kontrol hevesi · Aziz (Başrahip): gelenek, kurum, öğüt veren biri | başkasının kuralıyla yaşamak · Aşıklar: seçim, gönül bağı, değerlerin uyuşması | kararsızlık, yanlış seçim · Savaş Arabası: irade, ilerleme, yol | dizginleri kaçırmak · Güç: sabırla ve yumuşaklıkla gelen güç | öfke, kendinden şüphe · Ermiş: geri çekilip düşünmek, bilgelik | kendini kapatmak · Kader Çarkı: talih, devir, değişim | elinde olmayana direnmek · Adalet: hak, denge, ne ekersen onu biçmek | haksızlık, sorumluluktan kaçmak, kendine karşı dürüst olmamak (hukuki sonuç söyleme) · Asılan Adam: bekleyiş, fedakârlık, başka açıdan bakmak | boşuna beklemek · Ölüm (dönüşüm): bir dönemin kapanıp yenisinin açılması, ASLA fiziksel ölüm değil | bitmişi bırakamamak · Denge (Ölçülülük): ölçü, sabır, harmanlamak | aşırılık · Şeytan: bağlar, takıntı, cazibe | kendini kandırmak; zinciri görünce çözülür · Yıkılan Kule: ani sarsıntı, çürük temelin yıkılması (ardından temiz bir zemin kalır) | kaçınılmaz değişimi ertelemek, içten içe sarsılıp belli etmemek · Yıldız: umut, sarsıntıdan sonra iyileşme | umudu erken bırakmak · Ay: belirsizlik, kuruntu, sezgi | görmediğini kötüye yormak · Güneş: mutluluk, açıklık, başarı | fazla iyimserlik · Mahkeme (Yargı): uyanış, bir çağrı, geçmişle hesaplaşma | kendini fazla yargılamak · Dünya: tamamlanma, bir döngünün bitişi | son adımı atmamak.
Kart sırası bir hikâyedir: Geçmiş kartı nereden gelindiğini, Şimdi düğümü, Gelecek bu gidişle varılacak yeri anlatır.`,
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
  telve: "Fincanı ev ve elalem diye ikiye ayırarak oku: önce kişinin kendisi ve evi, sonra dışarısı (sap görünmüyorsa yer tarif etmeden, işaretin anlamından ayır). Tecrübeyle karşılaştır: 'ben bu lekeyi çok gördüm, şöyle çıkar'. Bir yerde tatlı bir laf sok.",
  mualla: "Fincanı bir Yeşilçam filmi gibi sahne sahne anlat: her işaret bir sahne, en fazla üç sahne; sahneler arasında dramatik bir geçiş cümlesi. Abart ama fotoğrafta olmayanı sahneye koyma.",
  sevda: "Fincanı 'üç şey gördüm' diye sayarak oku: birinci, ikinci, üçüncü; her birine kısa yorum, en çarpıcısı en sonda."
};
export const KELIME = { fatos: "170–240", telve: "170–230", haticegul: "180–250", kadir: "110–160", mualla: "190–270", sevda: "170–230", elaldi: "170–240" };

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
