// Neyse Halin aracı sunucusu: Gemini anahtarı burada gizli durur.
const IZINLI = ["https://cepatolye.github.io"];
const MODELLER = ["gemini-3.5-flash", "gemini-2.5-flash", "gemini-3.5-flash-lite", "gemini-2.5-flash-lite"];
const SES_MODELLER = ["gemini-3.5-flash-tts", "gemini-2.5-flash-tts", "gemini-2.5-flash-preview-tts", "gemini-2.5-flash-lite-preview-tts"];
const CIHAZ_GUNLUK = 5;      // bir telefona günde fal hakkı
const SOHBET_GUNLUK = 15;    // bir telefona günde falcıya soru hakkı
const TOPLAM_GUNLUK = 450;   // fal + soru, herkes için günlük tavan (KV ücretsiz yazma sınırına göre)
const API = "https://generativelanguage.googleapis.com/v1beta";

const gun = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10); // Türkiye günü

async function modelListesi(env, suzgec) {
  const r = await fetch(`${API}/models?pageSize=200`, { headers: { "x-goog-api-key": env.GEMINI_KEY } });
  const j = await r.json().catch(() => ({}));
  return (j.models || []).filter(x => (x.supportedGenerationMethods || []).includes("generateContent"))
    .map(x => x.name.replace("models/", "")).filter(suzgec).sort((x, y) => y.localeCompare(x));
}

// Sırayla modelleri dener; hepsi düşerse Google'ın güncel listesinden uygunları ekler.
async function dene(env, ilk, suzgec, govde) {
  const son = [], adaylar = [...ilk]; let liste = false;
  for (let i = 0; i < adaylar.length && i < 9; i++) {
    const m = adaylar[i];
    const r = await fetch(`${API}/models/${m}:generateContent`,
      { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_KEY }, body: JSON.stringify(govde) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) return { ok: true, j, model: m };
    son.push(`${r.status} · ${m} · ${(j.error && j.error.message || "").slice(0, 120)}`);
    if (![429, 404, 500, 503].includes(r.status)) break;
    if (!liste && i === adaylar.length - 1) {
      liste = true;
      (await modelListesi(env, suzgec)).forEach(n => { if (!adaylar.includes(n)) adaylar.push(n); });
    }
  }
  return { ok: false, son };
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const izin = IZINLI.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    const cors = { "Access-Control-Allow-Origin": izin ? origin : IZINLI[0], "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
    const yanit = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json; charset=utf-8" } });
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });

    const url = new URL(req.url);
    if (req.method === "GET" && url.pathname === "/durum") {
      const g = url.searchParams.get("gun") || gun();
      const t = JSON.parse((await env.SAYAC.get("t:" + g)) || '{"n":0}');
      return yanit({ gun: g, ...t });
    }
    if (req.method === "GET" && url.pathname === "/modeller") {
      return yanit({ metin: await modelListesi(env, n => /flash/.test(n)), ses: await modelListesi(env, n => /tts/.test(n)) });
    }
    if (req.method !== "POST" || !["/fal", "/ses"].includes(url.pathname)) return yanit({ hata: "yok" }, 404);
    if (!izin) return yanit({ hata: "izin" }, 403);
    let b; try { b = await req.json(); } catch (e) { return yanit({ hata: "bozuk" }, 400); }

    // ---------------------------------------------------------------- sesli okuma
    if (url.pathname === "/ses") {
      const metin = String(b.metin || "").slice(0, 2000), sesAdi = String(b.ses || "Kore").replace(/[^A-Za-z]/g, "").slice(0, 20);
      const tarz = String(b.tarz || "").slice(0, 300);
      if (metin.trim().length < 2) return yanit({ hata: "bozuk" }, 400);
      const govde = { contents: [{ role: "user", parts: [{ text: (tarz ? tarz + "\n\n" : "") + metin }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: sesAdi } } } } };
      const s = await dene(env, SES_MODELLER, n => /tts/.test(n), govde);
      if (!s.ok) return yanit({ hata: "ses", ayrinti: s.son.join(" | ") }, s.son.every(x => x.startsWith("429")) ? 429 : 502);
      const p = (s.j.candidates?.[0]?.content?.parts || []).find(x => x.inlineData || x.inline_data);
      const d = p && (p.inlineData || p.inline_data);
      if (!d) return yanit({ hata: "ses", ayrinti: "boş ses" }, 502);
      return yanit({ data: d.data, mime: d.mimeType || d.mime_type, model: s.model });
    }

    // ---------------------------------------------------------------- fal ve sohbet
    const cihaz = String(b.cihaz || "").slice(0, 64), sohbet = b.mod === "sohbet";
    if (!/^[a-z0-9-]{8,64}$/i.test(cihaz) || !b.govde || !b.govde.contents) return yanit({ hata: "bozuk" }, 400);

    const g = gun(), ck = `${sohbet ? "s" : "c"}:${g}:${cihaz}`, tk = `t:${g}`, hak = sohbet ? SOHBET_GUNLUK : CIHAZ_GUNLUK;
    const [cs, ts] = await Promise.all([env.SAYAC.get(ck), env.SAYAC.get(tk)]);
    const cn = +(cs || 0), top = JSON.parse(ts || '{"n":0,"tur":{},"falci":{}}');
    if (cn >= hak) return yanit({ hata: "limit", hak, mod: sohbet ? "sohbet" : "fal" }, 429);
    if ((top.n || 0) + (top.sohbet || 0) >= TOPLAM_GUNLUK) return yanit({ hata: "tavan" }, 429);

    const s = await dene(env, MODELLER, n => /flash/.test(n) && !/(image|tts|live|audio|preview|exp)/.test(n), b.govde);
    if (!s.ok) return yanit({ hata: "gemini", ayrinti: s.son.join(" | ") }, s.son.every(x => x.startsWith("429")) ? 429 : 502);

    const tur = String(b.tur || "?").slice(0, 20), falci = String(b.falci || "?").slice(0, 20);
    top.tur = top.tur || {}; top.falci = top.falci || {};
    if (sohbet) top.sohbet = (top.sohbet || 0) + 1;
    else { top.n = (top.n || 0) + 1; top.tur[tur] = (top.tur[tur] || 0) + 1; top.falci[falci] = (top.falci[falci] || 0) + 1; }
    await Promise.all([env.SAYAC.put(ck, String(cn + 1), { expirationTtl: 172800 }), env.SAYAC.put(tk, JSON.stringify(top))]);
    return yanit({ j: s.j, model: s.model, kalan: hak - cn - 1 });
  }
};
