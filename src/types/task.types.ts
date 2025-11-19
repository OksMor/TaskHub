//import type { LucideIcon } from 'lucide-react';
import type { IProfile } from './profile.types';

export interface ISubTask {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface ITask {
  id: string;
  title: string;
  //icon: LucideIcon;
  icon: string;
  dueDate: Date;
  startTime?: Date;
  endTime?: Date;

  users: IProfile[];
  subTasks: ISubTask[];
  comments: string[];
  resources: string[];
  links: string[];
}

export interface ITaskWithTime extends ITask {
  dueDate: Date;
  startTime: Date;
  endTime: Date;
}

export type TTaskStatus = 'not-started' | 'in-progress' | 'completed';
export type TTasksSortBYDueDate = 'asc' | 'desc';
export type TTaskFormData = Pick<ITask, 'title' | 'dueDate' | 'icon'>;
export type TSubTask = Pick<ISubTask, 'title'>;
