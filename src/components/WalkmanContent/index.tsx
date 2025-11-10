'use client';

import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import useStore from '@/stores/StoreContext';
import Player from '@/modules/Player';
import styles from './styles.module.scss';

export const WalkmanContent = observer(() => {
  const { audioStore } = useStore();
  const t = useTranslations();
  const label = t(`musicMode.${audioStore.mode}`) || audioStore.mode;

  useEffect(() => {
    audioStore.initialize();
  }, [audioStore]);

  useEffect(() => {
    if (!label) return;
    document.title = `${label} — Auralis`;
  }, [label]);

  return (
    <div className="container mx-auto h-full flex flex-col items-center justify-center">
      <h1 className={clsx(styles.title, 'font-bold')}>
        {label}
      </h1>

      <Player />
    </div>
  );
});
