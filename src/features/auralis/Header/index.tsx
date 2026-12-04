'use client';

import Image from 'next/image';
import { clsx } from 'clsx';
import { useTheme } from 'next-themes';
import { Link } from '@/i18n/routing';
import { urlPage } from '@/shared/enum/AURALIS/urlPage';
import { Theme } from '@/shared/enum/AURALIS/theme';
import { useMounted } from '@/shared/hooks';
import ThemeToggle from '@/features/auralis/ThemeToggle';
import LanguageSwitcher from '@/features/auralis/LanguageSwitcher';
import styles from './styles.module.scss';

const Header = () => {
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();

  const logo = mounted && resolvedTheme === Theme.Light ? 'logo-dark' : 'logo';

  return (
    <header className={clsx(styles.header, 'container mx-auto flex items-center justify-between shrink-0 px-4')}>
      <Link href={urlPage.Index} className={clsx(styles.logo, 'flex items-center')}>
        <Image
          className="max-h-full"
          src={`/assets/auralis/img/logo/${logo}.svg`}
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
