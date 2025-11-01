import 'server-only';
import type { AppLocale } from '@/shared/utils/locales';

const loaders = {
  ru: () => import('../dictionaries/ru.json').then(m => m.default),
  en: () => import('../dictionaries/en.json').then(m => m.default),
} as const;

export type Dict = Awaited<ReturnType<typeof loaders['ru']>>;

export async function getDictionary(locale: AppLocale): Promise<Dict> {
  const load = loaders[locale];
  if (!load) {
    return loaders.ru();
  }
  return load();
}
