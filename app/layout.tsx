import type { Metadata } from 'next';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mermer.az - Premium Marble Works',
  description: 'Explore stunning marble works and projects with interactive 360° viewer. Custom marble carving, countertops, flooring and more.',
  keywords: 'marble, monuments, countertops, flooring, sculpture, Azerbaijan',
  authors: [{ name: 'Mermer.az' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mermer.az',
    title: 'Mermer.az - Premium Marble Works',
    description: 'Premium marble works and architectural elements',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
