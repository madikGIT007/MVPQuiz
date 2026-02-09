import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Школьная викторина',
  description: 'Оффлайн школьные викторины'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
