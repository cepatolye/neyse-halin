// Neyse Halin aracı sunucusu: Gemini anahtarı burada gizli durur.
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

// İstemciden gelen gövdeyi süz: sadece metin ve küçük resim, sabit ayarlar, araç yok.
function govdeSuz(g, resimSerbest) {
  const contents = (Array.isArray(g.contents) ? g.contents : []).slice(-14).map(m => ({
    role: m && m.role === "model" ? "model" : "user",
    parts: (Array.isArray(m && m.parts) ? m.parts : []).slice(0, 5).map(p => {
      if (p && typeof p.text === "string") return { text: p.text.slice(0, 12000) };
      const d = p && (p.inline_data || p.inlineData);
      if (resimSerbest && d && /^image\/(jpeg|png|webp|heic|heif)$/.test(d.mime_type || d.mimeType || "") && typeof d.data === "string" && d.data.length < 6e6)
        return { inline_data: { mime_type: d.mime_type || d.mimeType, data: d.data } };
      return null;
    }).filter(Boolean)
  })).filter(m => m.parts.length);
  const sys = String(g.systemInstruction?.parts?.[0]?.text || "").slice(0, 9000);
  return { contents, ...(sys ? { systemInstruction: { parts: [{ text: sys }] } } : {}),
    generationConfig: { temperature: resimSerbest ? 1.0 : 0.95, maxOutputTokens: 12000 } };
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
  if (!b.govde || !Array.isArray(b.govde.contents)) return yanit({ hata: "bozuk" }, 400);
  const govde = govdeSuz(b.govde, !sohbet);
  if (!govde.contents.length) return yanit({ hata: "bozuk" }, 400);

  const ck = `${sohbet ? "s" : "c"}:${g}:${cihaz}`, tk = `t:${g}`, hak = sohbet ? SOHBET_GUNLUK : CIHAZ_GUNLUK;
  const [cs, ts] = await Promise.all([env.SAYAC.get(ck), env.SAYAC.get(tk)]);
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
  const tur = TURLER.includes(b.tur) ? b.tur : "?", falci = FALCILAR.includes(b.falci) ? b.falci : "?";
  if (sohbet) top.sohbet++;
  else { top.n++; top.tur[tur] = (top.tur[tur] || 0) + 1; top.falci[falci] = (top.falci[falci] || 0) + 1; }
  ctx.waitUntil(Promise.all([
    env.SAYAC.put(ck, String(cn + 1), { expirationTtl: 172800 }).catch(() => {}),
    env.SAYAC.put(tk, JSON.stringify(top)).catch(() => {})
  ]));
  return yanit({ metin, bitti: aday?.finishReason || "", kalan: hak - cn - 1 });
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
