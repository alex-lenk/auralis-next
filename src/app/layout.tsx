import type { Metadata } from 'next';
import '@/shared/i18n';
import I18nProvider from '@/shared/i18n/I18nProvider';
import Header from '@/modules/Header';
import Footer from '@/modules/Footer';
import YandexMetrika from '@/shared/metrics/YandexMetrika';
import '@/styles/globals.css';
import '@/styles/main.scss';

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark">
    <body className="flex flex-col min-h-screen">
    <Header />
    <I18nProvider>{children}</I18nProvider>
    <Footer />

    {isProd && <YandexMetrika counterId={100748233} />}
    </body>
    </html>
  );
}
