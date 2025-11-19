import Link from 'next/link';
import { MENU } from './data/menu.data';

export function SidebarMenu() {
  return (
    <ul className="space-y-3 mb-6 p-1.5">
      {MENU.map((item) => (
        <li key={item.label}>
          <Link href={item.href} className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center">
              <item.icon />
            </div>
            <span>{item.label}</span>
            {item.label === 'Message' && <span className="text-primary text-sm px-2.5 rounded-full ml-auto bg-primary/50">4</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
//   return (
//     <div className="flex flex-row w-70 bg-substrate rounded-3xl items-center p-1.5 mb-6">
//       <div className="w-8 h-8 bg-primary rounded-full"></div>
//       <div className="ml-2">
//         <div className="font-medium">{PROFILE.name}</div>
//         <div className="opacity-50 text-sm">{PROFILE.email}</div>
//       </div>
//       <div className="flex ml-auto align-middle items-center hover:bg-primary hover:opacity-50 hover:rounded-full p-1">
//         <ChevronDown size={22} className="opacity-50" />
//       </div>
//     </div>
//   );
