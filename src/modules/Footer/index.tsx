'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { clsx } from 'clsx';
import { Link } from '@/i18n/routing';
import { externalLinks, urlPage } from '@/shared/enum/urlPage';
import StorageConsent from '@/modules/Footer/components/StorageConsent';
import styles from './styles.module.scss';

function stripLocale(pathname: string) {
  return pathname.replace(/^\/(ru|en)(?=\/|$)/, '') || '/';
}

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname() || '/';
  const currentYear = new Date().getFullYear();

  const [isMobile, setIsMobile] = useState(false);

  const hiddenPaths: string[] = [urlPage.Walkman];
  const pathNoLocale = stripLocale(pathname);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1200);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

 if (isMobile && hiddenPaths.includes(pathNoLocale)) return null;

  return (
    <>
      <footer className={clsx(styles.footer, 'container mx-auto shrink-0 py-4 px-4 mt-auto')}>
        <div className={clsx(styles.footerCopy)}>
          ©{currentYear} <span className="font-accent">Auralis</span> {t('footer.copy')}
          <Link
            href={externalLinks.AlexLenk}
            className="font-accent font-bold"
            target="_blank"
            rel="noopener noreferrer"
          >
            &nbsp;AlexLenk
          </Link>
        </div>

        <Link className="font-accent" href={urlPage.Policy}>
          {t('footer.consent')}
        </Link>
      </footer>

      <StorageConsent />
    </>
  );
}
