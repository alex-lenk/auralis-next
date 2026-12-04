import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Intro from '@/features/auralis/Intro';

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang });

  return {
    title: `${t('policy.title')} — Auralis`,
    description: t('policy.text1'),
  };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang });

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      <h1 className="mb-6 text-3xl font-bold">
        {t('policy.title')}
      </h1>

      <div className="max-w-3xl whitespace-pre-line">
        <p
          className="mb-4"
          dangerouslySetInnerHTML={{ __html: t('policy.text1') }}
        />

        <p
          className="mb-4"
          dangerouslySetInnerHTML={{ __html: t('policy.text2') }}
        />

        <p className="mb-10">
          {t('policy.text3')}

          <a
            href={`mailto:${process.env.API_EMAIL}`}
            className="ms-1 text-blue-500 hover:underline"
          >
            {process.env.API_EMAIL}
          </a>.

          <span className="mt-3 flex justify-center">
            {t('policy.text4')}
          </span>
        </p>

        <Intro ctaText={t('policy.textButton')} />
      </div>
    </div>
  );
}
