'use client';

import type { TTaskFormData } from '@/src/types/task.types';
import { TaskSchema } from '@/src/zod-schemes/task.zod';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { TaskDateField } from './TaskDateField';
import { TaskIconChooseField } from './TaskIconChooseField';
//import { TASKS } from '@/src/components/last-tasks/data/tasks.data';
import { taskStore } from '@/src/stores/task.store';
import { toast } from 'sonner';
import { observer } from 'mobx-react-lite';
import { z } from 'zod';

//import { ICON_NAMES } from '@/src/components/last-tasks/data/tasks.data';

interface Props {
  id: string;
}
// Не отображает изначальную дату и не подсвечивает иконку
export const TaskEditModalClient = observer(({ id }: Props) => {
  const router = useRouter();

  const closeModal = () => {
    router.back();
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === `Escape`) {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // const form = useForm<TTaskFormData>({
  //   resolver: zodResolver(TaskSchema),
  // });

  const form = useForm<z.infer<typeof TaskSchema>>({
    resolver: zodResolver(TaskSchema),
    defaultValues: {
      title: '',
      dueDate: undefined,
      icon: undefined,
    },
  });

  useEffect(() => {
    const task = taskStore.getTaskById(id);
    if (!task) return;
    //form.reset(TASKS.find((task) => task.id === id) || {});
    form.reset();
  }, [id, form]);

  const onSubmit = (data: TTaskFormData) => {
    taskStore.updateTask(id, data);
    toast.success('Task updated successfully');
    //console.log(data);
    closeModal();
  };

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-card/50'
      onClick={closeModal}
    >
      <div
        className='mx-4 max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-lg bg-card p-6'
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h2 className='mb-4 text-xl font-bold'>Edit Task {id}</h2>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className='space-y-8'
            >
              <FormField
                control={form.control}
                name='title'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Enter title'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <TaskDateField control={form.control} />
              <TaskIconChooseField control={form.control} />

              <Button type='submit'>Submit</Button>
            </form>
          </Form>
          {/* <button onClick={closeModal}>xxx</button> */}
        </div>
      </div>
    </div>
  );
});
