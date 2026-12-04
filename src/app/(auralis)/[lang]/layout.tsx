import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing, isLocale } from '@/i18n/routing';
import { isProd } from '@/shared/utils/constants';
import { ThemeProvider } from '@/features/auralis/ThemeProvider';
import YandexMetrika from '@/shared/metrics/YandexMetrika';
import Header from '@/features/auralis/Header';
import Footer from '@/features/auralis/Footer';
import '@/styles/auralis/main.scss';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ lang: locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <>
    <ThemeProvider>
      <NextIntlClientProvider messages={messages}>
        <Header />
        {children}
        <Footer />
      </NextIntlClientProvider>
    </ThemeProvider>
    {isProd && <YandexMetrika counterId={123456} />}
    </>
  );
}
