import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FELT-iT LIFE ASSISTANT',
  description: 'ผู้ช่วยจัดการชีวิต งาน และการประชุมในที่เดียว',
  applicationName: 'FELT-iT LIFE ASSISTANT',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'LIFE ASSISTANT',
  },
};

export const viewport: Viewport = {
  themeColor: '#f47738',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
