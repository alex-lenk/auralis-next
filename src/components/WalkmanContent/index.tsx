'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { clsx } from 'clsx';
import { Loader } from 'lucide-react';

import useStore from '@/stores/StoreContext';
import { urlPage } from '@/shared/enum/urlPage';
import Player from '@/modules/Player';
import styles from './styles.module.scss';

export const WalkmanContent = observer(() => {
  const { deviceFingerprintStore, audioStore } = useStore();
  const router = useRouter();
  const { t } = useTranslation();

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

  if (deviceFingerprintStore.loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div className="container mx-auto flex flex-col items-center justify-center p-6">
      <h1 className={clsx(styles.title, 'font-bold')}>
        {t(`musicMode.${audioStore.mode}`)}
      </h1>

      <Player />
    </div>
  );
});
