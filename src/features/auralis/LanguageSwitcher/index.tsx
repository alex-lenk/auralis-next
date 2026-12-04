'use client';

import { useLocale } from 'next-intl';
import { useTransition, useState, useEffect, useRef } from 'react';
import { clsx } from 'clsx';
import { routing, useRouter, usePathname, type Locale } from '@/i18n/routing';
import Button from '@/features/auralis/Button';
import styles from './styles.module.scss';

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  const toggle = () => setOpen(v => !v);

  const switchLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) {
      setOpen(false);
      return;
    }

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !btnRef.current?.contains(target)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);

    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <div className="relative">
      <Button
        ref={btnRef}
        variant="transparent"
        size="md"
        className={clsx(styles.lang, 'flex items-center cursor-pointer uppercase')}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Switch language"
        onClick={toggle}
        disabled={isPending}
      >
        {locale}
      </Button>

      {open && (
        <div
          ref={panelRef}
          role="listbox"
          aria-label="Languages"
          className={clsx(
            styles.langPanel,
            'absolute top-10 right-0 border overflow-hidden flex flex-col'
          )}
        >
          {routing.locales.map(code => (
            <Button
              key={code}
              variant="transparent"
              size="md"
              role="option"
              aria-selected={locale === code}
              className={clsx(
                styles.btn,
                'uppercase',
                locale === code && styles.active
              )}
              onClick={() => switchLocale(code)}
            >
              {code}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
