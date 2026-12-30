import type { Metadata } from 'next';
import { Provider } from '@docs/components/provider';
import { appName, siteDescription } from '@docs/lib/shared';
import './global.css';

export const metadata: Metadata = {
  title: { default: appName, template: `%s · ${appName}` },
  description: siteDescription,
  icons: {
    icon: [
      { url: '/brand/products/auradata-design/favicon.ico', sizes: '32x32' },
      { url: '/brand/products/auradata-design/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: '/brand/products/auradata-design/apple-touch-icon.png',
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
