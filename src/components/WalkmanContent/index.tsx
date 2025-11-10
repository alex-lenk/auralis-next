'use client';

import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { clsx } from 'clsx';
import { Loader } from 'lucide-react';
import useStore from '@/stores/StoreContext';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import { urlPage } from '@/shared/enum/urlPage';
import Player from '@/modules/Player';
import styles from './styles.module.scss';

export const WalkmanContent = observer(() => {
  const { deviceFingerprintStore, audioStore } = useStore();
  const router = useRouter();
  const t = useTranslations();
  const label = t(`musicMode.${audioStore.mode}`) || audioStore.mode;

  useEffect(() => {
    const checkFingerprint = async () => {
      if (!deviceFingerprintStore.fingerprint.fingerprintHash) {
        await deviceFingerprintStore.loadFingerprint();
      }

      if (!deviceFingerprintStore.fingerprint.fingerprintHash) {
        router.replace(urlPage.Index);
      } else {
        await audioStore.initialize();
      }
    };

    checkFingerprint();
  }, [deviceFingerprintStore, audioStore, router]);

  useEffect(() => {
    if (!label) return;
    document.title = `${label} — Auralis`;
  }, [label]);

  if (deviceFingerprintStore.loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div className="container mx-auto h-full flex flex-col items-center justify-center">
      <h1 className={clsx(styles.title, 'font-bold')}>
        {label}
      </h1>

      <Player />
    </div>
  );
});
