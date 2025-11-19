import Link from 'next/link';

import { DashboardPages } from '@/src/config/dashboard-pages';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function TaskEditPage({ params }: Props) {
  const { id } = await params;
  console.log(id);

  return (
    <div className='p-6'>
      <div>
        <Link href={DashboardPages.DASHBOARD}>← Back to Dashboard</Link>
      </div>
    </div>
  );
}
