import type { IChartDataPoint, ITimeRange } from '@/src/types/chart.types';

export const YEARLY_DATA: IChartDataPoint[] = [
  { period: 'Jan', value: 19 },
  { period: 'Feb', value: 14 },
  { period: 'Mar', value: 17 },
  { period: 'Apr', value: 27 },
  { period: 'May', value: 38 },
  { period: 'Jun', value: 35 },
  { period: 'Jul', value: 20 },
  { period: 'Aug', value: 23 },
  { period: 'Sen', value: 14 },
  { period: 'Oct', value: 35 },
  { period: 'Nov', value: 14 },
  { period: 'Dec', value: 32 },
];

export const MONTHLY_DATA: IChartDataPoint[] = [
  { period: 'Weer 1', value: 19 },
  { period: 'Weer 2', value: 14 },
  { period: 'Weer 3', value: 17 },
  { period: 'Weer 4', value: 27 },
];

export const TIME_RANGES: ITimeRange[] = [
  { label: 'Yearly', value: 'yearly' },
  { label: 'Monthly', value: 'monthly' },
];
