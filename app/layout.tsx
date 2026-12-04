import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Sabistrio - Digital Marketing Solutions',
  description:
    'We focus on delivering solutions tailored to meet your unique needs, driving sustainable growth, and creating lasting connections.',
  icons: {
    icon: '/images/sabistrio.png',
  },
  openGraph: {
    images: [{ url: 'https://sabistrio.vercel.app/images/sabistrio.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: 'https://sabistrio.vercel.app/images/sabistrio.png' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
