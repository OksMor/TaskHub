import { Heading } from '@/src/components/layout/heading/Heading';
import { HeaderMenu } from './HeaderMenu';
import type { Metadata } from 'next';
import { Statistics } from '@/src/components/statistics/Statistics';
import { STATISTICS } from '@/src/components/statistics/data/statistics.data';
import { Chart } from '@/src/components/chart/Chart';
import { LastTasks } from '@/src/components/last-tasks/LastTasks';
import { Timeline } from '@/src/components/timeline/Timeline';

export const metadata: Metadata = {
  title: 'Dashboard',
};
// TODO прокрутка только центральной части
export default function Page() {
  return (
    <>
      <div className='flex items-center justify-between p-3'>
        <Heading>Dashboard</Heading>
        <HeaderMenu />
      </div>

      <div className='grid grid-cols-[1fr_1fr_1fr] grid-rows-[1fr_1fr_1fr] gap-4 p-3'>
        <Statistics
          key={STATISTICS[0].id}
          projectStat={STATISTICS[0]}
        />
        <div className='col-span-2 row-span-3'>
          <Chart />
        </div>
        <Statistics
          key={STATISTICS[1].id}
          projectStat={STATISTICS[1]}
        />
        <Statistics
          key={STATISTICS[2].id}
          projectStat={STATISTICS[2]}
        />
      </div>
      <LastTasks />
      <Timeline />
    </>
  );
}
