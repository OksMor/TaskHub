import type { ITask } from '@/src/types/task.types';
import { type LucideIcon, BookOpen, Briefcase, Hammer, Plane, ShoppingBasket, TabletSmartphone, Bug, Drum } from 'lucide-react';

import { PROFILES } from '../../layout/sidebar/data/profile.data';
import { setHours, setMinutes } from 'date-fns';

//------------------------------------------------------------------------------

// Также надо создать набор цветов для использования в проектах и аккаунтах

//------------------------------------------------------------------------------
export const TASKS: ITask[] = [
  {
    id: '1',
    //icon: ICON_MAP['Plane'],
    icon: 'Plane',
    title: 'Travel App',
    dueDate: new Date(new Date().getTime() + 25 * 24 * 60 * 60 * 100),
    //date: new Date(new Date().getDate() + 25),
    startTime: setMinutes(setHours(new Date(), 9), 0),
    endTime: setMinutes(setHours(new Date(), 13), 30),

    users: [PROFILES[0], PROFILES[1]],
    subTasks: [
      { id: '1', title: 'subTask 1', isCompleted: true },
      { id: '2', title: 'subTask 2', isCompleted: true },
    ],
    comments: ['com1', 'com2', 'com3'],
    resources: ['1', '2', '3', '4'],
    links: ['https://example.com', 'https://example.com', 'https://example.com'],
  },
  {
    id: '2',
    icon: 'ShoppingBasket',
    title: 'Travel App2',
    dueDate: new Date(new Date().getTime() + 16 * 24 * 60 * 60 * 100),
    //date: new Date(new Date().getDate() + 3),
    startTime: setMinutes(setHours(new Date(), 11), 0),
    endTime: setMinutes(setHours(new Date(), 12), 0),

    users: [PROFILES[3], PROFILES[4], PROFILES[2]],
    subTasks: [
      { id: '4', title: 'subTask 1', isCompleted: true },
      { id: '3', title: 'subTask 2', isCompleted: false },
      { id: '5', title: 'subTask 2', isCompleted: false },
      { id: '6', title: 'subTask 2', isCompleted: false },
      { id: '7', title: 'subTask 2', isCompleted: false },
    ],
    comments: ['com1', 'com2', 'com3'],
    resources: ['1', '2', '', '3'],
    links: ['https://example.com', 'https://example.com', 'https://example.com'],
  },
  {
    id: '3',
    icon: 'Drum',
    title: 'Travel App3',
    dueDate: new Date(new Date().getTime() + 0 * 24 * 60 * 60 * 100),
    //date: new Date(new Date().getDate() + 0),
    startTime: setMinutes(setHours(new Date(), 15), 0),
    endTime: setMinutes(setHours(new Date(), 16), 30),

    users: [PROFILES[0], PROFILES[2]],
    subTasks: [
      { id: '10', title: 'subTask 1', isCompleted: true },
      { id: '8', title: 'subTask 2', isCompleted: false },
      { id: '12', title: 'subTask 2', isCompleted: false },
    ],
    comments: ['com1', 'com2', 'com3', 'com4'],
    resources: ['5', '5', '5', '5', '5'],
    links: ['https://example.com', 'https://example.com', 'https://example.com'],
  },
];

export const ICON_NAMES = ['Plane', 'ShoppingBasket', 'TabletSmartphone', 'Briefcase', 'BookOpen', 'Hammer', 'Drum', 'Bug'] as const;

export type IconName = (typeof ICON_NAMES)[number];

export const ICON_MAP: Record<IconName, LucideIcon> = {
  Plane,
  ShoppingBasket,
  TabletSmartphone,
  Briefcase,
  BookOpen,
  Hammer,
  Drum,
  Bug,
};
