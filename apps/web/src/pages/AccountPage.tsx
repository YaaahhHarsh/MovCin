import { ShieldCheck, UserCheck } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';

interface AccountPageProps {
  section: 'account' | 'login' | 'admin';
}

const SECTION_META = {
  account: {
    title: 'Profile & Account',
    description: 'Manage your approved member profile, watch history, and session.',
    icon: UserCheck,
    detail: 'Firebase Authentication profile integration is scheduled for Phase 5.',
  },
  login: {
    title: 'Member Sign In',
    description: 'MovCin is private by default. Access is restricted to approved members.',
    icon: UserCheck,
    detail: 'Firebase email/password sign-in, password reset, and approval checks arrive in Phase 5.',
  },
  admin: {
    title: 'Administrator Console',
    description: 'Approve private accounts, manage catalog metadata, and register authorized video sources.',
    icon: ShieldCheck,
    detail: 'Protected by Firebase Authentication and Firestore Security Rules in Phase 7.',
  },
} as const;

export function AccountPage({ section }: AccountPageProps) {
  const meta = SECTION_META[section];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 space-y-6">
      <div className="border-b border-white/8 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#F4F4F5]">{meta.title}</h1>
        <p className="mt-1 text-sm text-[#A1A1AA]">{meta.description}</p>
      </div>

      <EmptyState icon={meta.icon} title={meta.title} description={meta.detail} />
    </div>
  );
}
