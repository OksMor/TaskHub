import type { TTaskStatus } from '@/src/types/task.types';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { observer } from 'mobx-react-lite';
import { taskStore } from '@/src/stores/task.store';

// interface Props {
//   status: TTaskStatus | null;
//   setStatus: (status: TTaskStatus | null) => void;
// }
const statuses: Array<TTaskStatus | 'all-tasks'> = ['all-tasks', 'not-started', 'in-progress', 'completed'];

export const TasksFilter = observer(() => {
  // { status, setStatus }: Props
  const currentStatus = taskStore.status;
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant='outline'
            className='capitalize border-primary rounded-full'
          >
            {currentStatus?.replace('-', ' ') || 'all tasks'}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end'>
          {statuses.map((s) => (
            <DropdownMenuItem
              key={s}
              onClick={() => taskStore.setStatus(s === 'all-tasks' ? null : s)}
              className={cn(currentStatus === s ? 'font-bold' : '', 'capitalize')}
            >
              {s.replace('-', ' ')}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
});
