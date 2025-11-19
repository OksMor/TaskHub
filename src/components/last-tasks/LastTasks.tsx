'use client';
//import { useMemo, useState } from 'react';
import { observer } from 'mobx-react-lite';
//import { TASKS } from './data/tasks.data';
import { Task } from './Task';
//import type { TTasksSortBYDueDate, TTaskStatus } from '@/src/types/task.types';
import { TasksFilter } from './TasksFilter';
import { TasksSort } from './TasksSort';
import { taskStore } from '@/src/stores/task.store';

export const LastTasks = observer(() => {
  const filteredTasks = taskStore.filteredTasks;

  // ! task.store.ts

  // const [status, setStatus] = useState<TTaskStatus | null>(null);
  // const [sortByDueDate, setSortByDueDate] = useState<TTasksSortBYDueDate>('asc');

  // const filterTasks = useMemo(() => {
  //   const filtered = !status
  //     ? TASKS
  //     : TASKS.filter((task) => {
  //         switch (status) {
  //           case 'not-started':
  //             return task.subTasks.every((subTask) => !subTask.isCompleted);
  //           case 'in-progress':
  //             return task.subTasks.some((subTask) => !subTask.isCompleted);
  //           case 'completed':
  //             return task.subTasks.every((subTask) => subTask.isCompleted);
  //           default:
  //             return true;
  //         }
  //       });

  //   const sortedTasks = filtered.sort((a, b) => {
  //     const dateA = new Date(a.dueDate).getTime();
  //     const dateB = new Date(b.dueDate).getTime();
  //     if (sortByDueDate === 'asc') {
  //       return dateA - dateB;
  //     } else {
  //       return dateB - dateA;
  //     }
  //   });
  //   return sortedTasks;
  // }, [status, sortByDueDate]);

  return (
    <div className='p-3'>
      <div className='flex items-center mb-5 text-xl justify-between'>
        <div className='flex gap-3'>
          <h2 className='font-medium'>Last Tasks</h2>
          <span className='opacity-50'>({filteredTasks.length})</span>
        </div>
        <div className='flex gap-3'>
          <TasksFilter
          // status={status}
          // setStatus={setStatus}
          />
          <TasksSort
          // sortByDueDate={sortByDueDate}
          // setSortByDueDate={setSortByDueDate}
          />
        </div>
      </div>

      <div className='grid grid-cols-[1fr_1fr_1fr] gap-4'>
        {filteredTasks.length ? (
          filteredTasks.map((task) => (
            <Task
              key={task.id}
              task={task}
            />
          ))
        ) : (
          <p className='opacity-50'>No tasks available</p>
        )}
      </div>
    </div>
  );
});
