'use client';

import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { clsx } from 'clsx';
import { Link, stripLocale } from '@/i18n/routing';
import { externalLinks, urlPage } from '@/shared/enum/AURALIS/urlPage';
import { useWindowWidth } from '@/shared/hooks';
import { MOBILE_BREAKPOINT } from '@/shared/utils/constants';
import StorageConsent from '@/features/auralis/StorageConsent';
import styles from './styles.module.scss';

const HIDDEN_PATHS: string[] = [urlPage.Walkman];

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname() || '/';
  const widthScreen = useWindowWidth();
  const currentYear = new Date().getFullYear();

  const isMobile = widthScreen > 0 && widthScreen < MOBILE_BREAKPOINT;

  if (isMobile && HIDDEN_PATHS.includes(stripLocale(pathname))) return null;

  return (
    <>
      <footer className={clsx(styles.footer, 'container mx-auto shrink-0 py-4 px-4 mt-auto')}>
        <div className={clsx(styles.footerCopy)}>
          ©{currentYear} <span className="font-accent">Auralis</span> {t('footer.copy')}
          <Link
            href={externalLinks.AlexLenk}
            className="font-accent font-bold"
            target="_blank"
          >
            &nbsp;AlexLenk
          </Link>.&nbsp;
          {t('footer.designBy')}
          <Link
            href={externalLinks.uiUxDesign}
            className="font-accent font-bold"
            target="_blank"
          >&nbsp;{t('footer.designByName')}</Link>.
        </div>

        <Link className="font-accent" href={urlPage.Policy}>
          {t('footer.consent')}
        </Link>
      </footer>

      <StorageConsent />
    </>
  );
}
