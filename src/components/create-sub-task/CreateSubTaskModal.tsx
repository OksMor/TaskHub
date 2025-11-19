'use client';
import { observer } from 'mobx-react-lite';
import { useState } from 'react';
import { Plus } from 'lucide-react';

import { Dialog, DialogContent, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { taskStore } from '@/src/stores/task.store';
import { toast } from 'sonner';

interface Props {
  taskId: string;
}

export const CreateSubTaskModal = observer(({ taskId }: Props) => {
  const [title, setTitle] = useState('');
  const [isOpenModal, setIsOpenModal] = useState(false);
  //console.log(taskId);

  const handleAdd = () => {
    if (!title.trim()) {
      toast.error('Subtask cannot be empty', {
        id: 'subtask-empty-title',
      });
      return;
    }

    taskStore.addSubTask(taskId, { title });
    toast.success('Sub task added successfully');
    setTitle('');
    setIsOpenModal(false);
  };
  return (
    <Dialog
      open={isOpenModal}
      onOpenChange={setIsOpenModal}
    >
      <DialogTrigger className='p-1.5 rounded-full bg-primary'>
        <Plus size={16} />
      </DialogTrigger>

      <DialogContent>
        <DialogTitle>Create a SubTask</DialogTitle>
        <DialogDescription className='flex gap-3'>
          <Label>Title</Label>
          <Input
            placeholder='subtask title'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <Button
            variant={'outline'}
            onClick={handleAdd}
          >
            Add SubTask
          </Button>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
});
