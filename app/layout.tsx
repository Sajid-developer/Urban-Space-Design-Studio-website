import type { Metadata } from 'next';
import { Playfair_Display, Manrope } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActionButtons from '@/components/FloatingActionButtons';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Urban Space | Interior Design & Home Renovation Studio in Pathankot',
  description: 'Urban Space is Pathankot\'s leading interior design and renovation studio. Transforming flat interiors, luxury homes, and commercial spaces into stunning realities.',
  keywords: 'Interior Design Pathankot, Home Renovation Pathankot, Flat Interiors Pathankot, Urban Space, Urban Space Pathankot, Luxury Interiors Pathankot, Sunder Nagar Pathankot',
  openGraph: {
    title: ' Urban Space | Interior Design & Home Renovation in Pathankot',
    description: 'Pathankot\'s premier design studio. Home renovation, flat interiors, and bespoke spatial curation with 5-star Google review excellence.',
    url: 'https://UrbanSpace.in',
    siteName: 'Urban Space',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable} scroll-smooth`}>
      <body className="font-sans bg-soft-white text-dark-charcoal min-h-screen flex flex-col selection:bg-gold-500 selection:text-white" suppressHydrationWarning>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <FloatingActionButtons />
      </body>
    </html>
  );
}
