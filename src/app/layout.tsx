import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ARENA CLASH — Mini MOBA 3D',
  description: 'Modular Mini MOBA 3D Game with Next.js, Three.js, Canvas, Firebase, & SQLite',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
