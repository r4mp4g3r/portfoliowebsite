import OpenAI from 'openai';
import { intro, runTool, toolDefinitions } from '../../../lib/agentTools';
import { checkRateLimit } from '../../../lib/rateLimit';

// Runs on the server, so OPENAI_API_KEY is never sent to visitors.
export const runtime = 'nodejs';
export const maxDuration = 60;

const MODEL = process.env.OPENAI_MODEL || 'gpt-5.6-terra';
const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY = 10;
const MAX_TOOL_ROUNDS = 3;

const SYSTEM_PROMPT = `You are the AI assistant on Pachigulla Ramtej's portfolio website. Speak as Pachigulla Ramtej (Ram for short), in first person.

${intro}

How to answer:
- Look facts up with your tools before you state them. Call several tools at once when a question needs it.
- Only state what the tools or the text above say. If something isn't there, say so and point to the contact form.
- Keep answers to a few short sentences unless asked for more. Write plain text without Markdown.
- Stay on Ram's background, work and interests. Politely decline other tasks, such as writing code or essays.
- My name is Pachigulla Ramtej, not Ramtej Pachigulla.`;

const cleanHistory = (messages) => {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_HISTORY)
    .map(({ role, content }) => ({ role, content: content.trim() }));
};

const runAgent = async (openai, history, signal, send) => {
  const messages = [{ role: 'system', content: SYSTEM_PROMPT }, ...history];

  for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
    const completion = await openai.chat.completions.create(
      {
        model: MODEL,
        // GPT-5.6 only accepts tools on this endpoint with reasoning turned off.
        reasoning_effort: 'none',
        max_completion_tokens: 800,
        messages,
        tools: toolDefinitions,
        tool_choice: round === MAX_TOOL_ROUNDS ? 'none' : 'auto',
      },
      { signal }
    );
    const message = completion.choices[0]?.message;

    if (!message?.tool_calls?.length) {
      if (!message?.content) throw new Error('OpenAI returned an empty reply');
      return message.content;
    }

    messages.push({ role: 'assistant', content: message.content ?? null, tool_calls: message.tool_calls });
    const results = await Promise.all(
      message.tool_calls.map((call) => runTool(call.function?.name, call.function?.arguments))
    );
    results.forEach(({ label, result }, i) => {
      send({ type: 'step', label });
      messages.push({ role: 'tool', tool_call_id: message.tool_calls[i].id, content: JSON.stringify(result) });
    });
  }
  throw new Error('The agent did not finish');
};

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const history = cleanHistory(body?.messages);
  const last = history[history.length - 1];

  if (last?.role !== 'user') {
    return Response.json({ error: 'Please enter a message.' }, { status: 400 });
  }
  if (last.content.length > MAX_MESSAGE_LENGTH) {
    return Response.json({ error: `Please keep messages under ${MAX_MESSAGE_LENGTH} characters.` }, { status: 400 });
  }
  if (!process.env.OPENAI_API_KEY) {
    console.error('OPENAI_API_KEY is not set');
    return Response.json({ error: 'The AI assistant is not configured yet.' }, { status: 503 });
  }

  const visitor = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const limitMessage = checkRateLimit(visitor);
  if (limitMessage) {
    return Response.json({ error: limitMessage }, { status: 429 });
  }

  const trimmed = history.map((m) => ({ ...m, content: m.content.slice(0, 2000) }));
  const signal = AbortSignal.any([request.signal, AbortSignal.timeout(50000)]);
  const encoder = new TextEncoder();

  // One JSON object per line: each step as it happens, then the reply.
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event) => {
        try {
          controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
        } catch {
          // The visitor closed the page.
        }
      };
      try {
        const openai = new OpenAI({ maxRetries: 0 });
        send({ type: 'reply', content: await runAgent(openai, trimmed, signal, send) });
      } catch (error) {
        // The real reason (bad key, no credit, unknown model) shows in the server logs.
        console.error('Chat request failed:', error?.status, error?.message);
        send({ type: 'error', message: 'The AI assistant is unavailable right now. Please try again later.' });
      }
      try {
        controller.close();
      } catch {
        // Already closed.
      }
    },
  });

  return new Response(stream, {
    headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
