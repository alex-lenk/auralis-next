import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { clsx } from 'clsx';
import useStore from '@/stores/StoreContext';
import { useL } from '@/i18n/client/LocaleContext';
import type { Dict } from '@/i18n/server';
import { musicMode } from '@/shared/enum/playlist';
import { musicModeToIcon } from '@/shared/mapping/musicModeToIcon';
import Button from '@/components/Button';
import styles from '@/modules/Player/styles.module.scss';

type ModeKey = keyof Dict['musicMode'];
type ModeEnum = (typeof musicMode)[keyof typeof musicMode];

const ModeList = observer(() => {
  const { audioStore } = useStore();
  const t = useL();
  const [modeSwitchLocked, setModeSwitchLocked] = useState(false);
  const modes = Object.values(musicMode) as ModeKey[];

  const getModeLabel = (mode: ModeKey) => t.musicMode?.[mode] ?? mode;

  const toEnum = (v: ModeKey): ModeEnum => v as unknown as ModeEnum;

  const handleModeClick = (instance: ModeKey) => {
    const current = String(audioStore.mode) as ModeKey;
    if (modeSwitchLocked || current === instance) return;

    audioStore.setMode(toEnum(instance));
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
            (String(audioStore.mode) as ModeKey) === instance && styles.modeActive,
            modeSwitchLocked && 'opacity-30 pointer-events-none cursor-not-allowed',
          )}
          onClick={() => handleModeClick(instance)}
          iconName={musicModeToIcon[instance]}
          aria-label={getModeLabel(instance)}
        >
          <span
            className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max px-2 py-1 rounded bg-black text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          >
            {getModeLabel(instance)}
          </span>
        </Button>
      ))}
    </div>
  );
});

export default ModeList;
