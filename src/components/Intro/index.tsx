'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { clsx } from 'clsx';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'next-i18next';
import { Loader } from 'lucide-react';
import useStore from '@/stores/StoreContext';
import Button from '@/components/Button';
import styles from './page.module.scss';

const Intro = observer(() => {
  const { t } = useTranslation();
  const router = useRouter();
  const navigate = (href: string, opts?: { replace?: boolean }) => {
    if (opts?.replace) router.replace(href);
    else router.push(href);
  };

  const { deviceFingerprintStore } = useStore();
  const [loading, setLoading] = useState(false);

  const handleButtonClick = async () => {
    setLoading(true);
    await deviceFingerprintStore.handleAnonymousRegistration(navigate);
    setLoading(false);
  };

  return (
    <>
      <p
        className={clsx(styles.introtext, 'text-secondary mb-7 text-lg')}
        dangerouslySetInnerHTML={{ __html: t('homePage.subtitle') }}
      />
      {deviceFingerprintStore.error && (
        <p className="text-red-500 mt-4 mb-6">{deviceFingerprintStore.error}</p>
      )}

      <Button
        onClick={handleButtonClick}
        disabled={loading}
        className={styles.btn}
      >
        {t('homePage.textButton')}
        {loading && <Loader className="animate-spin" size={24} />}
      </Button>
    </>
  );
});

export default Intro;
