export const config = {
  api: {
    bodyParser: {
      sizeLimit: '8mb'
    }
  }
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (req.method === 'GET') {
    return res.status(200).json({ ok: Boolean(apiKey), service: 'traderBro AI Proxy' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!apiKey) {
    return res.status(503).json({ error: 'SERVER_KEY_NOT_CONFIGURED' });
  }

  try {
    const { contents, systemInstruction } = req.body || {};
    if (!Array.isArray(contents) || !contents.length) {
      return res.status(400).json({ error: 'Invalid contents payload' });
    }

    const models = [
      'gemini-3.8-flash',
      'gemini-3.8-flash-lite',
      'gemini-3.5-flash',
      'gemini-3.0-flash',
      'gemini-2.5-flash-lite',
      'gemini-3.8-flash'
    ];

    let lastError = 'AI service busy. Please try again.';
    let lastStatus = 503;

    for (let i = 0; i < models.length; i++) {
      const model = models[i];
      if (i > 0) {
        await new Promise((r) => setTimeout(r, 400));
      }

      const upstream = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction,
            contents: contents.slice(-10),
            generationConfig: { temperature: 0.5, maxOutputTokens: 1500 }
          })
        }
      );

      const data = await upstream.json();
      if (upstream.ok) {
        const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
        return res.status(200).json({ text });
      }

      lastStatus = upstream.status;
      lastError = data?.error?.message || `Upstream HTTP ${upstream.status}`;
    }

    return res.status(lastStatus).json({ error: lastError });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
