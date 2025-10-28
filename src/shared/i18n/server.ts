import { createInstance, i18n as I18nInstance } from 'i18next';
import resourcesToBackend from 'i18next-resources-to-backend';
import { initReactI18next } from 'react-i18next/initReactI18next';
import { i18nOptions } from './settings';

export async function initServerI18n(locale: string): Promise<I18nInstance> {
  const i18n = createInstance();
  await i18n
    .use(initReactI18next)
    .use(
      resourcesToBackend((lng: string, ns: string) =>
        import(`../../../public/locales/${lng}/${ns}.json`)
      )
    )
    .init({ ...i18nOptions, lng: locale });
  return i18n;
}
