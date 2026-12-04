import { getRequestConfig } from 'next-intl/server';
import { routing, isLocale } from '@/i18n/routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = requested && isLocale(requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`./dictionaries/${locale}.json`)).default
  };
});
