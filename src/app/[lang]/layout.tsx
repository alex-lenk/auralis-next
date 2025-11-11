import { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { ThemeProvider } from '@/components/ThemeProvider';
import YandexMetrika from '@/shared/metrics/YandexMetrika';
import Header from '@/modules/Header';
import Footer from '@/modules/Footer';
import '@/styles/globals.css';
import '@/styles/main.scss';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ lang: locale }));
}

export const metadata: Metadata = {
  title: {
    default: 'Auralis — где звук встречается с безмятежностью',
    template: '%s | Auralis',
  },
  description:
    'Где звук встречается с безмятежностью — погрузись в концентрацию, спокойствие или глубокий сон.',
  icons: {
    shortcut: '/assets/favicons/favicon.ico',
    apple: '/assets/favicons/apple-touch-icon.png',
    icon: [
      { url: '/assets/favicons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/assets/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/assets/favicons/safari-pinned-tab.svg',
        color: '#151c28',
      },
    ],
  },
  manifest: '/assets/favicons/webmanifest.json',
  applicationName: 'Auralis',
};

const isProd = process.env.NODE_ENV === 'production';

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;

  if (!routing.locales.includes(lang as 'ru' | 'en')) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={lang} suppressHydrationWarning>
    <body className="flex flex-col min-h-screen">
    <ThemeProvider>
      <NextIntlClientProvider messages={messages}>
        <Header />
        {children}
        <Footer />
      </NextIntlClientProvider>
    </ThemeProvider>
    {isProd && <YandexMetrika counterId={100748233} />}
    </body>
    </html>
  );
}
