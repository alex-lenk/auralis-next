'use client';

import Image from 'next/image';
import { clsx } from 'clsx';
import { observer } from 'mobx-react-lite';
import { Link } from '@/i18n/routing';
import useStore from '@/stores/StoreContext';
import { Theme } from '@/shared/enum/theme';
import { urlPage } from '@/shared/enum/urlPage';
import ThemeToggle from '@/modules/Header/components/ThemeToggle';
import LanguageSwitcher from '@/modules/Header/components/LanguageSwitcher';
import styles from './styles.module.scss';

const Header = observer(() => {
  const { themeToggleStore } = useStore();
  const logo = themeToggleStore.theme === Theme.Dark ? 'logo' : 'logo-dark';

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
});

export default Header;
