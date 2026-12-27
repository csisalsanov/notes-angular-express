export const SUPPORTED_LANGS = ['en', 'ru'] as const;

export type Language = (typeof SUPPORTED_LANGS)[number];

export const LANG_STORAGE_KEY = 'lang';

export function getInitialLanguage(): Language {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  return SUPPORTED_LANGS.includes(saved as Language) ? (saved as Language) : 'en';
}
