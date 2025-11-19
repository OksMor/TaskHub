import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { Providers } from './Providers';

const fontSans = Poppins({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  icons: {
    icon: '/images/favicon.svg',
    shortcut: '/favicon.svg',
    // apple: "/touch-icons/256x256.png",
    // other: {
    //   rel: "/touch-icons",
    //   url: "/touch-icons/256x256.png",
    //   sizes: "256x256",
    //   type: "image/png"
    // }
  },
  title: {
    absolute: 'Task Hub',
    template: 'Task Hub | %s',
  },
  description: 'Task management web app',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fontSans.variable}  antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
