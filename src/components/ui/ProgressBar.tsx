import { useMemo } from 'react';
import cn from 'clsx';
import { CheckCircle } from 'lucide-react';

interface Props {
  progress: number;
}

export function ProgressBar({ progress }: Props) {
  const clamped = Math.min(100, Math.max(0, progress));

  const progressText = useMemo(() => {
    if (clamped >= 100)
      return (
        <>
          <CheckCircle className='mr-1.5' />
          Done
        </>
      );
    return `${clamped}%`;
  }, [clamped]);

  const colorProgressBar = useMemo(() => {
    if (clamped >= 100) return 'bg-green-500';
    if (clamped >= 75) return 'bg-blue-500';
    if (clamped >= 50) return 'bg-primary';
    if (clamped >= 25) return 'bg-amber-500';
    if (clamped > 0) return 'bg-red-500';
    return 'bg-substrate text-card';
  }, [clamped]);

  return (
    <div className='w-full bg-substrate rounded-full h-12 overflow-hidden'>
      {clamped !== 0 ? (
        <div
          className={cn('flex rounded-full h-full font-medium items-center justify-center bg-[length:56px_56px] transition-all duration-300 ease-in', colorProgressBar, {
            'animate-stripes': clamped < 100,
          })}
          style={{
            width: `${clamped}%`,
            backgroundImage: 'repeating-linear-gradient(-45deg, rgba(255,255,255,0.15) 0 , rgba(255,255,255,0.15) 10px, transparent 10px, transparent 20px)',
          }}
        >
          {progressText}
        </div>
      ) : (
        <div className='flex h-full text-card justify-center items-center font-medium'>No started</div>
      )}
    </div>
  );
}
