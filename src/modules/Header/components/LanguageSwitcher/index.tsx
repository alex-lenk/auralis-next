'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation';
import { clsx } from 'clsx';
import Button from '@/components/Button';
import styles from './styles.module.scss';

const LOCALES = ['ru', 'en'] as const;
type AppLocale = (typeof LOCALES)[number];

function replaceLangInPath(pathname: string, next: AppLocale) {
  const parts = pathname.split('/');
  if (LOCALES.includes(parts[1] as AppLocale)) {
    parts[1] = next;
  } else {
    parts.splice(1, 0, next);
  }
  return parts.join('/');
}

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const params = useParams<{ lang: AppLocale }>();
  const current = params?.lang ?? 'ru';

  const pathname = usePathname();
  const router = useRouter();
  const search = useSearchParams();

  const queryString = useMemo(() => {
    const qs = search?.toString();
    return qs ? `?${qs}` : '';
  }, [search]);

  const toggle = () => setOpen(v => !v);

  const switchTo = (next: AppLocale) => {
    if (next === current) return;
    const base = pathname || '/';
    const nextPath = replaceLangInPath(base, next) + queryString;
    router.push(nextPath);
    setOpen(false);
  };

  // ESC + клик вне
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !btnRef.current?.contains(t)) setOpen(false);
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
      >
        {current}
      </Button>

      {open && (
        <div
          ref={panelRef}
          role="listbox"
          aria-label="Languages"
          className={clsx(
            styles.langPanel, 'absolute top-10 right-0 border overflow-hidden flex flex-col'
          )}>
          {LOCALES.map(code => (
            <Button
              key={code}
              variant="transparent"
              size="md"
              aria-selected={current === code}
              className={clsx(
                'uppercase',
                current === code && styles.active,
              )}
              onClick={() => switchTo(code)}
            >
              {code}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
