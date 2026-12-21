// Neyse Halin aracı sunucusu: Gemini anahtarı ve falcı talimatları burada gizli durur.
import { DurableObject } from "cloudflare:workers";
import { falSistemi, sohbetSistemi, TUR_AD, BAKIS, bakisMetni, bakisOzet } from "./istemler.js";
import { kalipBul, raporDisi } from "./havuz.js";
import { hitapTemizle, kufurluMu } from "./havuz.js";
import { hazirFal, hazirVar } from "./hazir.js";
const IZINLI = ["https://cepatolye.github.io"];
const BAKIS_MODELLER = ["gemini-3.5-flash-lite", "gemini-flash-lite-latest", "gemini-3.5-flash"];   // fotoğraf taraması: ücretsiz kotada 3.5 Flash hep zaman aşımına düşüyordu; bölge bölge tarama hızlı modelle de işareti buluyor
const MODELLER = ["gemini-3.5-flash-lite", "gemini-flash-lite-latest", "gemini-3.5-flash"];   // önce hızlı olan: büyük model ücretsiz kotada 30-70 sn bekletiyordu.   // 2.5 ailesi kapandı (404)
const SES_MODELLER = ["gemini-3.5-flash-tts", "gemini-2.5-flash-tts", "gemini-2.5-flash-preview-tts", "gemini-2.5-flash-lite-preview-tts"];
const TURLER = ["kahve", "el", "tarot", "ruya", "yildizname", "niyet", "ask"];
const FALCILAR = ["fatos", "elaldi", "haticegul", "telve", "kadir", "mualla", "sevda"];
const SESLER = { fatos: "Kore", elaldi: "Charon", haticegul: "Sulafat", telve: "Gacrux", kadir: "Algenib", mualla: "Zephyr", sevda: "Laomedeia" };
const TARZ = {
  fatos: "sıcak, samimi, orta yaşlı bir Türk kadını gibi, sohbet eder gibi doğal bir tonla",
  elaldi: "ağırbaşlı, yaşlı ve bilge bir Türk erkeği gibi, yavaş ve tok bir sesle",
  haticegul: "romantik, yumuşak ve sıcak bir kadın sesiyle, hafif gülümseyerek",
  telve: "yaşlı, dobra ama sevimli bir Türk teyzesi gibi, tatlı sert bir tonla",
  kadir: "gizemli, alçak ve boğuk bir erkek sesiyle, anlamlı duraklamalarla",
  mualla: "eski Yeşilçam filmlerindeki abartılı bir medyum gibi, dramatik duraklamalarla",
  sevda: "genç, enerjik, kankasıyla dedikodu yapar gibi hızlı ve neşeli"
};
const CIHAZ_GUNLUK = 5;      // bir telefona günde fal hakkı
const SOHBET_GUNLUK = 15;    // bir telefona günde falcıya soru hakkı
const TOPLAM_GUNLUK = 1500;  // fal + soru, kötüye kullanıma karşı emniyet tavanı (asıl sınır Google kotası, aşağıda model başına sayılır)
const SES_GUNLUK = 60;       // bir telefona günde ses parçası (bir fal 3-6 parça)
const IP_FAL = 25, IP_SOHBET = 75;   // aynı internet adresinden günlük (mobil hatlarda çok kişi aynı adresi paylaşır, o yüzden geniş)
const DAKIKA = { fal: 6, sohbet: 8, ses: 40 }; // aynı adresten dakikada en fazla istek
const GOVDE_SINIR = 8e6;     // istek gövdesi en fazla ~8 MB
const API = "https://generativelanguage.googleapis.com/v1beta";
const VARSAYILAN_MODEL_GUNLUK = 1000;  // Google'ın model başına günlük sınırı öğrenilene kadar tahmin (429 mesajındaki sayıyla düzelir)
const TASARRUF_ORAN = 0.3;             // kalan kota toplamın %30'unun altına inince tasarruf modu: tarama ve yeniden yazdırma kapanır
const BEKLE_UST = 15;                  // Google "şu kadar saniye bekle" derse en fazla bu kadar sunucuda beklenir

const gun = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10); // Türkiye günü
// Google'ın ücretsiz günlük kotası Pasifik saatiyle gece yarısı sıfırlanır (kışın Türkiye saatiyle 11:00)
const pasifikGun = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());
function acilisZamani() {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hourCycle: "h23", hour: "numeric", minute: "numeric", second: "numeric" }).formatToParts(new Date());
  const v = k => +(p.find(x => x.type === k) || { value: 0 }).value;
  const gecen = ((v("hour") % 24) * 3600 + v("minute") * 60 + v("second")) * 1000;
  return new Date(Math.round((Date.now() - gecen + 864e5) / 60000) * 60000).toISOString();
}
// Google'ın 429 cevabından: günlük mü dakikalık mı, sınır kaç, kaç saniye beklenmeli
function kotaBilgi(j) {
  const d = (j && j.error && j.error.details) || [];
  const qf = d.find(x => /QuotaFailure/.test(x["@type"] || "")), ri = d.find(x => /RetryInfo/.test(x["@type"] || ""));
  const ihlal = (qf && qf.violations) || [];
  const gunlukler = ihlal.filter(x => /PerDay/i.test((x.quotaId || "") + " " + (x.quotaMetric || "")));
  const sinir = Math.max(0, ...gunlukler.map(x => +x.quotaValue || 0));
  return { gunluk: gunlukler.length > 0 && gunlukler.length === ihlal.length, sinir, bekle: ri ? parseFloat(ri.retryDelay) || 0 : 0 };
}
const uyu = ms => new Promise(r => setTimeout(r, ms));

async function sha(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}

async function modelListesi(env, suzgec) {
  const r = await fetch(`${env.GEMINI_TABAN || API}/models?pageSize=200`, { headers: { "x-goog-api-key": env.GEMINI_KEY }, signal: AbortSignal.timeout(10000) });
  const j = await r.json().catch(() => ({}));
  return (j.models || []).filter(x => (x.supportedGenerationMethods || []).includes("generateContent"))
    .map(x => x.name.replace("models/", "")).filter(suzgec).sort((x, y) => y.localeCompare(x));
}

