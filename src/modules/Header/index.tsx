'use client';

import Image from 'next/image';
import { clsx } from 'clsx';
import { useTheme } from 'next-themes';
import { useEffect, useState, useTransition } from 'react';
import { Link } from '@/i18n/routing';
import { urlPage } from '@/shared/enum/urlPage';
import ThemeToggle from '@/modules/Header/components/ThemeToggle';
import LanguageSwitcher from '@/modules/Header/components/LanguageSwitcher';
import styles from './styles.module.scss';

const Header = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [, startTransition] = useTransition();

  useEffect(() => {
    startTransition(() => {
      setMounted(true);
    });
  }, []);

  const logo = mounted && theme === 'light' ? 'logo-dark' : 'logo';

  return (
    <header className={clsx(styles.header, 'container mx-auto flex items-center justify-between shrink-0 px-4')}>
      <Link href={urlPage.Index} className={clsx(styles.logo, 'flex items-center')}>
        <Image
          className="max-h-full"
          src={`/assets/img/logo/${logo}.svg`}
          alt="Auralis"
          width={117}
          height={24}
        />
      </Link>

      <div className="flex items-center gap-4 ms-auto">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
