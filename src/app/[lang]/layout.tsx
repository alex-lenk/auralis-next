import { Metadata } from 'next';
import { LOCALES, LangProps } from '@/shared/utils/locales';
import { getDictionary } from '../../i18n/server';
import { LocaleProvider } from '../../i18n/client/LocaleContext';
import YandexMetrika from '@/shared/metrics/YandexMetrika';
import Header from '@/modules/Header';
import Footer from '@/modules/Footer';
import '@/styles/globals.css';
import '@/styles/main.scss';

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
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

export default async function RootLayout(
  { children, params }: Omit<LangProps, 'params'> & { params: Promise<LangProps['params']> }
) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className="dark">
      <body className="flex flex-col min-h-screen">
        <LocaleProvider dict={dict}>
          <Header />
          {children}
          <Footer />
        </LocaleProvider>
        {isProd && <YandexMetrika counterId={100748233} />}
      </body>
    </html>
  );
}
