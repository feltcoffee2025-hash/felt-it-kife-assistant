import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FELT-iT LIFE ASSISTANT',
  description: 'ผู้ช่วยจัดการชีวิต งาน และการประชุมในที่เดียว',
  applicationName: 'FELT-iT LIFE ASSISTANT',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
