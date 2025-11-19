'use client';

import dynamic from 'next/dynamic';
import { Search } from '@/src/components/layout/search/Search';

const DynamicThemeToggle = dynamic(() => import('../../src/components/layout/theme-toggle/ThemeToggle').then((mod) => mod.ThemeToggle), { ssr: false });

export function HeaderMenu() {
  return (
    <div className='flex gap-2'>
      <Search
        value=''
        onChange={() => {}}
      />
      <DynamicThemeToggle />
    </div>
  );
}
