import { cn } from '@/utilities/cn';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('skeleton-shimmer rounded-[4px] border border-white/5', className)}
    />
  );
}

export function MediaCardSkeleton() {
  return (
    <div className="w-[152px] sm:w-[176px] md:w-[196px] shrink-0 space-y-2.5">
      <Skeleton className="aspect-[2/3] w-full" />
      <div className="space-y-1.5">
        <Skeleton className="h-3.5 w-4/5" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}

export function MediaRailSkeleton({ title }: { title: string }) {
  return (
    <section aria-label={title} className="space-y-3">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10">
        <h2 className="text-base sm:text-lg font-semibold tracking-tight text-[#F4F4F5]">
          {title}
        </h2>
      </div>
      <div className="flex gap-3 sm:gap-4 overflow-hidden px-4 sm:px-6 lg:px-10">
        {Array.from({ length: 7 }).map((_, index) => (
          <MediaCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}
