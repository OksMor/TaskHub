import type { ITask } from '@/src/types/task.types';
import { Image as LucideImage, MessageSquareMore, Link as LucideLink, Pencil } from 'lucide-react';
import Image from 'next/image';
import { ProgressBar } from '../ui/ProgressBar';
import Link from 'next/link';
import { DashboardPages } from '@/src/config/dashboard-pages';
import { CreateSubTaskModal } from '../create-sub-task/CreateSubTaskModal';
import { observer } from 'mobx-react-lite';
import { useMemo } from 'react';
import { isToday } from 'date-fns';
import { ICON_MAP } from './data/tasks.data';

interface Props {
  task: ITask;
}

export const Task = observer(({ task }: Props) => {
  const totalCount = task.subTasks.length;
  const completedCount = task.subTasks.filter((t) => t.isCompleted).length;
  const progress = Math.round((completedCount / totalCount) * 100);

  const dueDate = useMemo(() => (isToday(task.dueDate) ? 'Today' : Math.ceil((+task.dueDate - Date.now()) / (1000 * 60 * 60 * 24)) + ' days'), [task.dueDate]);
  const Icon = ICON_MAP[task.icon as keyof typeof ICON_MAP];
  //w-88
  return (
    <div className='bg-card p-5 rounded-2xl '>
      <div className='flex items-center mb-3'>
        <div className='p-1.5 rounded-full bg-substrate text-primary mr-5'>
          {/* <task.icon /> */}
          <Icon />
        </div>

        <div className='flex flex-col'>
          {task.title}
          <span className='text-sm'>User Flow</span>
          <span className='text-sm opacity-50'>Due: {dueDate}</span>
        </div>

        <div className='flex -space-x-1.5 ml-auto'>
          {task.users.length ? (
            task.users.map((user) => (
              <Image
                key={user.id}
                src={user?.avatarPath || ''}
                width={40}
                height={40}
                alt={user.name}
                className='rounded-full'
              />
              // <img key={user.id} src={user?.avatarPath || ''} alt={user.name} className="rounded-full w-9 h-9" />
            ))
          ) : (
            <div></div>
          )}
        </div>
      </div>

      <div className='mb-3 cursor-default'>
        <ProgressBar progress={progress} />
      </div>

      <div className='flex justify-between text-sm'>
        <div className='flex items-center gap-4'>
          <div className='flex items-center gap-1'>
            <MessageSquareMore size={16} />
            <span>{task.comments.length}</span>
          </div>

          <div className='flex items-center gap-1'>
            <LucideImage size={16} />
            <span>{task.resources.length}</span>
          </div>

          <div className='flex items-center gap-1'>
            <LucideLink size={16} />
            <span>{task.links.length}</span>
          </div>
        </div>

        <div className='flex gap-2'>
          <CreateSubTaskModal taskId={task.id} />

          <Link
            href={DashboardPages.TASK_EDIT(task.id)}
            className='p-1.5 rounded-full border-primary border'
          >
            <Pencil size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
});
