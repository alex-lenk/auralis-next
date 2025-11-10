'use client';

import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { useTranslations } from 'next-intl';
import { Loader } from 'lucide-react';
import { useRouter } from '@/i18n/routing';
import useStore from '@/stores/StoreContext';
import Button from '@/components/Button';
import styles from './page.module.scss';

type IntroProps = {
  ctaText: string;
};

const Intro = observer(({ ctaText }: IntroProps) => {
  const t = useTranslations();
  const router = useRouter();
  const { deviceFingerprintStore } = useStore();
  const [loading, setLoading] = useState(false);

  const handleButtonClick = async () => {
    setLoading(true);

    await deviceFingerprintStore.handleAnonymousRegistration(router);

    setLoading(false);
  };

  const errorMap: Record<string, string> = {
    NETWORK_ERROR: t('errors.network'),
    UNKNOWN_ERROR: t('errors.unknown'),
    FINGERPRINT_NOT_READY: t('errors.fingerprintNotReady'),
  };

  const errorText = deviceFingerprintStore.error
    ? errorMap[deviceFingerprintStore.error] ?? t('errors.unknown')
    : null;

  return (
    <>
      {errorText && <p className="text-red-500 mt-4 mb-6">{errorText}</p>}

      <Button
        onClick={handleButtonClick}
        disabled={loading}
        className={styles.btn}
      >
        {ctaText}
        {loading && <Loader className="animate-spin" size={24} />}
      </Button>
    </>
  );
});

export default Intro;
