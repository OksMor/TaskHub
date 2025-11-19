import { Sidebar } from '@/src/components/layout/sidebar/Sidebar';
import type { ReactNode } from 'react'; //PropsWithChildren,

interface Props {
  children: ReactNode;
  modals: ReactNode;
}

export default function DashboardLayout({ children, modals }: Props) {
  return (
    <div className='grid grid-cols-[320px_1fr] h-screen'>
      <Sidebar />
      <main>{children}</main>
      {modals}
    </div>
  );
}
