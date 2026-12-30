import type { Story } from '../types/story';
import { FALLBACK_STORIES } from '../data/fallbackStories';
import { readStorage, writeStorage } from '../utils/helpers';

const PYTHON_API_URL =
  import.meta.env.VITE_PYTHON_API_URL || 'http://localhost:8000';

// CounterAPI namespace for real unique deployed visits
const COUNTER_BASE = 'https://api.counterapi.dev/v1/kejjo2026-laughtales/unique-visits';

// Saves past translations in localStorage so they load instantly & work offline
const CACHE_KEY = 'lt_trans_cache_v1';

// Loads stories from Python/PostgreSQL API, or falls back to built-in real stories
export async function fetchStories(): Promise<Story[]> {
  try {
    const res = await fetch(`${PYTHON_API_URL}/stories`);
    if (!res.ok) throw new Error('Backend unavailable');
    return await res.json();
  } catch {
    return FALLBACK_STORIES;
  }
}

// Counts each unique browser/visitor ONLY ONCE (reloading does NOT increase it)
export async function fetchRealVisitCount(): Promise<number> {
  const countedKey = 'lt_real_unique_visitor_v2';
  const alreadyCounted = localStorage.getItem(countedKey) === 'true';

  try {
    const endpoint = alreadyCounted ? COUNTER_BASE : `${COUNTER_BASE}/up`;
    const res = await fetch(endpoint);
    if (!res.ok) throw new Error('Counter unavailable');
    const data = await res.json();
    if (!alreadyCounted) localStorage.setItem(countedKey, 'true');
    return typeof data.count === 'number' ? data.count : 1;
  } catch {
    if (!alreadyCounted) localStorage.setItem(countedKey, 'true');
    return 1;
  }
}

// Splits long text into short pieces so free APIs never reject it
function splitText(text: string, maxLen = 350): string[] {
  if (text.length <= maxLen) return [text];
  const sentences = text.match(/[^.!?]+[.!?]*/g) || [text];
  const chunks: string[] = [];
  let current = '';

  for (const s of sentences) {
    if ((current + s).length > maxLen && current) {
      chunks.push(current.trim());
      current = s;
    } else {
      current += s;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

// Translates one short chunk using 3 free services in order of accuracy
async function translateChunk(text: string, targetLang: string): Promise<string> {
  // 1) Google neural endpoint (best accuracy)
  try {
    const url =
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
        targetLang
      )}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      const joined = Array.isArray(data?.[0])
        ? data[0].map((part: [string]) => part[0]).join('').trim()
        : '';
      if (joined) return joined;
    }
  } catch {
    // Try next service below
  }

  // 2) Lingva (CORS-friendly open-source proxy for Google Translate)
  try {
    const lingvaLang = targetLang === 'zh-CN' ? 'zh' : targetLang === 'zh-TW' ? 'zh_HANT' : targetLang;
    const url = `https://lingva.ml/api/v1/en/${encodeURIComponent(
      lingvaLang
    )}/${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (data?.translation) return data.translation.trim();
    }
  } catch {
    // Try final backup below
  }

  // 3) MyMemory free backup API (reliable fallback)
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    text
  )}&langpair=en|${encodeURIComponent(targetLang)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('All translators unavailable');
  const data = await res.json();
  const translated = data?.responseData?.translatedText;
  if (!translated || data?.responseStatus === 429) {
    throw new Error('Language limit reached');
  }
  return translated;
}

// Public translator with chunking + persistent browser cache
export async function translateText(
  text: string,
  targetLang: string
): Promise<string> {
  if (targetLang === 'en') return text;

  const cache: Record<string, string> = readStorage(CACHE_KEY, {});
  const cacheKey = `${targetLang}::${text}`;
  if (cache[cacheKey]) return cache[cacheKey];

  const chunks = splitText(text, 350);
  const results: string[] = [];

  // Translate chunks one by one to avoid rate-limit blocks
  for (const chunk of chunks) {
    results.push(await translateChunk(chunk, targetLang));
  }

  const finalText = results.join(' ');
  cache[cacheKey] = finalText;
  writeStorage(CACHE_KEY, cache);
  return finalText;
}