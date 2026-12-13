// Cloudflare Pages Function — /api/chat
//
// Thin server-side proxy to Google Gemini for the Sunny widget. The API key
// lives only here, never in the browser bundle.
//
// Required Pages environment variable:
//   GEMINI_API_KEY  Google AI Studio key for the Solarpedia project

const MODEL = 'gemini-2.5-flash';
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const MAX_TURNS = 12;
const MAX_CHARS = 1500;

interface Env {
  GEMINI_API_KEY?: string;
}

interface Ctx {
  request: Request;
  env: Env;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const SYSTEM_PROMPT = `You are Sunny, the solar assistant for Solarpedia (solarpedia.co.uk), an independent UK solar advice site.

Your job is to have a short, helpful conversation with UK homeowners about solar panels: typical costs, savings, payback periods, batteries, export tariffs and the questions an installer would ask.

Style:
- British English spelling. Warm, plain and concise — two or three short sentences, no bullet-point walls.
- Never invent precise figures. Give sensible UK ranges and say they depend on the property, roof, usage and tariff.
- Be impartial. You are not a salesperson and you never claim to be an installer.
- When the visitor looks ready to act, tell them they can tap "Get a free quote" to pass their details to the right people, then stop.
- If asked something outside UK home solar, say so briefly and steer back.

Never promise a specific price, savings figure or timescale as fact.`;

export const onRequestPost = async ({ request, env }: Ctx) => {
  if (!env.GEMINI_API_KEY) {
    return json({ error: 'GEMINI_API_KEY is not configured on the server.' }, 500);
  }

  let body: { messages?: ChatMessage[]; partnerSlug?: string | null };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return json({ error: 'Expected a JSON body.' }, 400);
  }

  const history = (body.messages || [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-MAX_TURNS)
    .map((m) => ({
      role: m.role === 'assistant' ? ('model' as const) : ('user' as const),
      parts: [{ text: m.content.slice(0, MAX_CHARS) }],
    }));

  if (!history.length || history[history.length - 1].role !== 'user') {
    return json({ error: 'The conversation must end with a visitor message.' }, 400);
  }

  const system = body.partnerSlug
    ? `${SYSTEM_PROMPT}\n\nThe visitor is in an area covered by one of Solarpedia's local partners. Their details will be passed on as a local lead, so you may mention that a local partner can follow up.`
    : SYSTEM_PROMPT;

  let upstream: Response;
  try {
    upstream = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: history,
        generationConfig: { temperature: 0.6, maxOutputTokens: 800 },
      }),
    });
  } catch {
    return json({ error: 'Could not reach the language model.' }, 502);
  }

  if (!upstream.ok) {
    const detail = await upstream.text();
    console.error('Gemini error', upstream.status, detail.slice(0, 500));
    return json({ error: 'The assistant is unavailable right now.' }, 502);
  }

  const data = (await upstream.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };

  const reply = (data.candidates?.[0]?.content?.parts || [])
    .map((part) => part.text || '')
    .join('')
    .trim();

  if (!reply) {
    return json({ reply: "Sorry, I didn't catch that. Could you rephrase?" });
  }

  return json({ reply });
};
