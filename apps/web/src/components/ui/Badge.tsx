import type { ReactNode } from 'react';
import { cn } from '@/utilities/cn';

type BadgeTone = 'neutral' | 'accent' | 'subtle';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-[#18181D] text-[#E4E4E7] border-white/12',
  accent: 'bg-[#E50914]/15 text-[#FF6B73] border-[#E50914]/35',
  subtle: 'bg-white/5 text-[#A1A1AA] border-white/8',
};

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-[3px] border px-2 py-0.5 text-[11px] font-medium tracking-wide',
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
