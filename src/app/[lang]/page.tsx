import { clsx } from 'clsx';
import Intro from '@/components/Intro';
import { getDictionary } from '@/i18n/server';
import { LangParams } from '@/shared/utils/locales';
import styles from '@/components/Intro/page.module.scss';

export default async function Home(
  { params }: { params: Promise<LangParams['params']> }
) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="flex flex-col items-center justify-center grow p-6 text-center">
      <h1 className="mb-5 text-5xl font-bold font-accent">Auralis</h1>

      <p
        className={clsx(styles.introtext, 'text-secondary mb-7 text-lg')}
        dangerouslySetInnerHTML={{ __html: dict.homePage.subtitle }}
      />

      <Intro ctaText={dict.homePage.textButton} />
    </div>
  );
}