// Sırayla modelleri dener; hepsi düşerse Google'ın güncel listesinden uygunları ekler. Toplam süre sınırlı.
// k (kota bağlamı): bugün kotası biten modeller atlanır, dakika sınırına takılan model kısa bir beklemeyle sona eklenir,
// Google yoğunsa (500/503) model 2 sn sonra bir kez daha denenir; her başarılı istek modele yazılır.
// Cloudflare Workers AI ile fal yazımı (deneme: ücretsiz ikinci kota adayı). Gemini gövdesini OpenAI biçimine çevirir.
async function cfYaz(env, model, govde) {
  if (!env.AI) return { ok: false, son: ["cf: AI bağlantısı yok"] };
  const sys = govde.systemInstruction?.parts?.[0]?.text || "";
  const content = (govde.contents?.[0]?.parts || []).map(p => p.inline_data ? { type: "image_url", image_url: { url: `data:${p.inline_data.mime_type};base64,${p.inline_data.data}` } } : { type: "text", text: p.text || "" });
  const t0 = Date.now();
  try {
    const r = await env.AI.run(model, { messages: [{ role: "system", content: sys }, { role: "user", content }], max_tokens: 1800, temperature: 0.9 });
    const txt = r?.response ?? r?.choices?.[0]?.message?.content ?? "";
    const metin = typeof txt === "string" ? txt : JSON.stringify(txt);
    return { ok: !!metin.trim(), j: { candidates: [{ content: { parts: [{ text: metin }] } }] }, model: "cf:" + model, son: [`cf ${Date.now() - t0} ms`, JSON.stringify(r?.usage || {})] };
  } catch (e) { return { ok: false, son: ["cf hata: " + String(e?.message || e).slice(0, 400)] }; }
}

async function dene(env, ilk, suzgec, govde, butce = 150000, kalipBak = false, ilkSure = 25000, k = null) {
  const son = [], adaylar = [...ilk], bitis = Date.now() + butce; let liste = false, tekrar = false, hizliYok = false, yedek = null, ikinci = false;
  const bekleme = {}, geriKondu = new Set(); let gunlukDusen = 0, digerDusen = 0;
  const genislet = async i => {
    if (!liste && i === adaylar.length - 1) {
      liste = true;
      try { (await modelListesi(env, suzgec)).forEach(n => { if (!adaylar.includes(n)) adaylar.push(n); }); } catch (e) {}
    }
  };
  for (let i = 0; i < adaylar.length && i < 10 && Date.now() < bitis; i++) {
    const m = adaylar[i];
    if (k && k.bitti.has(m)) { son.push(`bitti · ${m}`); gunlukDusen++; await genislet(i); continue; }
    if (bekleme[m]) { const ms = bekleme[m] - Date.now(); delete bekleme[m]; if (ms > 0) { if (Date.now() + ms + 8000 > bitis) continue; await uyu(ms); } }
    let r, j;
    // yeni modeller uzun uzun düşünüp falı 70 saniyeye çıkarıyordu: az düşünsün
    const hizli = !hizliYok && /^gemini-3/.test(m) && !govde.generationConfig?.responseModalities && !govde.generationConfig?.speechConfig;
    const yolla = hizli ? { ...govde, generationConfig: { ...govde.generationConfig, thinkingConfig: { thinkingLevel: "low" } } } : govde;
    try {
      // ilk model en fazla 40 sn düşünebilir; kimse fal için bir buçuk dakika beklemez, sonra hızlı yedeğe geçilir (ses üretimi hariç)
      const sure = Math.max(8000, Math.min(i === 0 ? (govde.generationConfig?.speechConfig ? 100000 : ilkSure) : 45000, bitis - Date.now()));
      r = await fetch(`${env.GEMINI_TABAN || API}/models/${m}:generateContent`, { method: "POST", signal: AbortSignal.timeout(sure),
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_KEY }, body: JSON.stringify(yolla) });
      j = await r.json().catch(() => ({}));
    } catch (e) { son.push(`zaman · ${m}`); digerDusen++; continue; }
    if (k && r.ok) k.kayit.push({ m });
    const yazi = r.ok ? (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || "").join("") : "";
    // Ezber kalıp çıkarsa aynı modele bir kez, çıkan kalıplar yasaklanarak yeniden yazdırılır; ikinci de kalıplıysa daha az kalıplı olan alınır
    const kalip = r.ok && kalipBak ? kalipBul(yazi) : [];
    if (r.ok && kalipBak && kalipBak.rapor) kalip.push(...raporDisi(yazi, kalipBak.rapor).map(s => "raporda olmayan şekil: " + s));
    const govdeY = yazi.replace(/^[\s*_]*(G[ÖO]RD[ÜU]KLER[İIiı]M|PAYLA\p{L}{0,2}|[ÖO]ZET)[\s*_]*:.*$/gimu, "");
    const kisa = r.ok && kalipBak && !/Y[ÖO]NLEND[İIiı]R\s*:/iu.test(yazi) && govdeY.split(/\s+/).filter(Boolean).length < kalipBak.min;
    if (kisa) kalip.push("çok kısa: en az " + kalipBak.min + " kelime yaz");
    if (r.ok && kalip.length >= 1 && !ikinci && !kufurluMu(yazi)) {
      ikinci = true; yedek = { ok: true, j, model: m, son: [...son, `kalıp ${kalip.length} · ${m}`], n: kalip.length }; son.push(`kalıp ${kalip.length} · ${m} (${kalip.join(", ")})`);
      govde = { ...govde, systemInstruction: { parts: [{ text: govde.systemInstruction.parts[0].text + `\n\nDİKKAT: Bu falın ilk yazılışında şu ezberler çıktı, bu sefer hiçbirini ve benzerini KULLANMA: ${kalip.join("; ")}.` }] } };
      adaylar.splice(i + 1, 0, m); continue;
    }
    if (r.ok && yedek && kalip.length > yedek.n && !kufurluMu(yazi)) return yedek;
    if (r.ok && yedek && kisa && !kufurluMu(yazi)) { const yy = (yedek.j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || "").join(""); if (yy.split(/\s+/).length > yazi.split(/\s+/).length) return yedek; }   // ikinci yazılış da kısaysa uzun olan alınır
    if (r.ok && kufurluMu(yazi)) { son.push(`uygunsuz · ${m}`); if (!tekrar) { tekrar = true; adaylar.splice(i + 1, 0, m); } continue; }   // aynı modele bir kez daha yazdır, olmazsa sıradakine geç
    if (r.ok) return { ok: true, j, model: m, son };
    if (r.status === 400 && govde.generationConfig?.mediaResolution) { const { mediaResolution, ...gc } = govde.generationConfig; govde = { ...govde, generationConfig: gc }; adaylar.splice(i + 1, 0, m); son.push(`400 · ${m} · çözünürlük ayarı`); continue; }
    if (r.status === 400 && hizli) { hizliYok = true; adaylar.splice(i + 1, 0, m); son.push(`400 · ${m} · hızlı ayar`); continue; }   // model bu ayarı tanımıyorsa ayarsız dene
    if (r.status === 429) {
      const q = kotaBilgi(j);
      if (q.gunluk) {   // bugünlük bitti: gün boyu bir daha denenmez
        gunlukDusen++; son.push(`429 gün · ${m}${q.sinir ? " · sınır " + q.sinir : ""}`);
        if (k) { k.bitti.add(m); k.kayit.push({ m, bitti: true, sinir: q.sinir }); }
        await genislet(i); continue;
      }
      digerDusen++; son.push(`429 dk · ${m} · ${q.bekle ? q.bekle + " sn" : "?"}`);
      if (k) k.bekle = Math.max(k.bekle || 0, q.bekle || 20);
      if (q.bekle && q.bekle <= BEKLE_UST && !geriKondu.has(m)) { geriKondu.add(m); bekleme[m] = Date.now() + q.bekle * 1000 + 300; adaylar.push(m); }   // önce başka modeller, sonra bu model kısa beklemeyle
      await genislet(i); continue;
    }
    digerDusen++;
    son.push(`${r.status} · ${m} · ${(j.error && j.error.message || "").slice(0, 100)}`);
    if (![404, 500, 503].includes(r.status)) break;
    if (r.status !== 404 && !geriKondu.has(m)) { geriKondu.add(m); bekleme[m] = Date.now() + 2000; adaylar.splice(i + 1, 0, m); }   // Google yoğun: 2 sn sonra aynı model bir kez daha
    if (k && r.status !== 404) k.bekle = Math.max(k.bekle || 0, 15);
    await genislet(i);
  }
  return yedek || { ok: false, son, gunluk: gunlukDusen > 0 && digerDusen === 0 };
}

