import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { CursorProvider } from '../context/CursorContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata = {
  title: 'Kishan Jangid | Full Stack & Shopify Developer',
  description:
    'Full Stack & Shopify Developer specializing in high-converting Shopify 2.0 storefronts, Liquid theme customization, and modern Next.js web applications.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="relative isolate min-h-screen bg-neon-black text-zinc-100 antialiased font-sans">
        <CursorProvider>
          {children}
        </CursorProvider>
      </body>
    </html>
  );
}
