import cn from 'clsx';
import type { IStatisticItem } from '@/src/types/statistics.types';
import Image from 'next/image';

interface Props {
  projectStat: IStatisticItem;
}

export function Statistics({ projectStat }: Props) {
  return (
    <div className={cn(projectStat.color, 'flex rounded-2xl px-10 py-6 justify-between items-center dark:text-card')}>
      <div className='flex flex-col'>
        <span className='text-4xl font-semibold'>{projectStat.value}</span>
        <span className='opacity-50'>{projectStat.label}</span>
      </div>

      <div>
        <Image
          src={projectStat.image}
          alt={projectStat.label}
          width={80}
          height={80}
        />
      </div>
    </div>
  );
}
