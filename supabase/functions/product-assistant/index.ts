import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: corsHeaders });
  }

  const authorization = request.headers.get("Authorization");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!authorization?.startsWith("Bearer ") || !supabaseUrl || !anonKey) {
    return new Response(JSON.stringify({ error: "Authentication required" }), { status: 401, headers: corsHeaders });
  }

  const token = authorization.slice("Bearer ".length);
  const authClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: { user }, error: authError } = await authClient.auth.getUser();
  if (authError || !user) {
    return new Response(JSON.stringify({ error: "Invalid session" }), { status: 401, headers: corsHeaders });
  }

  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), { status: 400, headers: corsHeaders });
  }

  const action = input.action;

  if (action === "images") {
    const apiKey = Deno.env.get("GOOGLE_CSE_API_KEY");
    const cx = Deno.env.get("GOOGLE_CSE_CX");
    if (!apiKey || !cx) {
      return new Response(JSON.stringify({ error: "لم يتم إعداد خدمة الصور التجارية بعد", message: "لم يتم إعداد خدمة الصور التجارية بعد" }), { status: 503, headers: corsHeaders });
    }
    const name = String(input.name ?? "").trim();
    const barcode = String(input.barcode ?? "").trim();
    const query = [barcode, name, "product package Kuwait"].filter(Boolean).join(" ");
    const url = new URL("https://www.googleapis.com/customsearch/v1");
    url.searchParams.set("key", apiKey);
    url.searchParams.set("cx", cx);
    url.searchParams.set("q", query);
    url.searchParams.set("searchType", "image");
    url.searchParams.set("num", "10");
    url.searchParams.set("safe", "active");
    url.searchParams.set("gl", "kw");
    url.searchParams.set("lr", "lang_ar");

    const response = await fetch(url);
    if (!response.ok) {
      return new Response(JSON.stringify({ error: "تعذرت خدمة جلب الصور" }), { status: 502, headers: corsHeaders });
    }
    const result = await response.json();
    const candidates = (result.items ?? [])
      .map((item: any) => item.link)
      .filter((link: unknown) => typeof link === "string" && /^https?:\/\//.test(link));
    if (!candidates.length) {
      return new Response(JSON.stringify({ error: "لم يجد مزود الصور نتيجة موثوقة", message: "لم نجد صورة تجارية موثوقة لهذا الصنف" }), { status: 404, headers: corsHeaders });
    }
    return new Response(JSON.stringify({ image_url: candidates[0] }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  if (action === "vision") {
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "خدمة قراءة الوصفات غير مفعلة", medicines: [] }), { status: 503, headers: corsHeaders });
    }
    const mimeType = String(input.mimeType ?? "");
    if (!["image/jpeg", "image/png", "image/webp"].includes(mimeType)) {
      return new Response(JSON.stringify({ error: "صيغة الصورة غير مدعومة" }), { status: 400, headers: corsHeaders });
    }
    const imageBase64 = String(input.imageBase64 ?? "");
    if (!imageBase64 || imageBase64.length > 11_000_000) {
      return new Response(JSON.stringify({ error: "الصورة فارغة أو أكبر من الحد الآمن" }), { status: 400, headers: corsHeaders });
    }
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const prompt = `اقرأ أسماء الأدوية والمقادير والمواد الفعالة الظاهرة في الوصفة الطبية بدقة. لا تخترع أي دواء غير مكتوب بوضوح. أعد JSON فقط بهذا الشكل: {"medicines":[{"name":"...", "active_ingredient":"...", "dose":"..."}]}. إذا تعذر القراءة أعد {"medicines":[]}.`;
    const geminiResponse = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [
          { text: prompt },
          { inline_data: { mime_type: mimeType, data: imageBase64 } },
        ] }],
        generationConfig: { temperature: 0, responseMimeType: "application/json" },
        safetySettings: [
          { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_ONLY_HIGH" },
        ],
      }),
    });
    if (!geminiResponse.ok) {
      const details = await geminiResponse.text();
      console.error("Gemini vision error", geminiResponse.status, details);
      return new Response(JSON.stringify({ error: "تعذر مزود الرؤية حالياً" }), { status: 502, headers: corsHeaders });
    }
    const gemini = await geminiResponse.json();
    const text = gemini.candidates?.[0]?.content?.parts?.map((part: any) => part.text ?? "").join("") ?? '{"medicines":[]}';
    let parsed: Record<string, unknown> = { medicines: [] };
    try {
      parsed = JSON.parse(text.replace(/^```(?:json)?\s*/i, "").replace(/```$/, "").trim());
    } catch {
      parsed = { medicines: [] };
    }
    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ error: "Unsupported action" }), { status: 400, headers: corsHeaders });
});
