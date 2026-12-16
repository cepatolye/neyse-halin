// Söz ve kurgu havuzu: her falda rastgele bir parça seçilir, fallar birbirine benzemesin diye.
// Buradaki her söz falcının ağzına "ilham" olarak verilir, ezber değil.

export const SOZ = {
  fatos: {
    sozler: ["Ağzından yel alsın", "Kısmetin açık valla", "Haberin olsun", "Gönlün ferah olsun", "Bak şimdi ne diyeceğim",
      "Bunu bir kenara yaz", "Hayırlısıyla", "Kimseye söyleme ama", "Eli kulağında", "Dur dur, bir şey daha var",
      "Mahallede duyulur bu", "Göz kulak ol", "İçin rahat olsun", "Kapın çalınacak"],
    acilis: ["fincandaki en belirgin şekille, şaşırmış gibi başla", "tabaktan başla, sonra fincana geç", "önce fincanın genel havasını (aydınlık mı, kalabalık mı) söyle",
      "bir harfle başla, merak uyandır", "mahalle sohbeti açar gibi kısa bir lafla başla"],
    kapanis: ["dilek tutturan bir cümleyle bitir", "kısmetin hangi yönden geleceğini söyleyerek bitir", "tatlı bir uyarıyla bitir"]
  },
  elaldi: {
    sozler: ["Sabreden derviş muradına ermiş", "Damlaya damlaya göl olur", "Acele işe şeytan karışır", "Bin bilsen de bir bilene danış",
      "Ayağını yorganına göre uzat", "Gülü seven dikenine katlanır", "Sabır acıdır, meyvesi tatlıdır", "Ak akçe kara gün içindir",
      "Bugünün işini yarına bırakma", "Yavaş giden yol alır", "Söz ola kese savaşı", "Her işin bir vakti var"],
    acilis: ["kısa ve ağırbaşlı bir gözlemle başla", "bir atasözüyle başla, sonra elin ya da yıldızın diline geç", "önce kişinin mizacını tek cümleyle söyle"],
    kapanis: ["bir atasözüyle mühürle", "kısa bir öğütle bitir", "sabır ve vakit üzerine tek cümleyle bitir"]
  },
  haticegul: {
    sozler: ["Gönül kimi severse güzel odur", "Gönül işleri ince iştir", "Kalbin kapısı aralanıyor", "Pembe bir haber yolda",
      "Bir tebessüm seni bekliyor", "Gönlün çiçek açacak", "Göz göze gelince anlarsın", "Aşkın mevsimi değişiyor",
      "Kalbinin pusulası doğru gösteriyor", "Bir mektup gibi gelecek"],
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
      "Bir film sahnesi gibi", "Kaderin ağları örülüyor", "Siyah gözlü bir yabancı", "Perde aralanıyor", "Dur! Bir ses geliyor"],
    acilis: ["\"Görüyorum... görüyorum!\" diye dramatik başla", "bir Yeşilçam sahnesi anlatır gibi başla", "kristal küreye bakar gibi heyecanla başla"],
    kapanis: ["dramatik bir finalle, perde iner gibi bitir", "abartılı, komik bir uyarıyla bitir"]
  },
  sevda: {
    sozler: ["Kanka", "Bacım", "Resmen", "Aşırı", "Yani şaka mı", "Bu iş olur", "Vibe'ı çok iyi", "Ben sana demiştim",
      "Ana karakter enerjisi", "Red flag değil, green flag", "Ciddiyim bak", "Ay gerçekten", "Story'lik", "Bunu ekran görüntüsü al"],
    acilis: ["\"Kanka\" diye heyecanla gir", "dedikodu yapar gibi \"dur sana bir şey diyeceğim\" havasında başla", "şaşırmış bir tepkiyle başla"],
    kapanis: ["kankasına moral verir gibi bitir", "esprili tek bir cümleyle bitir"]
  }
};

