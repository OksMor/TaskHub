import type { IStatisticItem } from '@/src/types/statistics.types';

export const STATISTICS: IStatisticItem[] = [
  {
    id: 1,
    image: '/images/statistics/active-projects.svg',
    label: 'Active Project',
    value: '92',
    color: 'bg-blue-200',
  },
  {
    id: 2,
    image: '/images/statistics/ongoing-projects.svg',
    label: 'On Going Project',
    value: '35',
    color: 'bg-purple-200',
  },
  {
    id: 3,
    // 1149 minutes
    image: '/images/statistics/working-hours.svg',
    label: 'Working hours',
    value: '19h 9m',
    color: 'bg-green-200',
  },
];
