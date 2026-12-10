import { Bookmark } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';

export function MyListPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 space-y-6">
      <div className="border-b border-white/8 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#F4F4F5]">My List</h1>
        <p className="mt-1 text-sm text-[#A1A1AA]">
          Your personal watchlist synchronized across web and Android.
        </p>
      </div>

      <EmptyState
        icon={Bookmark}
        title="Watchlist requires authenticated session"
        description="Firebase Authentication and Firestore watchlist synchronization will be implemented in Phases 5 and 6."
      />
    </div>
  );
}