const IHTISAS = { kahve: ["fatos", "telve", "mualla", "sevda"], el: ["elaldi"], yildizname: ["elaldi"], ruya: ["elaldi", "telve"],
  tarot: ["kadir", "haticegul", "sevda"], niyet: ["haticegul", "mualla", "fatos"], ask: ["haticegul", "sevda", "telve"] };
const metin = (v, n) => String(v ?? "").slice(0, n);
const temizAd = v => metin(v, 40).replace(/[\r\n"`<>{}\[\]]/g, " ").trim();

// Fal ve sohbet gövdesini sunucu kurar: istemci sadece veriyi yollar, talimatı göremez ve değiştiremez.
// Kişi bir şey sorduysa (niyet) zaman verilebilir; yoksa falda zaman verilmez
const zamanVar = (tur, k) => (tur === "niyet" || /Bir de niyet tuttum/.test(k)) && !/eski sevgili|eski eş|geri d[öo]n|d[öo]ner mi|barış|ayrıl/i.test(k);
// Fotoğrafı fal yazılmadan önce ayrı ve dikkatli bir çağrıda tara (yüksek çözünürlük, düşük sıcaklık, JSON). Düşerse fal modeli kendisi bakar.
async function bakisYap(env, tur, resimler, k) {
  if (!BAKIS[tur] || !resimler.length) return null;
  const govde = { systemInstruction: { parts: [{ text: BAKIS[tur] }] },
    contents: [{ role: "user", parts: [...resimler.map(r => ({ inline_data: { mime_type: r.mime, data: r.data } })), { text: "Fotoğrafları yönteme göre tara, sadece JSON ver." }] }],
    generationConfig: { temperature: 0.2, maxOutputTokens: 3000, responseMimeType: "application/json", mediaResolution: "MEDIA_RESOLUTION_HIGH" } };
  const s = await dene(env, BAKIS_MODELLER, n => /flash/.test(n) && !/(image|tts|live|audio|preview|exp|omni)/.test(n), govde, 24000, false, 13000, k);
  if (!s.ok) return { hata: s.son };
  const yazi = (s.j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || "").join("");
  try { const j = JSON.parse(yazi.replace(/^```(?:json)?|```$/g, "").trim()); return { j, model: s.model }; } catch (e) { return { hata: ["json"] }; }
}
function falGovdesi(b, bakisRaporu = "") {   // bakış raporu sadece sunucudan gelir, istemciden asla
  const tur = TUR_AD[b.tur] ? b.tur : null; if (!tur) return null;
  const falci = IHTISAS[tur].includes(b.falci) ? b.falci : IHTISAS[tur][0];
  const resimler = (Array.isArray(b.resimler) ? b.resimler : []).slice(0, 4)
    .filter(r => r && /^image\/(jpeg|png|webp|heic|heif)$/.test(r.mime || "") && typeof r.data === "string" && r.data.length < 3e6);
  if ((tur === "kahve" || tur === "el") && !resimler.length) return null;
  const kullanici = metin(b.kullanici, 4000); if (!kullanici.trim()) return null;
  return { tur, falci, govde: {
    systemInstruction: { parts: [{ text: falSistemi({ tur, falci, ad: temizAd(b.ad), dogum: b.dogum, zaman: zamanVar(tur, kullanici), bakis: bakisRaporu, hafizaListe: tur !== "ask" && Array.isArray(b.hafiza) ? b.hafiza.slice(0, 6) : [] }) }] },
    contents: [{ role: "user", parts: [...resimler.map(r => ({ inline_data: { mime_type: r.mime, data: r.data } })), { text: kullanici }] }],
    generationConfig: { temperature: 1.0, maxOutputTokens: 12000 } } };
}
function sohbetGovdesi(b) {
  const tur = TUR_AD[b.tur] ? b.tur : null; if (!tur) return null;
  const falci = IHTISAS[tur].includes(b.falci) ? b.falci : IHTISAS[tur][0];
  const fal = metin(b.fal, 12000), soru = metin(b.soru, 400);
  if (!fal.trim() || !soru.trim()) return null;
  const gecmis = (Array.isArray(b.gecmis) ? b.gecmis : []).slice(0, 4);
  return { tur, falci, govde: {
    systemInstruction: { parts: [{ text: sohbetSistemi({ tur, falci, ad: temizAd(b.ad) }) }] },
    contents: [ { role: "user", parts: [{ text: `${TUR_AD[tur]} için falıma bakar mısın?` }] }, { role: "model", parts: [{ text: fal }] },
      ...gecmis.flatMap(m => [{ role: "user", parts: [{ text: metin(m && m.s, 400) || "..." }] }, { role: "model", parts: [{ text: metin(m && m.c, 4000) || "..." }] }]),
      { role: "user", parts: [{ text: soru + (b.son ? "\n\n(Uygulama notu: bu, bu fal için son sorusu. Cevabını sıcak bir şekilde kapat; 'yeni fal' önerme.)" : "") }] } ],
    generationConfig: { temperature: 0.95, maxOutputTokens: 8000 } } };
}

// Kemal'e özel anahtar: GitHub gizli değişkeninden Worker'a yüklenir; tanınınca cihaz, adres ve günlük tavan sayılmaz (dakika sınırı kalır)
async function ozelMi(env, v) {
  if (!env.OZEL_ANAHTAR || typeof v !== "string" || v.length < 12 || v.length > 200) return false;
  const [a, b] = await Promise.all([v, env.OZEL_ANAHTAR].map(async x => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(x)))));
  return crypto.subtle.timingSafeEqual ? crypto.subtle.timingSafeEqual(a, b) : a.every((x, i) => x === b[i]);
}
async function isle(req, env, ctx) {
  const origin = req.headers.get("Origin") || "";
  const izin = IZINLI.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  const cors = { "Access-Control-Allow-Origin": izin ? origin : IZINLI[0], "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
  const yanit = (o, s = 200, ek = {}) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json; charset=utf-8", ...ek } });
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });

  const url = new URL(req.url);
  // Ön kapı: aynı adresten dakikada 30'dan fazla istek sayaca bile ulaşmaz
  const ip = req.headers.get("CF-Connecting-IP") || "?";
  if (env.HIZ) { const { success } = await env.HIZ.limit({ key: ip }); if (!success) return yanit({ hata: "yogun" }, 429, { "Retry-After": "60" }); }
  const sayac = env.SAYAC_DO.get(env.SAYAC_DO.idFromName("genel"));
  const g = gun();

  if (req.method === "GET" && url.pathname === "/durum") {
    const gg = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("gun") || "") ? url.searchParams.get("gun") : g;
    return yanit({ gun: gg, ...(await sayac.durum(gg)), tavan: TOPLAM_GUNLUK, gemini: await sayac.modelDurum(pasifikGun(), MODELLER) }, 200, { "Cache-Control": "public, max-age=30" });
  }
  if (req.method === "GET" && url.pathname === "/ozet") {
    // Önbellekli: sayfayı yenileyip duran biri sayacı yoramaz
    const html = (req.headers.get("Accept") || "").includes("text/html");
    const anahtar = new Request("https://ozet.onbellek/" + (html ? "html" : "json"));
    const onb = await caches.default.match(anahtar);
    if (onb) return onb;
    const cevap = ozetCevap({ ...(await sayac.ozet()), gemini: await sayac.modelDurum(pasifikGun(), MODELLER) }, html, yanit);
    ctx.waitUntil(caches.default.put(anahtar, cevap.clone()).catch(() => {}));
    return cevap;
  }
  if (req.method !== "POST" || !["/fal", "/ses"].includes(url.pathname)) return yanit({ hata: "yok" }, 404);
  if (!izin) return yanit({ hata: "izin" }, 403);
  if (+(req.headers.get("Content-Length") || 0) > GOVDE_SINIR) return yanit({ hata: "buyuk" }, 413);
  let b; try { const t = await req.text(); if (t.length > GOVDE_SINIR) return yanit({ hata: "buyuk" }, 413); b = JSON.parse(t); } catch (e) { return yanit({ hata: "bozuk" }, 400); }
  if (!b || typeof b !== "object") return yanit({ hata: "bozuk" }, 400);
  const cihaz = String(b.cihaz || "").slice(0, 64);
  if (!/^[a-z0-9-]{8,64}$/i.test(cihaz)) return yanit({ hata: "bozuk" }, 400);
  // İnternet adresi saklanmaz: günlük değişen tuzla özetlenir, ertesi gün eşleştirilemez
  const ipk = (await sha(ip + "|" + g + "|neyse-halin")).slice(0, 20);
  const dk = Math.floor(Date.now() / 60000);
  const ozel = await ozelMi(env, b.ozel);
  const red = a => a.hata === "limit" ? yanit({ hata: "limit", hak: a.hak, mod: a.mod }, 429)
    : a.hata === "sesizin" ? yanit({ hata: "sesizin" }, 403) : yanit({ hata: a.hata }, 429);

  // ---------------------------------------------------------------- sesli okuma
  if (url.pathname === "/ses") {
    const metin = String(b.metin || "").slice(0, 1600), falci = FALCILAR.includes(b.falci) ? b.falci : "fatos";
    if (metin.trim().length < 2) return yanit({ hata: "bozuk" }, 400);
    const anahtar = new Request("https://ses.onbellek/" + await sha(falci + "|" + metin));
    const onb = await caches.default.match(anahtar);
    if (onb) return new Response(onb.body, { status: 200, headers: { ...cors, "Content-Type": "application/json; charset=utf-8" } });
    // Ses sadece bugün fal baktırmış telefonlara ve günlük sınırla
    const a = await sayac.ayir({ gun: g, cihaz, ipk, mod: "ses", dk, ozel });
    if (!a.ok) return red(a);
    const iade = () => ctx.waitUntil(sayac.iade({ gun: g, cihaz, ipk, mod: "ses", ozel }).catch(() => {}));
    const govde = { contents: [{ role: "user", parts: [{ text: `Aşağıdaki Türkçe fal yorumunu ${TARZ[falci]} seslendir:\n\n` + metin }] }],
      generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: SESLER[falci] } } } } };
    const s = await dene(env, SES_MODELLER, n => /tts/.test(n), govde, 60000);
    if (!s.ok) { iade(); console.log("ses", s.son.join(" | ")); return yanit({ hata: "ses" }, s.son.every(x => x.startsWith("429")) ? 429 : 502); }
    const p = (s.j.candidates?.[0]?.content?.parts || []).find(x => x.inlineData || x.inline_data);
    const d = p && (p.inlineData || p.inline_data);
    if (!d) { iade(); return yanit({ hata: "ses" }, 502); }
    const cevap = yanit({ data: d.data, mime: d.mimeType || d.mime_type });
    ctx.waitUntil(caches.default.put(anahtar, new Response(cevap.clone().body, { headers: { "Cache-Control": "public, max-age=604800", "Content-Type": "application/json" } })).catch(() => {}));
    return cevap;
  }

  // ---------------------------------------------------------------- fal ve sohbet
  const sohbet = b.mod === "sohbet", mod = sohbet ? "sohbet" : "fal";
  let kur = sohbet ? sohbetGovdesi(b) : falGovdesi(b);
  if (!kur) return yanit({ hata: "bozuk" }, 400);

  // Google kotası: bugün biten modeller ve kalan tahmini. Hepsi bittiyse hak harcanmadan açılış saati söylenir
  const pg = pasifikGun(), md = await sayac.modelDurum(pg, MODELLER);
  const k = { bitti: new Set(md.bitti), kayit: [], bekle: 0 };
  const kotaYanit = () => yanit({ hata: "kota", acilis: acilisZamani() }, 429);
  if (MODELLER.every(m => k.bitti.has(m))) return kotaYanit();
  // Tasarruf: kalan kota azaldıysa fotoğraf ayrı taranmaz ve fal yeniden yazdırılmaz (fal tek istekle çıkar)
  const tasarruf = md.tasarruf;

  // Hak önce ayrılır (aynı anda gelen yüz istek de sınırı aşamaz), cevap gelmezse geri verilir
  const a = await sayac.ayir({ gun: g, cihaz, ipk, mod, dk, ozel });
  if (!a.ok) return red(a);
  const iade = () => ctx.waitUntil(sayac.iade({ gun: g, cihaz, ipk, mod, ozel }).catch(() => {}));
  const kaydet = () => { if (k.kayit.length) ctx.waitUntil(sayac.modelKaydet(pg, k.kayit).catch(e => console.log("model sayaç", e))); };

  // Fotoğraflı fallarda önce bakış: rapor fal istemine girer
  let bak = null;
  // Yarı yapay zekâ: tasarrufta (ya da denemede istenince) kahve fincanı taranır, falı falcının parçaları dizer: fal tek istekle çıkar
  const yari = !sohbet && kur.tur === "kahve" && hazirVar(kur.falci) && (tasarruf || (cihaz.startsWith("deneme-") && b.havuz === true));
  if (!sohbet && (!tasarruf || yari) && (kur.tur === "kahve" || kur.tur === "el")) {
    bak = await bakisYap(env, kur.tur, kur.govde.contents[0].parts.filter(p => p.inline_data).map(p => ({ mime: p.inline_data.mime_type, data: p.inline_data.data })), k);
    if (bak && bak.j) kur = falGovdesi(b, bakisMetni(kur.tur, bak.j));
  }
  // Kahve falı önce büyük modelle (40 sn sınır); yetişmezse ya da kotası bittiyse hızlı modele düşer. Tasarruf modunda doğrudan hızlı model.
  const kahveBuyuk = kur.tur === "kahve" && !sohbet && !tasarruf;
  const cfModel = cihaz.startsWith("deneme-") && /^@cf\/[\w.\/-]+$/.test(String(b.cfmodel || "")) ? b.cfmodel : "";   // yalnız denemede
  const hazir = () => kur.tur === "kahve" && bak?.j && hazirVar(kur.falci) ? hazirFal({ falci: kur.falci, ad: temizAd(b.ad), b: bak.j, kullanici: String(b.kullanici || ""),
    gecmis: (Array.isArray(b.hg) ? b.hg : []).slice(0, 150).map(x => String(x).slice(0, 40)) }) : null;
  let h = yari ? hazir() : null;
  if (h && h.yonlendir) { kaydet(); iade(); return yanit({ metin: h.metin, yonlendir: h.yonlendir, bitti: "" }); }
  const s = h ? { ok: true, j: {}, son: ["hazır"], model: "hazir" } : cfModel ? await cfYaz(env, cfModel, kur.govde) : await dene(env, kahveBuyuk ? ["gemini-3.5-flash", ...MODELLER.filter(x => x !== "gemini-3.5-flash")] : MODELLER, n => /flash/.test(n) && !/(image|tts|live|audio|preview|exp|omni)/.test(n), kur.govde, 150000, sohbet || tasarruf ? false : { min: kur.falci === "kadir" ? 60 : kur.tur === "yildizname" ? 160 : kur.tur === "kahve" ? (bak?.j?.bolgeler?.length >= 4 ? 180 : 150) : 130, rapor: kur.tur === "kahve" && bak?.j ? [bak.j.ana, bak.j.genel, ...(bak.j.yan || []), bak.j.bag, ...(bak.j.bolgeler || []).flatMap(x => [x.doku, x.sekil])].join(" ").toLocaleLowerCase("tr-TR") : "" }, kahveBuyuk ? 40000 : 25000, k);
  kaydet();
  if (!s.ok && (h = hazir()) && !h.yonlendir) { s.ok = true; s.j = {}; s.model = "hazir"; }   // fal yazılamadı ama fincan tarandı: falcının parçaları diziyor
  if (!s.ok) {
    iade(); console.log("fal", s.son.join(" | "));
    if (s.gunluk) return kotaYanit();
    const bekle = Math.min(45, Math.max(10, Math.ceil(k.bekle || 20)));
    return yanit({ hata: "yogun", bekle, ayrinti: s.son.join(" | ").slice(0, 600) }, 503, { "Retry-After": String(bekle) });
  }
  const aday = s.j.candidates?.[0];
  let metin = h && !h.yonlendir ? h.metin : (aday?.content?.parts || []).filter(p => !p.thought).map(p => p.text || "").join("").trim();
  metin = hitapTemizle(metin);   // yasak hitaplar modelden kaçtıysa temizlenir
  // Gizli bakış satırı kullanıcıya gösterilmez; site hafızaya yazar
  let gordu = bak && bak.j ? bakisOzet(kur.tur, bak.j) : "";
  metin = metin.replace(/^[\s*_]*G[ÖO]RD[ÜU]KLER[İIiı]M[\s*_]*:\s*(.*)$\n?/imu, (m, x) => { if (!gordu) gordu = x.replace(/[*_]+/g, "").trim().slice(0, 300); return ""; }).trim();
  metin = metin.replace(/^[\s*_]*PAYLA\p{L}{0,2}[\s*_]*:/gimu, "\nPAYLAŞ:").replace(/,(?=\p{L})/gu, ", ").trim();   // "PAYLAZ:" gibi bozuk etiketler
  // Paylaşım kartında zaman ya da vaat olmasın: varsa satır düşer, site özet cümlesine döner
  metin = metin.replace(/^PAYLAŞ:.*$/gimu, x => kalipBul(x).length || /(?<!\p{L})(?:(?:gün|hafta|ay|yıl|saat)\p{L}*\s+(?:içinde|sonra|kalmadan|varmadan|dolmadan)|bu (?:yıl|ay|hafta)|alınacak|olacak|yılbaşı|bayram|ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık|kesin|garanti|tapu|zengin)/iu.test(x) ? "" : x).trim();
  const pz = kur.tur === "ask" && String(b.kullanici || "").match(/uyum puanı: %(\d{2})/);
  if (pz) metin = metin.replace(/(%\s?|yüzde\s)(\d{1,3})\b/gi, (m, on, n) => n === pz[1] ? m : on + pz[1]);   // puan uygulamanınkiyle aynı kalsın
  if (!metin) { iade(); return yanit({ hata: "bos", neden: aday?.finishReason || s.j.promptFeedback?.blockReason || "?" }, 502); }

  // Yanlış fotoğraf (fincan yerine el gibi): fal sayılmaz, hak geri verilir, site doğru falcıya götürür
  const yon = mod === "fal" && (kur.tur === "kahve" || kur.tur === "el") ? metin.match(/^[\s*_"“]*Y[ÖO]NLEND[İIiı]R[\s*_]*:[\s*_"“]*(el|kahve|yok)\b.*$/imu) : null;
  if (yon) {
    metin = metin.replace(/^[\s*_"“]*(Y[ÖO]NLEND[İIiı]R|PAYLA[ŞS]|[ÖO]ZET)[\s*_]*:.*$/gimu, "").trim().slice(0, 700);
    const hedef = yon[1].toLowerCase(); iade();
    return yanit({ metin: metin || "Bu fotoğrafta aradığımı göremedim.", yonlendir: hedef === kur.tur ? "yok" : hedef, bitti: "" });
  }
  ctx.waitUntil(sayac.basari({ gun: g, cihaz, mod, tur: kur.tur, falci: kur.falci }).catch(e => console.log("sayac", e)));
  return yanit({ ...(h && h.ids ? { hp: h.ids } : {}), ...(cihaz.startsWith("deneme-") ? { model: s.model, denenen: s.son, tasarruf, bakis: bak ? (bak.j ? { model: bak.model, rapor: bak.j } : { hata: bak.hata }) : null } : {}), ...(gordu ? { gordu } : {}), metin, bitti: aday?.finishReason || "", kalan: Math.max(0, a.hak - a.cn - 1) });
}

// ---------------------------------------------------------------- sayaç: tek bir Durable Object (SQLite), işlemler sırayla ve kesin
export class Sayac extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    ctx.blockConcurrencyWhile(async () => {
      this.sql.exec(`CREATE TABLE IF NOT EXISTS hak (gun TEXT, anahtar TEXT, n INTEGER, PRIMARY KEY (gun, anahtar));
        CREATE TABLE IF NOT EXISTS gunluk (gun TEXT PRIMARY KEY, veri TEXT);
        CREATE TABLE IF NOT EXISTS cihaz (id TEXT PRIMARY KEY, ilk TEXT);
        CREATE TABLE IF NOT EXISTS ayar (k TEXT PRIMARY KEY, v TEXT);`);
      if (!this.sql.exec("SELECT v FROM ayar WHERE k = 'kv'").toArray().length) await this.kvAktar();
    });
  }
  // Eski KV sayaçlarını bir kereliğine içeri al
  async kvAktar() {
    try {
      const kv = this.env.SAYAC; let cursor;
      if (kv) for (let i = 0; i < 10; i++) {
        const r = await kv.list({ prefix: "t:", cursor });
        for (const k of r.keys) { const v = await kv.get(k.name); if (v) this.sql.exec("INSERT OR IGNORE INTO gunluk VALUES (?, ?)", k.name.slice(2), v); }
        if (r.list_complete) break; cursor = r.cursor;
      }
    } catch (e) { console.log("kv aktarım", e); }
    this.sql.exec("INSERT OR REPLACE INTO ayar VALUES ('kv', '1')");
  }
  say(gun, k) { const r = this.sql.exec("SELECT n FROM hak WHERE gun = ? AND anahtar = ?", gun, k).toArray(); return r.length ? r[0].n : 0; }
  ekle(gun, k, d) { this.sql.exec("INSERT INTO hak VALUES (?, ?, ?) ON CONFLICT (gun, anahtar) DO UPDATE SET n = MAX(0, n + ?)", gun, k, Math.max(0, d), d); }
  kurallar({ cihaz, ipk, mod, dk, ozel }) {
    if (ozel) return dk !== undefined ? [[`d:${mod}:o:${dk}`, DAKIKA[mod] * 2, "yogun"]] : [];   // özel anahtar: sadece dakika sınırı
    const k = mod === "sohbet" ? [["s:" + cihaz, SOHBET_GUNLUK, "limit"], ["is:" + ipk, IP_SOHBET, "yogun"]]
      : mod === "ses" ? [["v:" + cihaz, SES_GUNLUK, "seslimit"]]
      : [["c:" + cihaz, CIHAZ_GUNLUK, "limit"], ["if:" + ipk, IP_FAL, "yogun"]];
    if (dk !== undefined) k.push([`d:${mod}:${ipk}:${dk}`, DAKIKA[mod], "yogun"]);
    return k;
  }
  ayir(o) {
    const { gun, cihaz, mod } = o, k = this.kurallar(o);
    if (o.ozel) { for (const [a, sinir, hata] of k) if (this.say(gun, a) >= sinir) return { ok: false, hata, hak: sinir, mod }; for (const [a] of k) this.ekle(gun, a, 1); return { ok: true, cn: 0, hak: 999 }; }
    if (mod === "ses" && this.say(gun, "c:" + cihaz) < 1) return { ok: false, hata: "sesizin" };
    for (const [a, sinir, hata] of k) { const n = this.say(gun, a); if (n >= sinir) return { ok: false, hata, hak: sinir, mod }; }
    if (mod !== "ses" && this.say(gun, "toplam") >= TOPLAM_GUNLUK) return { ok: false, hata: "tavan" };
    const cn = this.say(gun, k[0][0]);
    for (const [a] of k) this.ekle(gun, a, 1);
    if (mod !== "ses") this.ekle(gun, "toplam", 1);
    if (Math.random() < 0.03) { const eski = new Date(Date.parse(gun) - 3 * 864e5).toISOString().slice(0, 10); this.sql.exec("DELETE FROM hak WHERE gun < ?", eski); }
    return { ok: true, cn, hak: k[0][1] };
  }
  iade(o) {   // cevap gelmediyse hak geri verilir (dakika sınırı hariç: art arda hata yağdıran da yavaşlasın)
    const { gun, mod } = o;
    for (const [a] of this.kurallar({ ...o, dk: undefined })) this.ekle(gun, a, -1);
    if (mod !== "ses" && !o.ozel) this.ekle(gun, "toplam", -1);
    return true;
  }
  // Google kotası: Pasifik günü başına model kullanımı (g:), biten modeller (b:), öğrenilen günlük sınır (ayar sinir:)
  modelKaydet(pg, kayit) {
    for (const x of kayit) {
      if (x.bitti) { this.ekle(pg, "b:" + x.m, 1); if (x.sinir > 0) this.sql.exec("INSERT OR REPLACE INTO ayar VALUES (?, ?)", "sinir:" + x.m, String(x.sinir)); }
      else this.ekle(pg, "g:" + x.m, 1);
    }
    return true;
  }
  modelDurum(pg, modeller) {
    const satir = this.sql.exec("SELECT anahtar, n FROM hak WHERE gun = ? AND (anahtar LIKE 'g:%' OR anahtar LIKE 'b:%')", pg).toArray();
    const kullanim = {}, bitti = [];
    for (const r of satir) { const m = r.anahtar.slice(2); if (r.anahtar[0] === "g") kullanim[m] = r.n; else if (r.n > 0) bitti.push(m); }
    const sinir = {};
    for (const r of this.sql.exec("SELECT k, v FROM ayar WHERE k LIKE 'sinir:%'").toArray()) sinir[r.k.slice(6)] = +r.v;
    let toplam = 0, kalan = 0;
    for (const m of [...new Set(modeller)]) {
      const s = sinir[m] || VARSAYILAN_MODEL_GUNLUK; toplam += s;
      if (!bitti.includes(m)) kalan += Math.max(0, s - (kullanim[m] || 0));
    }
    const harcanan = Object.values(kullanim).reduce((a, b) => a + b, 0);
    return { pasifikGun: pg, harcanan, kalanTahmin: kalan, toplamTahmin: toplam, tasarruf: kalan < toplam * TASARRUF_ORAN, kullanim, bitti, sinir, acilis: acilisZamani() };
  }
  basari({ gun, cihaz, mod, tur, falci }) {
    if (cihaz.startsWith("deneme-")) return true;    // GitHub Actions denemeleri istatistiğe girmez
    const r = this.sql.exec("SELECT veri FROM gunluk WHERE gun = ?", gun).toArray();
    let t; try { t = JSON.parse(r.length ? r[0].veri : "{}"); } catch (e) { t = {}; }
    t.n = t.n || 0; t.sohbet = t.sohbet || 0; t.tur = t.tur || {}; t.falci = t.falci || {};
    if (mod === "sohbet") t.sohbet++;
    else {
      t.n++; t.tur[tur] = (t.tur[tur] || 0) + 1; t.falci[falci] = (t.falci[falci] || 0) + 1;
      t.kisi = this.sql.exec("SELECT COUNT(*) AS k FROM hak WHERE gun = ? AND anahtar LIKE 'c:%' AND anahtar NOT LIKE 'c:deneme-%' AND n > 0", gun).toArray()[0].k;
      if (this.sql.exec("INSERT OR IGNORE INTO cihaz VALUES (?, ?)", cihaz, gun).rowsWritten > 0) t.yeni = (t.yeni || 0) + 1;
    }
    this.sql.exec("INSERT OR REPLACE INTO gunluk VALUES (?, ?)", gun, JSON.stringify(t));
    return true;
  }
  durum(gun) {
    const r = this.sql.exec("SELECT veri FROM gunluk WHERE gun = ?", gun).toArray();
    let t; try { t = JSON.parse(r.length ? r[0].veri : '{"n":0}'); } catch (e) { t = { n: 0 }; }
    return t;
  }
  ozet() {
    const gunler = this.sql.exec("SELECT gun, veri FROM gunluk ORDER BY gun DESC LIMIT 90").toArray().reverse();
    const telefon = this.sql.exec("SELECT COUNT(*) AS k FROM cihaz").toArray()[0].k;
    return { telefon, gunler: gunler.map(x => { try { return { gun: x.gun, ...JSON.parse(x.veri) }; } catch (e) { return { gun: x.gun }; } }) };
  }
}

