// Per-visitor message limits. Counts live in memory, so each server instance
// keeps its own and a restart clears them. The OpenAI spending limit is the backstop.
const MINUTE = 60 * 1000;
const LIMITS = [
  { max: 10, windowMs: 10 * MINUTE, wait: 'a few minutes' },
  { max: 30, windowMs: 24 * 60 * MINUTE, wait: 'until tomorrow' },
];
const LONGEST = Math.max(...LIMITS.map((limit) => limit.windowMs));
const visits = new Map();

export const checkRateLimit = (visitor, now = Date.now()) => {
  if (visits.size > 5000) {
    for (const [key, times] of visits) {
      if (now - times[times.length - 1] > LONGEST) visits.delete(key);
    }
  }

  const times = (visits.get(visitor) || []).filter((time) => now - time < LONGEST);
  for (const { max, windowMs, wait } of LIMITS) {
    if (times.filter((time) => now - time < windowMs).length >= max) {
      return `You've reached the message limit. Please wait ${wait}, or use the contact form below.`;
    }
  }
  visits.set(visitor, [...times, now]);
  return null;
};
