import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'AIカノジョチャット',
  description: 'お気に入りのAIカノジョを選んだり、自分で作ったりしてチャットしよう！',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className={`${inter.className} bg-gray-900 text-white h-full`}>
        {children}
      </body>
    </html>
  );
}
