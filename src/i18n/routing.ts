import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['ru', 'en'] as const,
  defaultLocale: 'ru',
  localePrefix: 'always',
});

export type Locale = (typeof routing.locales)[number];

export const { Link, usePathname, useRouter } = createNavigation(routing);

/** `^/(ru|en)(?=/|$)` — собирается из routing.locales, чтобы список локалей жил в одном месте. */
export const LOCALE_PREFIX_PATTERN = new RegExp(`^/(${routing.locales.join('|')})(?=/|$)`);

export const isLocale = (value: string): value is Locale =>
  (routing.locales as readonly string[]).includes(value);

/** `/en/walkman` → `/walkman`, `/ru` → `/` */
export const stripLocale = (pathname: string): string =>
  pathname.replace(LOCALE_PREFIX_PATTERN, '') || '/';
