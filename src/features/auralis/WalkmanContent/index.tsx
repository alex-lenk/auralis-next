'use client';

import { useEffect } from 'react';
import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { useAudioStore } from '@/stores/audioStore';
import { useDeviceStore } from '@/stores/deviceStore';
import Player from '@/features/auralis/Player';
import styles from './styles.module.scss';

export const WalkmanContent = () => {
  const mode = useAudioStore((state) => state.mode);
  const initializeAudio = useAudioStore((state) => state.initialize);
  const initializeDevice = useDeviceStore((state) => state.initialize);
  const t = useTranslations();
  const label = t(`musicMode.${mode}`);

  useEffect(() => {
    initializeDevice();
    initializeAudio();
  }, [initializeDevice, initializeAudio]);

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
};
