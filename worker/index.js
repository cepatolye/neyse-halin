// Neyse Halin aracı sunucusu: Gemini anahtarı ve falcı talimatları burada gizli durur.
import { falSistemi, sohbetSistemi, TUR_AD } from "./istemler.js";
const IZINLI = ["https://cepatolye.github.io"];
const MODELLER = ["gemini-3.5-flash", "gemini-2.5-flash", "gemini-3.5-flash-lite", "gemini-2.5-flash-lite"];
const SES_MODELLER = ["gemini-3.5-flash-tts", "gemini-2.5-flash-tts", "gemini-2.5-flash-preview-tts", "gemini-2.5-flash-lite-preview-tts"];
const TURLER = ["kahve", "el", "tarot", "ruya", "yildizname", "niyet"];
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
const TOPLAM_GUNLUK = 400;   // fal + soru, herkes için günlük tavan (KV ücretsiz yazma sınırına göre)
const API = "https://generativelanguage.googleapis.com/v1beta";

const gun = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10); // Türkiye günü

async function sha(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}

async function modelListesi(env, suzgec) {
  const r = await fetch(`${API}/models?pageSize=200`, { headers: { "x-goog-api-key": env.GEMINI_KEY }, signal: AbortSignal.timeout(10000) });
  const j = await r.json().catch(() => ({}));
  return (j.models || []).filter(x => (x.supportedGenerationMethods || []).includes("generateContent"))
    .map(x => x.name.replace("models/", "")).filter(suzgec).sort((x, y) => y.localeCompare(x));
}

// Sırayla modelleri dener; hepsi düşerse Google'ın güncel listesinden uygunları ekler. Toplam süre sınırlı.
async function dene(env, ilk, suzgec, govde, butce = 150000) {
  const son = [], adaylar = [...ilk], bitis = Date.now() + butce; let liste = false;
  for (let i = 0; i < adaylar.length && i < 7 && Date.now() < bitis; i++) {
    const m = adaylar[i];
    let r, j;
    try {
      // ilk model en fazla 100 sn düşünebilir; geri kalan süre yedek (daha hızlı) modellere kalır
      const sure = Math.max(8000, Math.min(i === 0 ? 100000 : 60000, bitis - Date.now()));
      r = await fetch(`${API}/models/${m}:generateContent`, { method: "POST", signal: AbortSignal.timeout(sure),
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_KEY }, body: JSON.stringify(govde) });
      j = await r.json().catch(() => ({}));
    } catch (e) { son.push(`zaman · ${m}`); continue; }
    if (r.ok) return { ok: true, j, model: m };
    son.push(`${r.status} · ${m} · ${(j.error && j.error.message || "").slice(0, 100)}`);
    if (![429, 404, 500, 503].includes(r.status)) break;
    if (!liste && i === adaylar.length - 1) {
      liste = true;
      try { (await modelListesi(env, suzgec)).forEach(n => { if (!adaylar.includes(n)) adaylar.push(n); }); } catch (e) {}
    }
  }
  return { ok: false, son };
}

const IHTISAS = { kahve: ["fatos", "telve", "mualla", "sevda"], el: ["elaldi"], yildizname: ["elaldi"], ruya: ["elaldi", "telve"],
  tarot: ["kadir", "haticegul", "sevda"], niyet: ["haticegul", "mualla", "fatos"] };
const metin = (v, n) => String(v ?? "").slice(0, n);

