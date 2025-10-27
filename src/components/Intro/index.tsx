'use client';

import { clsx } from 'clsx';
import { useTranslation } from 'next-i18next';
import useStore from '@/stores/StoreContext';
// import Button from '@/components/Button';
import styles from './page.module.scss';

const Intro = () => {
  const { t } = useTranslation();
  const { deviceFingerprintStore } = useStore();
  return (
    <>
      <p
        className={clsx(styles.introtext, 'text-secondary mb-7 text-lg')}
        dangerouslySetInnerHTML={{ __html: t('homePage.subtitle') }}
      />
      {deviceFingerprintStore.error && (
        <p className="text-red-500 mt-4 mb-6">{deviceFingerprintStore.error}</p>
      )}
{/*

      <Button
        onClick={handleButtonClick}
        disabled={loading}
        className={styles.btn}
      >
        {t('homePage.textButton')}
        {loading && <Loader className="animate-spin" size={24} />}
      </Button>
      */}
    </>
  );
};

export default Intro;
