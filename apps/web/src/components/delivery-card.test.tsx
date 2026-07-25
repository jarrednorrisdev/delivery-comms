import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { toast } from 'sonner';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DeliveryCard } from '@/components/delivery-card';

vi.mock('sonner', () => ({
  toast: {
    info: vi.fn(),
  },
}));

const delivery = {
  freeGift: true,
  message:
    "Hey Kayleigh! In two days' time, we'll be charging you for your next order for Dorian and Ocie's fresh food.",
  title: 'Your next delivery for Dorian and Ocie',
  totalPrice: 134,
};

describe('DeliveryCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the personalised delivery and gift', () => {
    render(<DeliveryCard {...delivery} />);

    expect(
      screen.getByRole('heading', { name: delivery.title }),
    ).toBeInTheDocument();
    expect(screen.getByText('Total price: £134.00')).toBeInTheDocument();
    expect(screen.getByText('Free gift')).toBeInTheDocument();
  });

  it('keeps actions enabled and explains their scope', async () => {
    const user = userEvent.setup();
    render(<DeliveryCard {...delivery} />);

    await user.click(screen.getByRole('button', { name: 'See details' }));
    await user.click(screen.getByRole('button', { name: 'Edit delivery' }));

    expect(toast.info).toHaveBeenNthCalledWith(
      1,
      'Delivery details are outside this demo’s scope.',
    );
    expect(toast.info).toHaveBeenNthCalledWith(
      2,
      'Delivery editing is outside this demo’s scope.',
    );
  });

  it('omits the gift when the delivery does not qualify', () => {
    render(<DeliveryCard {...delivery} freeGift={false} />);

    expect(screen.queryByText('Free gift')).not.toBeInTheDocument();
  });
});
