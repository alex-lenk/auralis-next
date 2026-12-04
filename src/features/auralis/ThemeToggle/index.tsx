'use client';

import { useTheme } from 'next-themes';
import { Theme } from '@/shared/enum/AURALIS/theme';
import { useMounted } from '@/shared/hooks';
import { Icons } from '@/features/auralis/Sprite/iconsList';
import Sprite from '@/features/auralis/Sprite';
import styles from './styles.module.scss';

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) return null;

  const isDark = resolvedTheme === Theme.Dark;

  return (
    <button
      onClick={() => setTheme(isDark ? Theme.Light : Theme.Dark)}
      className={styles.toggle}
      aria-label="Toggle theme"
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <Sprite icon={Icons.sun} className={styles.sun} />
      <Sprite icon={Icons.moon} className={styles.moon} />
    </button>
  );
};

export default ThemeToggle;
