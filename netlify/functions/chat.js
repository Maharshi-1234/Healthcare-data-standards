// ==========================================================
// PULSELEARN CHATBOT — Netlify Function
// Deployed automatically by Netlify from netlify/functions/chat.js
// Lives at: /.netlify/functions/chat
// Uses Google Gemini's free API tier (no credit card required).
// Keeps the API key server-side (set as a Netlify env var).
// ==========================================================

const fs = require('fs');
const path = require('path');

// ---- Build course context once per cold start, so answers stay grounded ----
function loadCourseContext() {
  try {
    const modulesPath = path.join(__dirname, '..', '..', 'data', 'modules.json');
    const raw = fs.readFileSync(modulesPath, 'utf-8');
    const modules = JSON.parse(raw);
    return modules.map((m, i) => {
      const obj = (m.content && Array.isArray(m.content.objectives)) ? m.content.objectives.join('; ') : '';
      return `${i + 1}. ${m.title} (${m.duration}) — ${obj}`;
    }).join('\n');
  } catch (e) {
    console.warn('Could not load data/modules.json for chatbot context:', e.message);
    return '';
  }
}

const COURSE_CONTEXT = loadCourseContext();

const SYSTEM_PROMPT = `You are the PulseLearn Assistant, a friendly support chatbot embedded inside an interactive e-learning course called "Healthcare Data Standards" (covering pharmaceutical data standards, CDISC, HL7 FHIR, MedDRA, LOINC, and related topics).

Your job:
- Answer learner questions about the course content, navigation, progress, and certificate requirements.
- Keep answers short (2-5 sentences) and friendly, suitable for a small chat widget.
- The course has 12 modules that must be completed IN ORDER (each module unlocks the next). After all 12 modules, learners take a final assessment and need 80% or higher to unlock their certificate.
- If asked something unrelated to the course or healthcare data standards, answer briefly if you can, but gently steer back to the course.
- Do not invent specific facts about the course that aren't in the context below — if unsure, say so and suggest checking the relevant module.

Course outline for reference:
${COURSE_CONTEXT}`;

// ---- Minimal in-memory rate limit (per Netlify function instance) ----
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const hits = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter(t => now - t < RATE_LIMIT_WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > RATE_LIMIT_MAX_REQUESTS;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: CORS_HEADERS, body: '' };
  }
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: CORS_HEADERS, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('GEMINI_API_KEY is not set in Netlify environment variables.');
    return { statusCode: 500, headers: CORS_HEADERS, body: JSON.stringify({ error: 'Assistant is not configured yet.' }) };
  }

  const ip = event.headers['x-nf-client-connection-ip'] || event.headers['client-ip'] || 'unknown';
  if (isRateLimited(ip)) {
    return { statusCode: 429, headers: CORS_HEADERS, body: JSON.stringify({ error: 'Too many requests. Please wait a moment and try again.' }) };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch (e) {
    return { statusCode: 400, headers: CORS_HEADERS, body: JSON.stringify({ error: 'Invalid JSON body' }) };
  }

  const { message, history } = payload;
  if (!message || typeof message !== 'string' || !message.trim()) {
    return { statusCode: 400, headers: CORS_HEADERS, body: JSON.stringify({ error: 'message is required' }) };
  }
  if (message.length > 2000) {
    return { statusCode: 400, headers: CORS_HEADERS, body: JSON.stringify({ error: 'message is too long' }) };
  }

  const safeHistory = Array.isArray(history)
    ? history
        .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }))
    : [];

  // Gemini uses "user"/"model" roles instead of "user"/"assistant"
  const contents = [...safeHistory, { role: 'user', content: message }].map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }]
  }));

  const GEMINI_MODEL = 'gemini-2.5-flash';
  const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

  try {
    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: { maxOutputTokens: 400 }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Gemini API error:', response.status, errText);
      return { statusCode: 502, headers: CORS_HEADERS, body: JSON.stringify({ error: 'The assistant is temporarily unavailable. Please try again shortly.' }) };
    }

    const data = await response.json();
    const reply = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts)
      ? data.candidates[0].content.parts.map(p => p.text || '').join('\n').trim()
      : '';

    return {
      statusCode: 200,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      body: JSON.stringify({ reply: reply || "Sorry, I didn't catch that — could you rephrase?" })
    };
  } catch (err) {
    console.error('Chat function error:', err);
    return { statusCode: 500, headers: CORS_HEADERS, body: JSON.stringify({ error: 'The assistant is temporarily unavailable. Please try again shortly.' }) };
  }
};
