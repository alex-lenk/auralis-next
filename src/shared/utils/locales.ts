export const LOCALES = ['ru', 'en'] as const;
export type AppLocale = typeof LOCALES[number];
export const DEFAULT_LOCALE: AppLocale = 'ru';

export type LangParams = {
  params: { lang: AppLocale };
};

export type LangProps = LangParams & {
  children: React.ReactNode;
};

export const isLocale = (v: string): v is AppLocale =>
  (LOCALES as readonly string[]).includes(v as AppLocale);

export const LOCALE_PREFIX_RE = new RegExp(`^/(${LOCALES.join('|')})(?=/|$)`);

export const stripLocale = (pathname: string) =>
  pathname.replace(LOCALE_PREFIX_RE, '') || '/';

export const withLocale = (lang: AppLocale, path: string) =>
  `/${lang}${path.startsWith('/') ? path : `/${path}`}`;

export const replaceLangInPath = (pathname: string, next: AppLocale) => {
  const parts = pathname.split('/');
  if (isLocale(parts[1])) parts[1] = next;
  else parts.splice(1, 0, next);
  return parts.join('/');
};
