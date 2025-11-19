import { useMemo } from 'react';

import { ChartTooltip } from './ChartTooltip';
import type { IChartDataPoint } from '@/src/types/chart.types';

import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface Props {
  data: IChartDataPoint[];
}

export function ChartBody({ data }: Props) {
  const maxData = useMemo(() => {
    if (!data || data.length === 0) return null;

    let maxValue = 0;
    let maxPeriod = '';

    data.forEach((item) => {
      if (item.value > maxValue) {
        maxValue = item.value;
        maxPeriod = item.period;
      }
    });

    return { value: maxValue, period: maxPeriod };
  }, [data]);

  return (
    <div
      role='img'
      aria-label={`Project activity chart showing ${data.length} data points with maximum value of ${maxData?.value || 0} in ${maxData?.period || 'period'}`}
    >
      <ResponsiveContainer
        width='100%'
        height={350}
      >
        <AreaChart
          data={data}
          margin={{ right: 10, left: -30, bottom: 0 }}
        >
          <defs>
            <linearGradient
              id='colorGradient'
              x1='0'
              y1='0'
              x2='0'
              y2='1'
            >
              <stop
                offset='5%'
                stopColor='#725BF2'
                stopOpacity={0.3}
              />
              <stop
                offset='95%'
                stopColor='#725BF2'
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray='10'
            vertical={false}
            stroke='#979ba1ff'
            opacity={0.5}
          />

          <XAxis
            dataKey='period'
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: '0.8rem', fontWeight: '500', fill: '#9CA3AF' }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: '0.8rem', fontWeight: '500', fill: '#9CA3AF' }}
            domain={[0, 'dataMax + 10']}
          />

          <Tooltip
            content={<ChartTooltip />}
            cursor={false}
          />

          {maxData && (
            <ReferenceLine
              x={maxData.period}
              stroke='#725BF2'
              strokeDasharray='15'
              strokeWidth={1.5}
              opacity={0.6}
            />
          )}

          <Area
            type='bump'
            dataKey='value'
            stroke='#6366F1'
            strokeWidth={2}
            fillOpacity={1}
            fill='url(#colorGradient)'
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
