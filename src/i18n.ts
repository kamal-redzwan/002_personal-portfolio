/*
 * Language helpers. Malay pages live under /ms/; everything else is English.
 */
export type Lang = 'en' | 'ms';

export const langFromUrl = (url: URL): Lang => (url.pathname === '/ms' || url.pathname.startsWith('/ms/') ? 'ms' : 'en');

/* display names for article categories (the stored value stays English) */
export const categoryLabel: Record<Lang, Record<string, string>> = {
  en: { Business: 'Business', Guides: 'Guides', AI: 'AI', Design: 'Design', Process: 'Process' },
  ms: { Business: 'Perniagaan', Guides: 'Panduan', AI: 'AI', Design: 'Reka bentuk', Process: 'Proses' },
};

export const dateFormat = (lang: Lang, month: 'long' | 'short' = 'long') =>
  new Intl.DateTimeFormat(lang === 'ms' ? 'ms-MY' : 'en-GB', { day: 'numeric', month, year: 'numeric' });

export const paths = {
  home: { en: '/', ms: '/ms/' },
  insights: { en: '/insights/', ms: '/ms/artikel/' },
  article: (lang: Lang, id: string) => (lang === 'en' ? `/insights/${id}/` : `/ms/artikel/${id}/`),
  project: (lang: Lang, id: string) => (lang === 'en' ? `/projects/${id}/` : `/ms/projek/${id}/`),
};
