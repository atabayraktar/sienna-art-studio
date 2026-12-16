import { Fraunces, DM_Sans } from 'next/font/google';
import './globals.css';

const heading = Fraunces({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata = { title: 'Sienna Admin', robots: { index: false, follow: false } };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
