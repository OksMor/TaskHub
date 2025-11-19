import type { TTasksSortBYDueDate } from '@/src/types/task.types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { observer } from 'mobx-react-lite';
import { taskStore } from '@/src/stores/task.store';

// interface Props {
//   sortByDueDate: TTasksSortBYDueDate;
//   setSortByDueDate: (value: TTasksSortBYDueDate) => void;
// }
const sortTypes: Array<TTasksSortBYDueDate> = ['asc', 'desc'];

export const TasksSort = observer(() => {
  return (
    <div>
      <Select
        defaultValue={taskStore.sortByDueDate}
        //onValueChange={taskStore.setSortByDueDate}
        onValueChange={(value: TTasksSortBYDueDate) => taskStore.setSortByDueDate(value)}
      >
        <SelectTrigger className='w-[180px]'>
          <SelectValue placeholder='Sort by DueDate' />
        </SelectTrigger>
        <SelectContent>
          {sortTypes.map((type) => (
            <SelectItem
              key={type}
              value={type}
              onSelect={() => taskStore.setSortByDueDate(type)}
            >
              {type === 'asc' ? 'Ascending' : 'Descending'}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
});
