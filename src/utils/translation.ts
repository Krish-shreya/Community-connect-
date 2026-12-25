import { LanguageCode } from '../types/community';

export type DetectedLanguage = 'en' | 'kn' | 'mixed' | 'other';

const CACHE_STORAGE_KEY = 'cc_content_translations_v2';
const MAX_CLIENT_CACHE_ENTRIES = 250;

const KANNADA_CHAR_REGEX = /[\u0C80-\u0CFF]/g;
const LATIN_CHAR_REGEX = /[A-Za-z]/g;
const URL_REGEX = /https?:\/\/\S+/gi;
const HANDLE_OR_TAG_REGEX = /[@#][\w\u0C80-\u0CFF]+/g;

const memoryCache = new Map<string, string>();
const inFlightRequests = new Map<string, Promise<string>>();
let storageLoaded = false;

function hashText(value: string): string {
  let h1 = 0xdeadbeef ^ value.length;
  let h2 = 0x41c6ce57 ^ value.length;
  for (let i = 0; i < value.length; i += 1) {
    const ch = value.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h2 >>> 0).toString(16)}${(h1 >>> 0).toString(16)}`;
}

function getCacheKey(text: string, targetLanguage: LanguageCode): string {
  return `${targetLanguage}:${text.length}:${hashText(text)}`;
}

function ensureStorageLoaded(): void {
  if (storageLoaded) return;
  storageLoaded = true;
  if (typeof window === 'undefined') return;
  try {
    const raw = window.sessionStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      for (const entry of parsed) {
        if (
          Array.isArray(entry) &&
          typeof entry[0] === 'string' &&
          typeof entry[1] === 'string'
        ) {
          memoryCache.set(entry[0], entry[1]);
        }
      }
    }
  } catch {
    // Ignore storage read errors (e.g., private browsing).
  }
}

function persistStorageCache(): void {
  if (typeof window === 'undefined') return;
  try {
    const entries = Array.from(memoryCache.entries()).slice(-MAX_CLIENT_CACHE_ENTRIES);
    window.sessionStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore quota or storage write errors.
  }
}

export function getCachedTranslation(
  text: string,
  targetLanguage: LanguageCode
): string | null {
  const normalized = text.trim();
  if (!normalized) return null;
  ensureStorageLoaded();
  const key = getCacheKey(normalized, targetLanguage);
  return memoryCache.get(key) ?? null;
}

function setCachedTranslation(
  text: string,
  targetLanguage: LanguageCode,
  translated: string
): void {
  ensureStorageLoaded();
  const key = getCacheKey(text, targetLanguage);
  if (memoryCache.has(key)) {
    memoryCache.delete(key);
  }
  memoryCache.set(key, translated);
  if (memoryCache.size > MAX_CLIENT_CACHE_ENTRIES) {
    const oldest = memoryCache.keys().next().value;
    if (oldest) memoryCache.delete(oldest);
  }
  persistStorageCache();
}

/**
 * Detects whether user-generated content is primarily English, Kannada,
 * mixed Kannada-English, or non-translatable (numbers/emojis/URLs/hashtags only).
 */
export function detectContentLanguage(text: string): DetectedLanguage {
  const stripped = text
    .replace(URL_REGEX, ' ')
    .replace(HANDLE_OR_TAG_REGEX, ' ')
    .trim();

  if (!stripped) return 'other';

  const kannadaCount = (stripped.match(KANNADA_CHAR_REGEX) || []).length;
  const latinCount = (stripped.match(LATIN_CHAR_REGEX) || []).length;
  const totalLetters = kannadaCount + latinCount;

  if (totalLetters < 2) return 'other';

  const kannadaRatio = kannadaCount / totalLetters;
  const latinRatio = latinCount / totalLetters;

  if (kannadaCount >= 4 && latinCount >= 4 && kannadaRatio >= 0.15 && latinRatio >= 0.15) {
    return 'mixed';
  }
  if (kannadaCount > latinCount || (kannadaCount >= 2 && latinCount < 4)) {
    return 'kn';
  }
  if (latinCount > 0) {
    return 'en';
  }
  return 'other';
}

/**
 * Returns the primary recommended translation target for any translatable post/comment:
 * - English post -> Kannada ('kn') regardless of Settings language
 * - Kannada post -> English ('en') regardless of Settings language
 * - Mixed Kannada-English post -> viewer's Settings language (and UI lets them pick the other too)
 * - Non-text content (emojis/numbers/URLs only) -> null
 */
export function getTranslationTargetLanguage(
  text: string,
  viewerLanguage: LanguageCode
): LanguageCode | null {
  const detected = detectContentLanguage(text);
  if (detected === 'other') return null;
  if (detected === 'en') return 'kn';
  if (detected === 'kn') return 'en';
  return viewerLanguage;
}

export class TranslationError extends Error {
  public readonly code: string;

  constructor(message: string, code = 'UNKNOWN') {
    super(message);
    this.name = 'TranslationError';
    this.code = code;
  }
}

export async function translateContent(
  text: string,
  targetLanguage: LanguageCode,
  sourceLanguage?: 'en' | 'kn' | 'auto'
): Promise<string> {
  const normalized = text.trim();
  if (!normalized) {
    throw new TranslationError('Nothing to translate.', 'INVALID_TEXT');
  }

  const cached = getCachedTranslation(normalized, targetLanguage);
  if (cached) {
    return cached;
  }

  const requestKey = getCacheKey(normalized, targetLanguage);
  const existingPromise = inFlightRequests.get(requestKey);
  if (existingPromise) {
    return existingPromise;
  }

  const detected = sourceLanguage ?? detectContentLanguage(normalized);
  const sourceParam: 'en' | 'kn' | 'auto' =
    detected === 'kn' || detected === 'en' ? detected : 'auto';

  const promise = (async () => {
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: normalized,
          targetLanguage,
          sourceLanguage: sourceParam,
        }),
      });

      let payload: { translatedText?: unknown; error?: unknown; code?: unknown } | null = null;
      try {
        payload = (await response.json()) as {
          translatedText?: unknown;
          error?: unknown;
          code?: unknown;
        };
      } catch {
        payload = null;
      }

      if (!response.ok) {
        const message =
          typeof payload?.error === 'string' && payload.error
            ? payload.error
            : 'Unable to translate right now.';
        const code = typeof payload?.code === 'string' ? payload.code : `HTTP_${response.status}`;
        throw new TranslationError(message, code);
      }

      const translatedText =
        typeof payload?.translatedText === 'string' ? payload.translatedText.trim() : '';

      if (!translatedText) {
        throw new TranslationError('Unable to translate right now.', 'EMPTY_RESPONSE');
      }

      setCachedTranslation(normalized, targetLanguage, translatedText);
      return translatedText;
    } finally {
      inFlightRequests.delete(requestKey);
    }
  })();

  inFlightRequests.set(requestKey, promise);
  return promise;
}
