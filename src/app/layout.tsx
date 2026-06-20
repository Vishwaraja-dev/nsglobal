import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NS Global Learning | Excellence in Corporate Training',
  description: 'Upskill your workforce with world-class, industry-relevant training programs.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased bg-[#F9F6F1] text-[#111827]">
        {children}
      </body>
    </html>
  );
}
