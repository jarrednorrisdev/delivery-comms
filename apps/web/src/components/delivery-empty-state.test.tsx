import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';

import { DeliveryEmptyState } from '@/components/delivery-empty-state';

it('offers a retry when the failure is recoverable', async () => {
  const onRetry = vi.fn();
  const user = userEvent.setup();

  render(
    <DeliveryEmptyState
      description="We could not reach the delivery service."
      onRetry={onRetry}
      title="Something went wrong"
    />,
  );

  await user.click(screen.getByRole('button', { name: 'Try again' }));

  expect(onRetry).toHaveBeenCalledOnce();
});
