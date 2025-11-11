'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState, useTransition } from 'react';
import { Icons } from '@/components/Sprite/iconsList';
import Sprite from '@/components/Sprite';
import styles from './styles.module.scss';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [, startTransition] = useTransition();

  useEffect(() => {
    startTransition(() => {
      setMounted(true);
    });
  }, []);

  if (!mounted) return null;

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={styles.toggle}
      aria-label="Toggle theme"
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <span className={styles.check}>
        <span className={styles.icon}>
          <Sprite icon={Icons.sun} className={styles.sun} />
          <Sprite icon={Icons.moon} className={styles.moon} />
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;
