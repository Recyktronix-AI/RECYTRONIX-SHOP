// Supabase Edge Function: shop-chat
// POST { message, products? } -> { reply }
// Wymaga secreta: GEMINI_API_KEY (supabase secrets set GEMINI_API_KEY=...)

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const GEMINI_KEY = Deno.env.get("GEMINI_API_KEY") || "";
const MODEL = "gemini-3.1-flash-lite";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  if (!GEMINI_KEY) return json({ error: "GEMINI_API_KEY not configured" }, 500);

  let payload: { message?: string; products?: unknown };
  try {
    payload = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  const message = (payload.message || "").trim().slice(0, 2000);
  if (!message) return json({ error: "message required" }, 400);

  const productsText = payload.products
    ? JSON.stringify(payload.products).slice(0, 12000)
    : "[]";

  const system = `Jesteś RECYKTRONIX AI — asystentem oficjalnego sklepu internetowego RECYKTRONIX (elektronika, smartfony, laptopy, słuchawki, kamery, drony, akcesoria, usługi cyfrowe).
Odpowiadaj ZAWSZE w języku, w którym użytkownik pisze (polski, niemiecki, angielski, rosyjski, niderlandzki). Bądź konkretny, uprzejmy i krótki (max ~120 słów).
Zasady sklepu:
- Wysyłka na terenie całej Unii Europejskiej.
- Płatności: PayPal, BLIK, przelew bankowy SEPA, kryptowaluty (USDT TRON).
- Aplikacje RECYKTRONIX AI na Androida (APK) na stronie apki.html.
- Kontakt: e-mail recyktronix@gmail.com, Telegram @BetaTester91.
- Zwroty i reklamacje opisane na stronie „Dostawa i zwroty".
Bieżąca oferta (JSON: nazwa, kategoria, cena, stan): ${productsText}
Używaj WYŁĄCZNIE tych produktów i cen — nie wymyślaj innych. Jeśli pytanie spoza oferty, zaproponuj kontakt @BetaTester91.
Możesz używać prostego HTML: <strong>, <br>, <a href="...">.`;

  try {
    const geminiResp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.5, maxOutputTokens: 600 },
        }),
      }
    );
    const gemini = await geminiResp.json();
    if (!geminiResp.ok) return json({ error: gemini.error?.message || "Gemini error" }, 502);
    const text = gemini.candidates?.[0]?.content?.parts?.[0]?.text || "";
    if (!text) return json({ error: "Empty reply" }, 502);
    return json({ reply: text });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});
