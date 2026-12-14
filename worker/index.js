// Neyse Halin aracı sunucusu: Gemini anahtarı burada gizli durur.
const IZINLI = ["https://cepatolye.github.io"];
const MODELLER = ["gemini-3.5-flash", "gemini-2.5-flash", "gemini-3.5-flash-lite", "gemini-2.5-flash-lite"];
const CIHAZ_GUNLUK = 5;      // bir telefona günde fal hakkı
const TOPLAM_GUNLUK = 450;   // herkes için günlük tavan (KV ücretsiz yazma sınırına göre)

const gun = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10); // Türkiye günü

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
    if (req.method !== "POST" || url.pathname !== "/fal") return yanit({ hata: "yok" }, 404);
    if (!izin) return yanit({ hata: "izin" }, 403);

    let b; try { b = await req.json(); } catch (e) { return yanit({ hata: "bozuk" }, 400); }
    const cihaz = String(b.cihaz || "").slice(0, 64);
    if (!/^[a-z0-9-]{8,64}$/i.test(cihaz) || !b.govde || !b.govde.contents) return yanit({ hata: "bozuk" }, 400);

    const g = gun(), ck = `c:${g}:${cihaz}`, tk = `t:${g}`;
    const [cs, ts] = await Promise.all([env.SAYAC.get(ck), env.SAYAC.get(tk)]);
    const cn = +(cs || 0), top = JSON.parse(ts || '{"n":0,"tur":{},"falci":{}}');
    if (cn >= CIHAZ_GUNLUK) return yanit({ hata: "limit", hak: CIHAZ_GUNLUK }, 429);
    if (top.n >= TOPLAM_GUNLUK) return yanit({ hata: "tavan" }, 429);

    let son = [], adaylar = [...MODELLER], liste = false;
    for (let i = 0; i < adaylar.length && i < 8; i++) {
      const m = adaylar[i];
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,
        { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_KEY }, body: JSON.stringify(b.govde) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) {
        const tur = String(b.tur || "?").slice(0, 20), falci = String(b.falci || "?").slice(0, 20);
        top.n++; top.tur = top.tur || {}; top.falci = top.falci || {};
        top.tur[tur] = (top.tur[tur] || 0) + 1; top.falci[falci] = (top.falci[falci] || 0) + 1;
        await Promise.all([env.SAYAC.put(ck, String(cn + 1), { expirationTtl: 172800 }), env.SAYAC.put(tk, JSON.stringify(top))]);
        return yanit({ j, model: m, kalan: CIHAZ_GUNLUK - cn - 1 });
      }
      son.push(`${r.status} · ${m} · ${(j.error && j.error.message || "").slice(0, 120)}`);
      if (![429, 404, 500, 503].includes(r.status)) break;
      if (!liste && i === adaylar.length - 1) {   // hepsi düştü: Google'ın güncel model listesinden flash'ları dene
        liste = true;
        const lr = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": env.GEMINI_KEY } });
        const lj = await lr.json().catch(() => ({}));
        (lj.models || []).filter(x => (x.supportedGenerationMethods || []).includes("generateContent")).map(x => x.name.replace("models/", ""))
          .filter(n => /flash/.test(n) && !/(image|tts|live|audio|preview|exp)/.test(n)).sort((x, y) => y.localeCompare(x))
          .forEach(n => { if (!adaylar.includes(n)) adaylar.push(n); });
      }
    }
    const ay = son.join(" | ");
    return yanit({ hata: "gemini", ayrinti: ay }, son.every(x => x.startsWith("429")) ? 429 : 502);
  }
};
