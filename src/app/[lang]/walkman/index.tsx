import { LangParams } from '@/shared/utils/locales';
import { getDictionary } from '@/i18n/server';
import { WalkmanContent } from '@/components/WalkmanContent';

export async function generateMetadata({ params }: LangParams) {
  const dict = await getDictionary(params.lang);

  return {
    title: dict.general.headTitle,
  };
}

export default async function Page() {
  return (
    <WalkmanContent />
  );
}
