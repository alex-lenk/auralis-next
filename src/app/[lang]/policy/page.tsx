import { Metadata } from 'next';
import { getDictionary } from '@/i18n/server';
import { LangParams } from '@/shared/utils/locales';

export async function generateMetadata(
  { params }: { params: Promise<LangParams['params']> }
): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return {
    title: `${dict.policy.title} — Auralis`,
    description: dict.policy.text1,
  };
}

export default async function Page(
  { params }: { params: Promise<LangParams['params']> }
) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      <h1 className="mb-6 text-3xl font-bold">
        {dict.policy.title}
      </h1>

      <div className="max-w-3xl whitespace-pre-line">
        <p className="mb-4" dangerouslySetInnerHTML={{ __html: dict.policy.text1 }} />

        <p className="mb-4" dangerouslySetInnerHTML={{ __html: dict.policy.text2 }} />

        <p>
          {dict.policy.text3}

          <a href={`mailto:${process.env.API_EMAIL}`} className="ms-1 text-blue-500 hover:underline">
            {process.env.API_EMAIL}
          </a>.

          <span className="mt-3 flex justify-center">{dict.policy.text4}</span>
        </p>
      </div>
    </div>
  );
}
