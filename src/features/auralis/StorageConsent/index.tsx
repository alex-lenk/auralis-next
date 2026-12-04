'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import Button from '@/features/auralis/Button';
import { urlPage } from '@/shared/enum/AURALIS/urlPage';

const STORAGE_KEY = 'storageConsent';

export default function StorageConsent() {
  const t = useTranslations();

  const [isVisible, setIsVisible] = useState<boolean | null>(null);

  useEffect(() => {
    // Читаем в микротаске: синхронный setState в теле эффекта вызывает каскадный ререндер.
    Promise.resolve().then(() => {
      try {
        setIsVisible(!localStorage.getItem(STORAGE_KEY));
      } catch {
        setIsVisible(false);
      }
    });

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setIsVisible(false);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleClose = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // приватный режим — согласие просто не сохранится
    }
    setIsVisible(false);
  };

  if (isVisible !== true) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 p-3 z-50">
      <div className="container mx-auto flex items-center justify-between text-white">
        <div className="text-sm">
          {t('storageConsent.message')}
          <Link
            href={urlPage.Policy}
            className="ms-2 text-blue-400 hover:underline"
          >
            {t('storageConsent.details')}
          </Link>
        </div>

        <Button
          variant="transparent"
          onClick={handleClose}
          className="bg-transparent hover:bg-gray-700 text-white border border-white"
        >
          {t('storageConsent.close')}
        </Button>
      </div>
    </div>
  );
}
