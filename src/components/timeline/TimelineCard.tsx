import Image from 'next/image';
import type { ITask } from '@/src/types/task.types';
import { observer } from 'mobx-react-lite';
import { getHours, getMinutes, format } from 'date-fns';
import { ICON_MAP } from '../last-tasks/data/tasks.data';
//import { parseTime } from '@/lib/utils';

interface Props {
  task: ITask;
}

export const TimelineCard = observer(({ task }: Props) => {
  const Icon = ICON_MAP[task.icon as keyof typeof ICON_MAP];
  const start = getHours(task.startTime!);
  const end = getHours(task.endTime!);

  const startMinutes = getMinutes(task.startTime!);
  const endMinutes = getMinutes(task.endTime!);

  const startPosition = (((start - 9) * 60 + startMinutes) / ((17 - 8) * 60)) * 100;
  const endPosition = (((end - 9) * 60 + endMinutes) / ((17 - 8) * 60)) * 100;

  const widthPercent = endPosition - startPosition;

  return (
    <div
      className='absolute top-0 bg-primary rounded-2xl p-2 h-full text-sm'
      style={{ left: `${startPosition}%`, width: `${widthPercent}%` }}
    >
      <div className='flex flex-col justify-between h-full'>
        <div className='flex items-center mb-3'>
          <div className='p-1.5 rounded-full bg-substrate text-primary mr-5'>
            {/* <task.icon size={20} /> */}
            <Icon />
          </div>

          <div className='flex flex-col'>
            {task.title}
            <span className='opacity-50 text-transform: lowercase'>
              {format(task.startTime!, ' ha')}
              {' - '}
              {format(task.endTime!, ' ha')}
            </span>
          </div>
        </div>

        <div className='flex -space-x-2.5'>
          {task.users.length ? (
            task.users.map((user) => (
              <Image
                key={user.id}
                src={user?.avatarPath || ''}
                width={32}
                height={32}
                alt={user.name}
                className='rounded-full'
              />
            ))
          ) : (
            <div></div>
          )}
        </div>
      </div>
    </div>
  );
});
