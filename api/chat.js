export const config = { api: { bodyParser: { sizeLimit: '8mb' } } };

async function callGemini(model, apiKey, payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8500);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify(payload)
      }
    );
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } catch (e) {
    return {
      ok: false,
      status: 504,
      data: { error: { message: e.name === 'AbortError' ? 'Response took too long, try again.' : e.message } }
    };
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const apiKey = process.env.GEMINI_API_KEY;
  if (req.method === 'GET') {
    return res.status(200).json({ ok: Boolean(apiKey), service: 'traderBro AI Proxy' });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!apiKey) return res.status(503).json({ error: 'SERVER_KEY_NOT_CONFIGURED' });

  const { contents, systemInstruction } = req.body || {};
  if (!Array.isArray(contents) || !contents.length) {
    return res.status(400).json({ error: 'Invalid contents payload' });
  }

  const payload = {
    systemInstruction,
    contents: contents.slice(-6),
    generationConfig: { temperature: 0.5, maxOutputTokens: 800 }
  };

  const attempts = ['gemini-3.8-flash', 'gemini-3.8-flash-lite', 'gemini-3.8-flash'];
  let lastStatus = 503;
  let lastError = 'High demand on Google AI free tier. Please try again.';

  for (let i = 0; i < attempts.length; i++) {
    if (i > 0) await new Promise((r) => setTimeout(r, 500));
    const r = await callGemini(attempts[i], apiKey, payload);
    if (r.ok) {
      const text = r.data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
      return res.status(200).json({ text });
    }
    lastStatus = r.status;
    lastError = r.data?.error?.message || `HTTP ${r.status}`;
  }

  return res.status(lastStatus).json({ error: lastError });
}