// Fal ve sohbet gövdesini sunucu kurar: istemci sadece veriyi yollar, talimatı göremez ve değiştiremez.
function falGovdesi(b) {
  const tur = TUR_AD[b.tur] ? b.tur : null; if (!tur) return null;
  const falci = IHTISAS[tur].includes(b.falci) ? b.falci : IHTISAS[tur][0];
  const resimler = (Array.isArray(b.resimler) ? b.resimler : []).slice(0, 4)
    .filter(r => r && /^image\/(jpeg|png|webp|heic|heif)$/.test(r.mime || "") && typeof r.data === "string" && r.data.length < 6e6);
  if ((tur === "kahve" || tur === "el") && !resimler.length) return null;
  const kullanici = metin(b.kullanici, 4000); if (!kullanici.trim()) return null;
  return { tur, falci, govde: {
    systemInstruction: { parts: [{ text: falSistemi({ tur, falci, ad: b.ad, dogum: b.dogum, hafizaListe: Array.isArray(b.hafiza) ? b.hafiza.slice(0, 6) : [] }) }] },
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
    systemInstruction: { parts: [{ text: sohbetSistemi({ tur, falci, ad: b.ad }) }] },
    contents: [ { role: "user", parts: [{ text: `${TUR_AD[tur]} için falıma bakar mısın?` }] }, { role: "model", parts: [{ text: fal }] },
      ...gecmis.flatMap(m => [{ role: "user", parts: [{ text: metin(m && m.s, 400) || "..." }] }, { role: "model", parts: [{ text: metin(m && m.c, 4000) || "..." }] }]),
      { role: "user", parts: [{ text: soru + (b.son ? "\n\n(Uygulama notu: bu, bu fal için son sorusu. Cevabını sıcak bir şekilde kapat; 'yeni fal' önerme.)" : "") }] } ],
    generationConfig: { temperature: 0.95, maxOutputTokens: 8000 } } };
}

