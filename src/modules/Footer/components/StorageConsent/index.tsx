'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

import Button from '@/components/Button';
import { urlPage } from '@/shared/enum/urlPage';
import { useL } from '@/i18n/client/LocaleContext';
import { withLocale, type AppLocale } from '@/shared/utils/locales';

export default function StorageConsent() {
  const dict = useL();
  const { lang } = useParams<{ lang: AppLocale }>();

  const [isVisible, setIsVisible] = useState<boolean | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => {
      try {
        const hasConsent = localStorage.getItem('storageConsent');
        setIsVisible(!hasConsent);
      } catch {
        setIsVisible(false);
      }
    });

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'storageConsent') setIsVisible(false);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleClose = () => {
    try {
      localStorage.setItem('storageConsent', 'true');
    } catch {}
    setIsVisible(false);
  };

  if (isVisible !== true) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 p-3 z-50">
      <div className="container mx-auto flex items-center justify-between text-white">
        <div className="text-sm">
          {dict.storageConsent.message}
          <Link
            href={withLocale(lang, urlPage.Policy)}
            className="ms-2 text-blue-400 hover:underline"
          >
            {dict.storageConsent.details}
          </Link>
        </div>

        <Button
          variant="transparent"
          onClick={handleClose}
          className="bg-transparent hover:bg-gray-700 text-white border border-white"
        >
          {dict.storageConsent.close}
        </Button>
      </div>
    </div>
  );
}
