import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SECURITY WATCH | Advanced Shield System',
  description: 'Sistema Avanzado de Seguridad y Vigilancia del Campus',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body min-h-screen selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