async function isle(req, env, ctx) {
  const origin = req.headers.get("Origin") || "";
  const izin = IZINLI.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  const cors = { "Access-Control-Allow-Origin": izin ? origin : IZINLI[0], "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
  const yanit = (o, s = 200, ek = {}) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json; charset=utf-8", ...ek } });
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });

  const url = new URL(req.url);
  if (req.method === "GET" && url.pathname === "/durum") {
    const g = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("gun") || "") ? url.searchParams.get("gun") : gun();
    let t = { n: 0 }; try { t = JSON.parse((await env.SAYAC.get("t:" + g)) || '{"n":0}'); } catch (e) {}
    return yanit({ gun: g, ...t, tavan: TOPLAM_GUNLUK });
  }
  if (req.method === "GET" && url.pathname === "/ozet") return ozet(env, req, yanit);
  if (req.method !== "POST" || !["/fal", "/ses"].includes(url.pathname)) return yanit({ hata: "yok" }, 404);
  if (!izin) return yanit({ hata: "izin" }, 403);
  let b; try { b = await req.json(); } catch (e) { return yanit({ hata: "bozuk" }, 400); }
  const cihaz = String(b.cihaz || "").slice(0, 64);
  if (!/^[a-z0-9-]{8,64}$/i.test(cihaz)) return yanit({ hata: "bozuk" }, 400);
  const g = gun();

  // ---------------------------------------------------------------- sesli okuma
  if (url.pathname === "/ses") {
    const metin = String(b.metin || "").slice(0, 1600), falci = FALCILAR.includes(b.falci) ? b.falci : "fatos";
    if (metin.trim().length < 2) return yanit({ hata: "bozuk" }, 400);
    const anahtar = new Request("https://ses.onbellek/" + await sha(falci + "|" + metin));
    const onb = await caches.default.match(anahtar);
    if (onb) return new Response(onb.body, { status: 200, headers: { ...cors, "Content-Type": "application/json; charset=utf-8" } });
    // Ses sadece bugün fal baktırmış telefonlara: rastgele kimlikle ses aracı olarak kullanılamasın
    if (!(await env.SAYAC.get(`c:${g}:${cihaz}`))) return yanit({ hata: "sesizin" }, 403);
    const govde = { contents: [{ role: "user", parts: [{ text: `Aşağıdaki Türkçe fal yorumunu ${TARZ[falci]} seslendir:\n\n` + metin }] }],
      generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: SESLER[falci] } } } } };
    const s = await dene(env, SES_MODELLER, n => /tts/.test(n), govde, 60000);
    if (!s.ok) { console.log("ses", s.son.join(" | ")); return yanit({ hata: "ses" }, s.son.every(x => x.startsWith("429")) ? 429 : 502); }
    const p = (s.j.candidates?.[0]?.content?.parts || []).find(x => x.inlineData || x.inline_data);
    const d = p && (p.inlineData || p.inline_data);
    if (!d) return yanit({ hata: "ses" }, 502);
    const cevap = yanit({ data: d.data, mime: d.mimeType || d.mime_type });
    ctx.waitUntil(caches.default.put(anahtar, new Response(cevap.clone().body, { headers: { "Cache-Control": "public, max-age=604800", "Content-Type": "application/json" } })).catch(() => {}));
    return cevap;
  }

  // ---------------------------------------------------------------- fal ve sohbet
  const sohbet = b.mod === "sohbet";
  const kur = sohbet ? sohbetGovdesi(b) : falGovdesi(b);
  if (!kur) return yanit({ hata: "bozuk" }, 400);
  const govde = kur.govde;

  const ck = `${sohbet ? "s" : "c"}:${g}:${cihaz}`, tk = `t:${g}`, hak = sohbet ? SOHBET_GUNLUK : CIHAZ_GUNLUK;
  const test = cihaz.startsWith("deneme-"); // GitHub Actions denemeleri istatistiğe girmez
  const uk = `u:${cihaz}`;
  const [cs, ts, us] = await Promise.all([env.SAYAC.get(ck), env.SAYAC.get(tk), sohbet || test ? "1" : env.SAYAC.get(uk)]);
  const cn = +(cs || 0); let top; try { top = JSON.parse(ts || "{}"); } catch (e) { top = {}; }
  top.n = top.n || 0; top.sohbet = top.sohbet || 0; top.tur = top.tur || {}; top.falci = top.falci || {};
  if (cn >= hak) return yanit({ hata: "limit", hak, mod: sohbet ? "sohbet" : "fal" }, 429);
  if (top.n + top.sohbet >= TOPLAM_GUNLUK) return yanit({ hata: "tavan" }, 429);

  const s = await dene(env, MODELLER, n => /flash/.test(n) && !/(image|tts|live|audio|preview|exp)/.test(n), govde);
  if (!s.ok) { console.log("fal", s.son.join(" | ")); return yanit({ hata: "gemini", ayrinti: s.son.join(" | ").slice(0, 600) }, s.son.every(x => x.startsWith("429")) ? 429 : 502); }

  const aday = s.j.candidates?.[0];
  const metin = (aday?.content?.parts || []).filter(p => !p.thought).map(p => p.text || "").join("").trim();
  if (!metin) return yanit({ hata: "bos", neden: aday?.finishReason || s.j.promptFeedback?.blockReason || "?" }, 502);

  // Hak sadece gerçek bir cevap geldiyse düşer
  const tur = kur.tur, falci = kur.falci;
  if (sohbet) top.sohbet++;
  else {
    top.n++; top.tur[tur] = (top.tur[tur] || 0) + 1; top.falci[falci] = (top.falci[falci] || 0) + 1;
    if (cn === 0) top.kisi = (top.kisi || 0) + 1;      // bugün fal baktıran farklı telefon
    if (!us) top.yeni = (top.yeni || 0) + 1;           // ilk kez gelen telefon
  }
  const yaz = [env.SAYAC.put(ck, String(cn + 1), { expirationTtl: 172800 }).catch(() => {})];
  if (!test) yaz.push(env.SAYAC.put(tk, JSON.stringify(top)).catch(() => {}));
  if (!us) yaz.push(env.SAYAC.put(uk, g).catch(() => {}));
  ctx.waitUntil(Promise.all(yaz));
  return yanit({ metin, bitti: aday?.finishReason || "", kalan: hak - cn - 1 });
}

