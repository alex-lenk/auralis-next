export const defaultNS = 'translation';
export const fallbackLng = 'ru';
export const languages = ['ru', 'en'] as const;

export const i18nOptions = {
  supportedLngs: languages,
  fallbackLng,
  defaultNS,
  ns: [defaultNS],
  interpolation: { escapeValue: false },
};
