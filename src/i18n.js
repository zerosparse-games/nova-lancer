// Language support: Japanese ('ja') and English ('en'). Only one language is shown at a time.
//
// Text in scripts is written as a pair, { ja: '…', en: '…' }, next to where it is used, and turned into the
// current language with tr() at the moment it is shown (radio, tips, banners, briefings …). Plain strings pass
// through tr() unchanged, so names and numbers need no pair.
//
// Static text in template.html carries its English in a data-en attribute (data-en-aria for aria-label); the
// Japanese is the element's own text, remembered the first time applyLang() runs. Elements with the class
// ja-only are hidden in English (Japanese subtitles under an English heading, the katakana logo).
import { G } from './core.js';

export const LANGS = ['en', 'ja'];
export const LANG_NAMES = { en: 'ENGLISH', ja: '日本語' };

export const lang = () => (G.settings?.lang === 'ja' ? 'ja' : 'en');
export const isEn = () => lang() === 'en';

export function tr(v) {
  // a language that is present but null means "nothing in this language" (no fallback)
  if (v && typeof v === 'object' && !Array.isArray(v) && ('ja' in v || 'en' in v)) return lang() in v ? v[lang()] : (v.ja ?? v.en);
  return v;
}

// Text-typing speeds. English lines are two to three times longer in characters than the Japanese ones, so they
// type faster and blip less often, keeping the radio in step with the distance-timed stage scripts.
export const typeRate = (jaRate) => (isEn() ? jaRate * 1.8 : jaRate);
export const blipEvery = () => (isEn() ? 3 : 2);
export const holdPerChar = () => (isEn() ? 0.011 : 0.02);

const listeners = [];
export function onLangChange(fn) { listeners.push(fn); }

export function applyLang() {
  const L = lang();
  document.documentElement.lang = L;
  for (const el of document.querySelectorAll('[data-en]')) {
    if (el.dataset.ja === undefined) el.dataset.ja = el.textContent;
    el.textContent = L === 'en' ? el.dataset.en : el.dataset.ja;
  }
  for (const el of document.querySelectorAll('[data-en-aria]')) {
    if (el.dataset.jaAria === undefined) el.dataset.jaAria = el.getAttribute('aria-label') || '';
    el.setAttribute('aria-label', L === 'en' ? el.dataset.enAria : el.dataset.jaAria);
  }
  for (const fn of listeners) fn(L);
}
