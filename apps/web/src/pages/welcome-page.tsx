import { customerIdSchema } from '@delivery-comms/contracts';
import { useParams } from 'react-router-dom';

import { DeliveryCard } from '@/components/delivery-card';
import { DeliveryEmptyState } from '@/components/delivery-empty-state';
import { DeliverySkeleton } from '@/components/delivery-skeleton';
import { apiClient } from '@/lib/api-client';

export function WelcomePage() {
  const { userId } = useParams();
  const customerId = customerIdSchema.safeParse(userId);

  if (!customerId.success) {
    return (
      <DeliveryEmptyState
        description="This welcome link is not valid. Check the URL and try again."
        title="Invalid welcome link"
      />
    );
  }

  return <DeliveryQuery userId={customerId.data} />;
}

function DeliveryQuery({ userId }: { userId: string }) {
  const delivery = apiClient.getUpcomingDelivery.useQuery({
    queryData: {
      params: { userId },
    },
    queryKey: ['upcoming-delivery', userId],
  });

  if (delivery.isPending) {
    return <DeliverySkeleton />;
  }

  if (delivery.isError) {
    if ('status' in delivery.error && delivery.error.status === 404) {
      return (
        <DeliveryEmptyState
          description={delivery.error.body.message}
          title="No upcoming delivery"
        />
      );
    }

    return (
      <DeliveryEmptyState
        description="We could not reach the delivery service. Please try again."
        onRetry={() => void delivery.refetch()}
        title="Something went wrong"
      />
    );
  }

  if (delivery.data.status === 200) {
    return <DeliveryCard {...delivery.data.body} />;
  }

  return (
    <DeliveryEmptyState
      description="This welcome link is not valid. Check the URL and try again."
      title="Invalid welcome link"
    />
  );
}
