import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata = {
  title: 'RECLAIM — Outcome-Based Loss Recovery & Investigations',
  description: 'We only get paid when we recover. AI-powered commercial loss recovery for utilities, telcos, cargo, and insurance. 20–40% of recovered value.',
  openGraph: {
    title: 'RECLAIM — Outcome-Based Loss Recovery',
    description: 'We only get paid when we recover. Advanced AI investigations for commercial losses.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-reclaim-dark text-white antialiased">{children}</body>
    </html>
  );
}
