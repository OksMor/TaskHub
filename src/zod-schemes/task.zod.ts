import { z } from 'zod';
//import type { LucideIcon } from 'lucide-react';
import { ICON_NAMES } from '../components/last-tasks/data/tasks.data';

export const TaskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  dueDate: z.date().min(new Date(), 'Due date must be in the future'),
  icon: z.enum(ICON_NAMES, {
    // errorMap: () => ({
    //   message: 'Invalid icon selected',
    // }),
  }),
});
