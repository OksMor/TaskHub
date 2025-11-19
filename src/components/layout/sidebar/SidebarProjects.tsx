import cn from 'clsx';
import { PROJECTS } from './data/projects.data';

export function SidebarProjects() {
  return (
    <div>
      <ul className='space-y-3 p-1.5'>
        {PROJECTS.map((project) => (
          <li
            key={project.name}
            className='flex items-center gap-2'
          >
            <div className='w-8 h-8 flex items-center justify-center'>
              <div className={cn(project.color, 'w-4 h-4 rounded-full')}></div>
            </div>
            <span>{project.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
