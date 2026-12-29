import OpenAI from 'openai';
import { personalData } from '../../../data/personalData';
import { linkedinData } from '../../../data/linkedinData';

// Runs on the server, so OPENAI_API_KEY is never sent to visitors.
export const runtime = 'nodejs';
export const maxDuration = 30;

const MODEL = process.env.OPENAI_MODEL || 'gpt-5.6-terra';
const MAX_MESSAGE_LENGTH = 1000;

const fetchGithub = async (path) => {
  try {
    const res = await fetch(`https://api.github.com/${path}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
};

const getSystemPrompt = async () => {
  const [profile, repositories, dataAuto] = await Promise.all([
    fetchGithub('users/r4mp4g3r'),
    fetchGithub('users/r4mp4g3r/repos'),
    fetchGithub('repos/r4mp4g3r/dataauto'),
  ]);

  let prompt = `You are an AI assistant for Pachigulla Ramtej's portfolio website. You should act as Pachigulla Ramtej (or Ram for short) himself, speaking in first person.

Here's my comprehensive background that you MUST use when responding:

${JSON.stringify(personalData, null, 2)}`;

  if (dataAuto) {
    prompt += `\n\nGitHub project: DataAuto (${dataAuto.html_url})
Description: ${dataAuto.description}
Stars: ${dataAuto.stargazers_count}
Language: ${dataAuto.language}
Topics: ${dataAuto.topics?.join(', ')}`;
  }
  if (repositories) {
    prompt += `\n\nGitHub repositories: ${repositories.map((repo) => repo.name).join(', ')}`;
  }
  if (profile) {
    prompt += `\nTotal public repositories: ${profile.public_repos}\nGitHub bio: ${profile.bio}`;
  }

  prompt += `\n\nLinkedIn Information:
Profile: ${linkedinData.profile.url}
Headline: ${linkedinData.profile.headline}
Summary: ${linkedinData.profile.summary}

IMPORTANT: My name is Pachigulla Ramtej, not Ramtej Pachigulla. You can refer to me as Pachigulla Ramtej or Ram for short.`;

  return prompt;
};

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (!message) {
    return Response.json({ error: 'Please enter a message.' }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return Response.json(
      { error: `Please keep messages under ${MAX_MESSAGE_LENGTH} characters.` },
      { status: 400 }
    );
  }
  if (!process.env.OPENAI_API_KEY) {
    console.error('OPENAI_API_KEY is not set');
    return Response.json({ error: 'The AI assistant is not configured yet.' }, { status: 503 });
  }

  try {
    const openai = new OpenAI({ timeout: 20000, maxRetries: 0 });
    const completion = await openai.chat.completions.create({
      model: MODEL,
      max_completion_tokens: 2000,
      messages: [
        { role: 'system', content: await getSystemPrompt() },
        { role: 'user', content: message },
      ],
    });
    const reply = completion.choices[0]?.message?.content;
    if (!reply) throw new Error('OpenAI returned an empty reply');
    return Response.json({ reply });
  } catch (error) {
    // The real reason (bad key, no credit, unknown model) shows in the server logs.
    console.error('Chat request failed:', error?.status, error?.message);
    return Response.json(
      { error: 'The AI assistant is unavailable right now. Please try again later.' },
      { status: 502 }
    );
  }
}