// ---------------------------------------------------------------- özet (toplam istatistik)
const AD = { fatos: "Fatoş", elaldi: "Hoca Elaldı", haticegul: "Hatice Gül", telve: "Telve Teyze", kadir: "Kadir", mualla: "Mualla", sevda: "Sevda" };
async function hepsi(env, prefix) {
  const ad = []; let cursor;
  for (let i = 0; i < 20; i++) {
    const r = await env.SAYAC.list({ prefix, cursor });
    ad.push(...r.keys.map(k => k.name));
    if (r.list_complete) break; cursor = r.cursor;
  }
  return ad;
}
async function ozet(env, req, yanit) {
  const [gunler, kisiler] = await Promise.all([hepsi(env, "t:"), hepsi(env, "u:")]);
  const son = gunler.sort().slice(-90);
  const veriler = await Promise.all(son.map(k => env.SAYAC.get(k).then(v => { try { return JSON.parse(v || "{}"); } catch (e) { return {}; } })));
  const o = { fal: 0, sohbet: 0, telefon: kisiler.length, tur: {}, falci: {}, gunler: [] };
  son.forEach((k, i) => {
    const t = veriler[i]; const n = (t.n || 0) - ((t.tur || {}).deneme || 0), s = t.sohbet || 0;
    o.fal += n; o.sohbet += s;
    for (const [a, v] of Object.entries(t.tur || {})) if (a !== "deneme") o.tur[a] = (o.tur[a] || 0) + v;
    for (const [a, v] of Object.entries(t.falci || {})) if (a !== "deneme") o.falci[a] = (o.falci[a] || 0) + v;
    o.gunler.push({ gun: k.slice(2), fal: n, sohbet: s, kisi: t.kisi ?? null, yeni: t.yeni ?? null });
  });
  if (!(req.headers.get("Accept") || "").includes("text/html")) return yanit(o);
  const e = x => String(x).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const sat = (obj, ad = {}) => Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([a, v]) => `<tr><td>${e(ad[a] || a)}</td><td>${v}</td></tr>`).join("");
  const gun = o.gunler.slice().reverse().map(d => `<tr><td>${d.gun}</td><td>${d.fal}</td><td>${d.sohbet}</td><td>${d.kisi ?? "–"}</td><td>${d.yeni ?? "–"}</td></tr>`).join("");
  const html = `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Neyse Halin · Sayaç</title>
<style>body{font:16px system-ui,sans-serif;background:#f6ebdc;color:#4a2a14;margin:0;padding:18px}h1{font-size:22px;margin:0 0 14px}h2{font-size:16px;margin:22px 0 8px}
.k{display:flex;gap:10px;flex-wrap:wrap}.k div{background:#fff8ef;border:1px solid #e2cfb6;border-radius:12px;padding:12px 14px;flex:1;min-width:90px}.k b{display:block;font-size:28px;color:#b87333}
table{width:100%;border-collapse:collapse;background:#fff8ef;border-radius:12px;overflow:hidden}td,th{padding:8px 10px;border-bottom:1px solid #eadbc6;text-align:left}th{background:#2b5d7a;color:#fff;font-weight:600}td:not(:first-child),th:not(:first-child){text-align:right}small{color:#8a6a50}</style>
<h1>☕ Neyse Halin · Sayaç</h1>
<div class="k"><div><b>${o.fal}</b>fal</div><div><b>${o.sohbet}</b>sohbet sorusu</div><div><b>${o.telefon}</b>farklı telefon</div></div>
<h2>Gün gün</h2><table><tr><th>Gün</th><th>Fal</th><th>Sohbet</th><th>Kişi</th><th>Yeni</th></tr>${gun}</table>
<h2>Fal türleri</h2><table>${sat(o.tur, { kahve: "Kahve", el: "El", yildizname: "Yıldızname", ruya: "Rüya", tarot: "Tarot", niyet: "Niyet" }) || "<tr><td>Henüz yok</td></tr>"}</table>
<h2>Falcılar</h2><table>${sat(o.falci, AD) || "<tr><td>Henüz yok</td></tr>"}</table>
<p><small>"Farklı telefon" ve "kişi/yeni" sütunları 15 Aralık 2026'dan itibaren sayılıyor; önceki günlerde "–". Deneme istekleri sayılmaz.</small></p></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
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
