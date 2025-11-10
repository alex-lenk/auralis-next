export const LOCALES = ['ru', 'en'] as const;

export type AppLocale = typeof LOCALES[number];

export const DEFAULT_LOCALE: AppLocale = 'ru';

export type LangParams = {
  params: { lang: AppLocale };
};

export type LangProps = LangParams & {
  children: React.ReactNode;
};

export const withLocale = (lang: AppLocale, path: string) =>
  `/${lang}${path.startsWith('/') ? path : `/${path}`}`;
