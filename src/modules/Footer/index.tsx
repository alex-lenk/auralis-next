'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'next-i18next';
import { clsx } from 'clsx';
import { externalLinks, urlPage } from '@/shared/enum/urlPage';
import StorageConsent from '@/modules/Footer/components/StorageConsent';
import styles from './styles.module.scss';

const Footer = () => {
  const { t } = useTranslation();
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  const hiddenPaths: string[] = [urlPage.Walkman];
  const widthScreen = typeof window !== 'undefined' ? document.documentElement.clientWidth : 1920;

  if (widthScreen < 1200 && hiddenPaths.includes(pathname)) {
    return null;
  }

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
};

export default Footer;
