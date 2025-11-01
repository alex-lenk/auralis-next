'use client';

import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import { clsx } from 'clsx';
import { externalLinks, urlPage } from '@/shared/enum/urlPage';
import StorageConsent from '@/modules/Footer/components/StorageConsent';
import { useL } from '@/i18n/client/LocaleContext';
import styles from './styles.module.scss';

const LOCALES = ['ru', 'en'] as const;
type AppLocale = (typeof LOCALES)[number];

function stripLocale(pathname: string) {
  return pathname.replace(/^\/(ru|en)(?=\/|$)/, '') || '/';
}

export default function Footer() {
  const dict = useL();
  const pathname = usePathname() || '/';
  const { lang } = useParams<{ lang: AppLocale }>();
  const currentYear = new Date().getFullYear();

  const hiddenPaths: string[] = [urlPage.Walkman];
  const pathNoLocale = stripLocale(pathname);
  if (hiddenPaths.includes(pathNoLocale)) return null;

  return (
    <>
      <footer className={clsx(styles.footer, 'container mx-auto shrink-0 py-4 px-4 mt-auto')}>
        <div className={clsx(styles.footerCopy)}>
          ©{currentYear} <span className="font-accent">Auralis</span> {dict.footer.copy}
          <Link
            href={externalLinks.AlexLenk}
            className="font-accent font-bold"
            target="_blank"
            rel="noopener noreferrer"
          >
            &nbsp;AlexLenk
          </Link>
        </div>

        <Link className="font-accent" href={`/${lang}${urlPage.Policy}`}>
          {dict.footer.consent}
        </Link>
      </footer>

      <StorageConsent />
    </>
  );
}
