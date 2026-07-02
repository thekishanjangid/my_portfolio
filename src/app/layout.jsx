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
  title: 'Kishan Jangid | Full Stack Developer & UI/UX Designer',
  description: 'I design and build polished websites and web apps that help teams look credible, convert better, and move faster.',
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
