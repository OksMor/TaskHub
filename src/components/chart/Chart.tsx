'use client';

import type { ITimeRange } from '@/src/types/chart.types';
import { useState } from 'react';
import { ChartHeader } from './ChartHeader';
import { ChartBody } from './ChartBody';
import { MONTHLY_DATA, YEARLY_DATA } from './data/chart.data';

export function Chart() {
  const [selectedRange, setSelectedRange] = useState<ITimeRange>({
    label: 'Yearly',
    value: 'yearly',
  });
  const chartData = selectedRange.value === 'yearly' ? YEARLY_DATA : MONTHLY_DATA;

  return (
    <div className="flex flex-col rounded-2xl bg-card h-full justify-between p-5">
      <ChartHeader onRangeChange={setSelectedRange} selectedRange={selectedRange} />
      <ChartBody data={chartData} />
    </div>
  );
}
