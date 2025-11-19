'use client';

import { SearchCheck } from 'lucide-react';

interface Props {
  placeholder?: string;
  onChange: (value: string) => void;
  value: string;
}
export function Search({ placeholder = 'Search something... ', onChange, value }: Props) {
  return (
    <div className="flex items-center bg-card w-full max-w-sm px-4 py-2 rounded-full">
      <SearchCheck />
      <input type="search" placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-transparent focus:outline-none pl-2" />
    </div>
  );
}
