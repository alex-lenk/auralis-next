'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { useAudioStore } from '@/stores/audioStore';
import { useWindowWidth } from '@/shared/hooks';
import { MOBILE_BREAKPOINT } from '@/shared/utils/constants';
import Button from '@/features/auralis/Button';
import Tooltip from '@/features/auralis/Tooltip';
import { Icons } from '@/features/auralis/Sprite/iconsList';
import { Slider } from '@/features/auralis/Slider';
import styles from './styles.module.scss';

const Control = () => {
  const mode = useAudioStore((state) => state.mode);
  const isPlaying = useAudioStore((state) => state.isPlaying);
  const isMuted = useAudioStore((state) => state.isMuted);
  const volume = useAudioStore((state) => state.volume);
  const nextSegment = useAudioStore((state) => state.nextSegment);
  const togglePlay = useAudioStore((state) => state.togglePlay);
  const toggleMute = useAudioStore((state) => state.toggleMute);
  const setVolume = useAudioStore((state) => state.setVolume);

  const t = useTranslations();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isVolumeActive, setIsVolumeActive] = useState(true);
  const widthScreen = useWindowWidth();
  const musicModeLabel = t(`musicMode.${mode}`);
  const isMobile = widthScreen < MOBILE_BREAKPOINT;

  const handleRefresh = () => {
    if (isRefreshing) return;

    nextSegment();
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  const handleToggleVolume = () => {
    setIsVolumeActive((prev) => !prev);
  };

  return (
    <div className={clsx(
      styles.control,
      !isVolumeActive && styles.controlVolumeActive
    )}>
      <div className={clsx(styles.controlUpdate, isMobile && !isVolumeActive && 'd-none')}>
        <Button
          variant="transparent"
          onClick={handleRefresh}
          disabled={isRefreshing}
          isIcon
          className={clsx(
            styles.controlBtn,
            styles.controlBtnUpdate,
            'relative group mr-6',
            isRefreshing && 'opacity-50 pointer-events-none cursor-not-allowed',
          )}
          iconName={Icons.update}
        >
          <Tooltip>{t('player.updateList')} «{musicModeLabel}»</Tooltip>
        </Button>
      </div>

      <div className={clsx(styles.controlPlaying, isMobile && !isVolumeActive && 'd-none')}>
        <Button
          variant="transparent"
          size="md"
          isIcon
          onClick={togglePlay}
          className={clsx(styles.controlBtn, 'relative group')}
          iconName={isPlaying ? Icons.pause : Icons.play}
        >
          <Tooltip>{isPlaying ? t('player.pause') : t('player.play')}</Tooltip>
        </Button>
      </div>

      <div className={styles.controlWrapper}>
        {
          isVolumeActive && (
              <Button
                variant="transparent"
                size="md"
                isIcon
                iconName={Icons.volume}
                onClick={handleToggleVolume}
                className={clsx(
                  styles.controlBtn,
                  styles.controlBtnToggle
                )}
              />
          )
        }

        <div className={clsx(styles.controlVolume, isMobile && isVolumeActive && 'd-none')}>
          <Button
            variant="transparent"
            size="md"
            isIcon
            iconName={Icons.close}
            onClick={handleToggleVolume}
            className={styles.controlBtnClose}
          />

          <Button
            variant="transparent"
            size="md"
            isIcon
            onClick={toggleMute}
            iconName={Icons.volume}
            className={clsx(
              styles.controlBtnVolume,
              isMuted && styles.controlBtnVolumeMuted,
              'relative group'
            )}
          >
            <Tooltip>{isMuted ? t('player.soundOff') : t('player.soundOn')}</Tooltip>
          </Button>

          <Slider
            className="w-32"
            defaultValue={[volume]}
            max={100}
            step={1}
            onValueChange={(v) => setVolume(v[0])}
          />
        </div>
      </div>
    </div>
  );
};

export default Control;
