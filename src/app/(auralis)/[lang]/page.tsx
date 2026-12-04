import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { clsx } from 'clsx';
import Intro from '@/features/auralis/Intro';
import styles from '@/features/auralis/Intro/page.module.scss';

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang });

  return {
    title: `${t('general.headTitle')}`,
    description: t('general.description'),
  };
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang });

  return (
    <div className="flex flex-col items-center justify-center grow p-6 text-center">
      <h1 className="mb-5 text-5xl font-bold font-accent">Auralis</h1>

      <p
        className={clsx(styles.introtext, 'text-secondary mb-7 text-lg')}
        dangerouslySetInnerHTML={{ __html: t('homePage.subtitle') }}
      />

      <Intro ctaText={t('homePage.textButton')} />
    </div>
  );
}
