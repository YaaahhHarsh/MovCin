import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { APP_ROUTES } from '@movcin/shared';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
      <EmptyState
        icon={AlertCircle}
        title="Page not found"
        description="The requested route does not exist on MovCin."
        action={
          <Link to={APP_ROUTES.home}>
            <Button variant="primary" size="md">
              Return Home
            </Button>
          </Link>
        }
      />
    </div>
  );
}
