import en from './locales/en.json' with { type: 'json' };
import zh from './locales/zh-CN.json' with { type: 'json' };

const messages = { en, 'zh-CN': zh };

export function normalizeLocale(tag) {
  return /^zh(?:[-_]|$)/i.test(tag || '') ? 'zh-CN' : 'en';
}
export let locale = normalizeLocale(Intl.DateTimeFormat().resolvedOptions().locale);
export function setLocale(tag) {
  locale = normalizeLocale(tag);
}
export function t(key, values) {
  const entry = messages[locale][key];
  if (entry === undefined) throw new Error(`Unknown translation key: ${key}`);
  const text = typeof entry === 'string' ? entry : entry[Number(values?.n) === 1 ? 'one' : 'other'];
  return values ? text.replace(/\{(\w+)\}/g, (_, name) => String(values[name])) : text;
}
