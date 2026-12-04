'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { useAudioStore } from '@/stores/audioStore';
import { musicMode } from '@/shared/enum/AURALIS/playlist';
import { musicModeToIcon } from '@/shared/mapping/musicModeToIcon';
import Button from '@/features/auralis/Button';
import Tooltip from '@/features/auralis/Tooltip';
import styles from '@/features/auralis/Player/styles.module.scss';

type MusicModeValue = (typeof musicMode)[keyof typeof musicMode];

const ModeList = () => {
  const currentMode = useAudioStore((state) => state.mode);
  const setMode = useAudioStore((state) => state.setMode);
  const t = useTranslations();
  const [modeSwitchLocked, setModeSwitchLocked] = useState(false);

  const modes = Object.values(musicMode) as MusicModeValue[];

  const getModeLabel = (mode: MusicModeValue): string => t(`musicMode.${mode}`);

  const handleModeClick = (selectedMode: MusicModeValue) => {
    if (modeSwitchLocked || currentMode === selectedMode) return;

    setMode(selectedMode);
    setModeSwitchLocked(true);
    setTimeout(() => setModeSwitchLocked(false), 1500);
  };

  return (
    <div className={clsx(styles.modeList)}>
      {modes.map(instance => (
        <Button
          key={instance}
          variant="transparent"
          size="xl"
          isIcon
          disabled={modeSwitchLocked}
          className={clsx(
            styles.modeItem,
            'relative group',
            currentMode === instance && styles.modeActive,
            modeSwitchLocked && 'opacity-30 pointer-events-none cursor-not-allowed',
          )}
          onClick={() => handleModeClick(instance)}
          iconName={musicModeToIcon[instance]}
          aria-label={getModeLabel(instance)}
        >
          <Tooltip>{getModeLabel(instance)}</Tooltip>
        </Button>
      ))}
    </div>
  );
};

export default ModeList;
