import { ChevronDown } from 'lucide-react';
import { PROFILES } from './data/profile.data';

export function SidebarProfile() {
  return (
    <div className="flex flex-row w-70 bg-substrate rounded-3xl items-center p-1.5 mb-6  dark:text-card">
      <div className="w-8 h-8 bg-primary rounded-full"></div>
      <div className="ml-2">
        <div className="font-medium">{PROFILES[0].name}</div>
        <div className="opacity-50 text-sm">{PROFILES[0].email}</div>
      </div>
      <div className="flex ml-auto align-middle items-center hover:opacity-50 hover:rounded-full p-1">
        <ChevronDown size={22} className="opacity-50" />
      </div>
    </div>
  );
}
