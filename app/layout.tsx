import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'CBSE Maths Project - Temperature Difference',
  description: 'Download a ready-to-print PDF project for Class 10 CBSE',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
