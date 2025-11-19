'use client';
import { taskStore } from '@/src/stores/task.store';
import { observer } from 'mobx-react-lite';
import Image from 'next/image';
import { TimelineCard } from '@/src/components/timeline/TimelineCard';

const HOURS = Array.from({ length: 9 }, (_, i) => i + 9);

export const Timeline = observer(() => {
  const todayTasks = taskStore.todayTasks;
  // ! дублируются юзеры
  const users = [...new Map(todayTasks.flatMap((task) => task.users).map((user) => [user.id, user])).values()];
  //console.log(users);

  return (
    <div className='p-3'>
      <div className='bg-card rounded-2xl p-4'>
        <div className='flex justify-between items-center mb-3'>
          <h2 className='text-xl'>Today Tasks</h2>
          <div className='flex -space-x-1.5 ml-auto'>
            {users.map((user) => (
              <div key={user.id}>
                <Image
                  src={user?.avatarPath || ''}
                  width={40}
                  height={40}
                  alt={user.name}
                  className='rounded-full'
                />
              </div>
            ))}
          </div>
        </div>

        <div className='w-full overflow-x-auto mb-3'>
          <div className='grid grid-cols-9 mb-3'>
            {HOURS.map((hour) => (
              <div
                key={hour}
                className='text-left text-sm font-medium opacity-50'
              >
                {hour > 12 ? `${hour - 12} pm` : `${hour} am`}
              </div>
            ))}
          </div>

          <div
            className='grid min-h-32 gap-3'
            style={{ gridTemplateRows: `${todayTasks.length}`, height: `${todayTasks.length * 64}` }}
          >
            {todayTasks.map((task) => {
              return (
                <div
                  key={task.id}
                  className='relative h-32'
                >
                  <TimelineCard
                    key={task.id}
                    task={task}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});
