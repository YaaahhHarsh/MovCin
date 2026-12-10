import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utilities/cn';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-start justify-center rounded-[4px] border border-white/8 bg-[#111115] p-6 sm:p-8 text-left',
        className
      )}
    >
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-white/10 bg-[#18181D] text-[#A1A1AA]">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-base font-semibold text-[#F4F4F5]">{title}</h3>
      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