// ---------------------------------------------------------------- özet sayfası
function geminiTablo(g, e) {
  if (!g) return "<p><small>Henüz yok</small></p>";
  const modeller = [...new Set([...Object.keys(g.kullanim || {}), ...(g.bitti || [])])];
  const sat = modeller.map(m => `<tr><td>${e(m)}</td><td>${(g.kullanim || {})[m] || 0}</td><td>${(g.sinir || {})[m] || "?"}</td><td>${(g.bitti || []).includes(m) ? "doldu" : "açık"}</td></tr>`).join("");
  const saat = new Date(g.acilis).toLocaleTimeString("tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" });
  return `<div class="k"><div><b>${g.harcanan}</b>Gemini isteği</div><div><b>~${g.kalanTahmin}</b>kalan (tahmin)</div><div><b>${g.tasarruf ? "açık" : "kapalı"}</b>tasarruf modu</div></div>
<table style="margin-top:10px"><tr><th>Model</th><th>İstek</th><th>Sınır</th><th>Durum</th></tr>${sat || "<tr><td>Bugün istek yok</td><td></td><td></td><td></td></tr>"}</table>
<p><small>Google kotayı her gün ${saat}'de (TR) sıfırlar. Sınır "?" ise henüz öğrenilmedi, model başına ${VARSAYILAN_MODEL_GUNLUK} varsayılır.</small></p>`;
}
const AD = { fatos: "Fatoş", elaldi: "Hoca Elaldı", haticegul: "Hatice Gül", telve: "Telve Teyze", kadir: "Kadir", mualla: "Mualla", sevda: "Sevda" };
function ozetCevap(v, html, yanit) {
  const o = { fal: 0, sohbet: 0, telefon: v.telefon, tur: {}, falci: {}, gunler: [], gemini: v.gemini };
  for (const t of v.gunler) {
    const n = (t.n || 0) - ((t.tur || {}).deneme || 0), s = t.sohbet || 0;
    o.fal += n; o.sohbet += s;
    for (const [a, x] of Object.entries(t.tur || {})) if (a !== "deneme") o.tur[a] = (o.tur[a] || 0) + x;
    for (const [a, x] of Object.entries(t.falci || {})) if (a !== "deneme") o.falci[a] = (o.falci[a] || 0) + x;
    o.gunler.push({ gun: t.gun, fal: n, sohbet: s, kisi: t.kisi ?? null, yeni: t.yeni ?? null });
  }
  if (!html) return yanit(o, 200, { "Cache-Control": "public, max-age=300" });
  const e = x => String(x).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const sat = (obj, ad = {}) => Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([a, x]) => `<tr><td>${e(ad[a] || a)}</td><td>${x}</td></tr>`).join("");
  const gun = o.gunler.slice().reverse().map(d => `<tr><td>${d.gun}</td><td>${d.fal}</td><td>${d.sohbet}</td><td>${d.kisi ?? "–"}</td><td>${d.yeni ?? "–"}</td></tr>`).join("");
  const sayfa = `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Neyse Halin · Sayaç</title>
<style>body{font:16px system-ui,sans-serif;background:#f6ebdc;color:#4a2a14;margin:0;padding:18px}h1{font-size:22px;margin:0 0 14px}h2{font-size:16px;margin:22px 0 8px}
.k{display:flex;gap:10px;flex-wrap:wrap}.k div{background:#fff8ef;border:1px solid #e2cfb6;border-radius:12px;padding:12px 14px;flex:1;min-width:90px}.k b{display:block;font-size:28px;color:#b87333}
table{width:100%;border-collapse:collapse;background:#fff8ef;border-radius:12px;overflow:hidden}td,th{padding:8px 10px;border-bottom:1px solid #eadbc6;text-align:left}th{background:#2b5d7a;color:#fff;font-weight:600}td:not(:first-child),th:not(:first-child){text-align:right}small{color:#8a6a50}</style>
<h1>☕ Neyse Halin · Sayaç</h1>
<div class="k"><div><b>${o.fal}</b>fal</div><div><b>${o.sohbet}</b>sohbet sorusu</div><div><b>${o.telefon}</b>farklı telefon</div></div>
<h2>Google kotası (bugün)</h2>${geminiTablo(o.gemini, e)}
<h2>Gün gün</h2><table><tr><th>Gün</th><th>Fal</th><th>Sohbet</th><th>Kişi</th><th>Yeni</th></tr>${gun}</table>
<h2>Fal türleri</h2><table>${sat(o.tur, { kahve: "Kahve", el: "El", yildizname: "Yıldızname", ruya: "Rüya", tarot: "Tarot", niyet: "Niyet" }) || "<tr><td>Henüz yok</td></tr>"}</table>
<h2>Falcılar</h2><table>${sat(o.falci, AD) || "<tr><td>Henüz yok</td></tr>"}</table>
<p><small>5 dakikada bir yenilenir. "Farklı telefon" ve "kişi/yeni" 15 Aralık 2026'dan itibaren sayılıyor. Deneme istekleri sayılmaz.</small></p></html>`;
  return new Response(sayfa, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY" } });
}

export default {
  async fetch(req, env, ctx) {
    try { return await isle(req, env, ctx); }
    catch (e) {
      console.log("hata", e && e.stack || e);
      return new Response(JSON.stringify({ hata: "sunucu" }), { status: 503,
        headers: { "Access-Control-Allow-Origin": IZINLI[0], "Vary": "Origin", "Content-Type": "application/json" } });
    }
  }
};
