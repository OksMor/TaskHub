'use client';
//import dynamic from 'next/dynamic';
import { SidebarHeading } from './SidebarHeading';
import { SidebarProfile } from './SidebarProfile';
import { SidebarMenu } from './SidebarMenu';
import { SidebarProjects } from './SidebarProjects';
import { observer } from 'mobx-react-lite';
import { authStore } from '@/src/stores/auth.store';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { PublicPages } from '@/src/config/public-pages';

//const DynamicThemeToggle = dynamic(() => import('./ThemeToggle').then((mod) => mod.ThemeToggle), { ssr: false });
//import { ThemeToggle } from './ThemeToggle';

export const Sidebar = observer(() => {
  const router = useRouter();
  return (
    <aside className='bg-card p-5'>
      {authStore.isLoggedIn && (
        <>
          <div className='flex items-center justify-between'>
            <SidebarHeading title='Account' />
            <Button
              variant={'ghost'}
              className='opacity-40 h-8 w-8 transition-opacity hover:opacity-100'
              onClick={() => {
                authStore.logout();
                router.push(PublicPages.LOGIN);
              }}
            >
              <LogOut />
            </Button>
          </div>

          <SidebarProfile />
        </>
      )}

      <SidebarHeading title='Main menu' />
      <SidebarMenu />

      <SidebarHeading title='Projects' />
      <SidebarProjects />
      {/* <DynamicThemeToggle /> */}
    </aside>
  );
});
