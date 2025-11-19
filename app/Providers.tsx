'use client';

import { ThemeProvider } from 'next-themes';
import type { PropsWithChildren } from 'react';
import { Toaster } from 'sonner';

//import dynamic from 'next/dynamic';

//const DynamicThemeToggle = dynamic(() => import('./../src/components/layout/theme-toggle/ThemeToggle').then((mod) => mod.ThemeToggle), { ssr: false });

export function Providers({ children }: PropsWithChildren<unknown>) {
  return (
    <ThemeProvider
      attribute='class'
      defaultTheme='system'
      enableSystem
    >
      {children}
      <Toaster />
      {/* <DynamicThemeToggle /> */}
    </ThemeProvider>
  );
}
