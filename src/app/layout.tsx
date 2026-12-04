import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Auralis — где звук встречается с безмятежностью',
    template: '%s | Auralis',
  },
  description: 'Где звук встречается с безмятежностью — погрузись в концентрацию, спокойствие или глубокий сон.',
  applicationName: 'Auralis',
  icons: {
    icon: '/assets/auralis/favicons/favicon.ico',
    apple: '/assets/auralis/favicons/apple-touch-icon.png',
  },
  manifest: '/assets/auralis/favicons/manifest.json',
  appleWebApp: {
    title: 'Auralis',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
