import type { ITimeRange } from '@/src/types/chart.types';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { TIME_RANGES } from './data/chart.data';

interface Props {
  onRangeChange: (range: ITimeRange) => void;
  selectedRange: ITimeRange;
}

export function ChartHeader({ onRangeChange, selectedRange }: Props) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleRangeChange = (range: ITimeRange) => {
    onRangeChange(range);
    setIsDropdownOpen(false);
  };
  return (
    <div className="flex justify-between items-center">
      <h2 className="text-xl font-medium">Projects Statistic</h2>
      <div className="relative text-sm">
        <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center gap-3 w-26 border-2 border-primary rounded-2xl p-2">
          {selectedRange.label}
          <ChevronDown size={16} />
        </button>

        {isDropdownOpen && (
          <div className="absolute bg-card rounded-2xl border-2 border-primary mt-1 z-10">
            {TIME_RANGES.map((range) => (
              <button key={range.value} onClick={() => handleRangeChange(range)} className="w-full px-3 py-2 text-left transition-colors hover:text-primary">
                {range.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