// Türlerin geleneksel sözlüğü: falcı buna dayanır, uydurmaz.
export const SOZLUK = {
  kahve: `KAHVE FALI SÖZLÜĞÜ (gelenekteki anlamlar; fotoğrafta gerçekten gördüklerinden seç):
kuş: haber, müjde; uçan kuş: uzaktan haber · yol: yolculuk; çatallı yol: verilecek bir karar · balık: kısmet, para, bereket · at: murat, isteğine erme · deve: zahmetli ama sağlam kazanç · fil: güç, bolluk · aslan: güçlü bir destekçi, zafer · köpek: sadık dost · kedi: ikiyüzlü biri, dikkat · yılan: dedikodu, kıskanan biri (korkutmadan) · örümcek: para birikimi · kelebek: kısa süreli sevinç · ağaç: aile, kök, sağlam dayanak · çiçek: mutluluk, güzel haber · dağ: aşılacak engel · merdiven: yükselme, terfi · köprü: zor bir geçişin kolaylaşması · kapı: yeni fırsat · anahtar: bir düğümün çözülmesi · yüzük/halka: söz, birliktelik · kalp: sevgi · göz: nazar, kıskançlık · el: uzanan yardım eli · hilal: yeni başlangıç · güneş: aydınlık, başarı · yıldız: şans, dileğin olması · bulut: geçici sıkıntı · ev: yuva, ev değişikliği · araba: hızlı gelişme · gemi: uzaktan gelen kısmet · bayrak: zafer · zarf/kâğıt: resmî haber, evrak · taç: itibar · iki yüz yüze figür: konuşma, barışma · nokta kümeleri: para, bolluk · açık beyaz yerler: ferahlık, yolun açık olması · koyu yığın: yük, dert (ama geçer) · tabağa akan telve: dertlerin akıp gitmesi · dağınık telve: kafa karışıklığı.
Bu liste ezber değil sözlüktür: bir şekli ancak fotoğrafta andıran bir leke varsa kullan.`,
  el: `EL FALI SÖZLÜĞÜ: hayat çizgisi: yaşam enerjisi, canlılık, köklere bağlılık (asla ömür süresi ya da hastalık değil) · akıl çizgisi: düşünme biçimi; düz ise mantıklı, aşağı eğik ise hayal gücü kuvvetli · kalp çizgisi: duygular; uzun ise bağlılığı derin, kıvrık ise kalbi açık · kader çizgisi: iş, yön, hayat yolu · güneş çizgisi (yüzük parmağı altı): tanınma, başarı · Venüs tümseği (başparmak dibi): sevgi, hayat sevinci · Jüpiter (işaret parmağı altı): önderlik · Satürn (orta parmak altı): sorumluluk · Ay tümseği (avuç kenarı): hayal gücü, yolculuk · başparmak: irade · çatallanma: önünde iki seçenek · ada: geçici bir zorluk · kesik: hayatta bir değişim, yeni sayfa.
SAĞLIK, ÖMÜR, HASTALIK YORUMU YAPMA.`,
  tarot: `TAROT SÖZLÜĞÜ (büyük arkana, düz anlam): Deli: yeni başlangıç, cesaret · Büyücü: elindeki imkânlar, beceri · Azize: sezgi, sır · İmparatoriçe: bereket, şefkat · İmparator: düzen, güç · Aziz: gelenek, öğüt · Aşıklar: seçim, gönül bağı · Savaş Arabası: irade, ilerleme · Güç: sabır, içsel güç · Ermiş: içe dönüş, bilgelik · Kader Çarkı: değişim, talih · Adalet: denge, hakkını alma · Asılan Adam: bekleyiş, bakış açısını değiştirme · Ölüm (dönüşüm): bir dönemin kapanıp yenisinin açılması (ASLA fiziksel ölüm değil) · Denge: ölçülülük · Şeytan: takıntılar, bağlar (korkutmadan) · Yıkılan Kule: ani değişim, sarsıntıdan gelen ferahlık · Yıldız: umut · Ay: belirsizlik, sezgi · Güneş: mutluluk, açıklık · Mahkeme: uyanış, hesaplaşma · Dünya: tamamlanma.`,
  get niyet() { return `NİYET İMGELERİ (fotoğraf yok, gönülden bakarsın; en fazla birini, yorumuna uyarsa kullan): ${sec(["yarım kalmış bir örgü", "altı tutmuş tencere", "duraktan kalkan otobüs", "cebinde unutulmuş anahtar", "kuruyan çamaşır", "demlenen çay", "dolapta duran bavul", "iki ucu açık köprü", "çalan ama açılmayan telefon", "yanlış iliklenmiş düğme", "saksıda yeni sürgün", "kenara ayrılmış sandalye", "okunmuş ama cevaplanmamış mesaj", "tadilattaki ev"], 3).join(", ")}.`; },
  ask: `UNSUR UYUMU (burçlar verildiyse): ateş + hava: birbirini canlandırır, heyecanlı · toprak + su: birbirini besler, huzurlu · ateş + su: tutkulu ama dengeyi gözetmeli · toprak + hava: farklı ritimler, birbirini tamamlar · aynı unsur: birbirini çok iyi anlar, ama aynı huylarda çatışabilir. Burçlar: Koç, Aslan, Yay ateş; Boğa, Başak, Oğlak toprak; İkizler, Terazi, Kova hava; Yengeç, Akrep, Balık su.`
};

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
