'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Loader } from 'lucide-react';
import useStore from '@/stores/StoreContext';
import Button from '@/components/Button';
import { useL } from '@/i18n/client/LocaleContext';
import styles from './page.module.scss';

type IntroProps = {
  ctaText: string;
};

const Intro = observer(({ ctaText }: IntroProps) => {
  const dict = useL();
  const router = useRouter();

  const { deviceFingerprintStore } = useStore();
  const [loading, setLoading] = useState(false);

  const navigate = (href: string, opts?: { replace?: boolean }) => {
    if (opts?.replace) {
      router.replace(href);
    } else {
      router.push(href);
    }
  };

  const handleButtonClick = async () => {
    setLoading(true);
    await deviceFingerprintStore.handleAnonymousRegistration(navigate);
    setLoading(false);
  };

  const errorMap: Record<string, string> = {
    NETWORK_ERROR: dict.errors.network,
    UNKNOWN_ERROR: dict.errors.unknown,
    FINGERPRINT_NOT_READY: dict.errors.fingerprintNotReady,
  };

  const errorText = deviceFingerprintStore.error
    ? errorMap[deviceFingerprintStore.error] ?? dict.errors.unknown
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
