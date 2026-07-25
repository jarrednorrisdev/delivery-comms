import { PackageOpenIcon, RefreshCwIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

type DeliveryEmptyStateProps = {
  description: string;
  onRetry?: () => void;
  title: string;
};

export function DeliveryEmptyState({
  description,
  onRetry,
  title,
}: DeliveryEmptyStateProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 p-6">
      <Empty className="max-w-xl border border-border bg-white py-16 shadow-sm">
        <EmptyHeader>
          <EmptyMedia
            className="size-12 rounded-full bg-primary/10 text-primary"
            variant="icon"
          >
            <PackageOpenIcon className="size-6" />
          </EmptyMedia>
          <EmptyTitle className="text-xl font-bold text-primary">
            {title}
          </EmptyTitle>
          <EmptyDescription className="text-base">
            {description}
          </EmptyDescription>
        </EmptyHeader>
        {onRetry ? (
          <EmptyContent>
            <Button onClick={onRetry}>
              <RefreshCwIcon />
              Try again
            </Button>
          </EmptyContent>
        ) : null}
      </Empty>
    </main>
  );
}
