import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { apiClient } from '@/lib/api-client';
import { WelcomePage } from '@/pages/welcome-page';

vi.mock('@/lib/api-client', () => ({
  apiClient: {
    getUpcomingDelivery: {
      useQuery: vi.fn(),
    },
  },
}));

const customerId = 'ff535484-6880-4653-b06e-89983ecf4ed5';
const useUpcomingDelivery = vi.mocked(apiClient.getUpcomingDelivery.useQuery);

function renderWelcomePage(userId = customerId) {
  return render(
    <MemoryRouter
      future={{ v7_relativeSplatPath: true, v7_startTransition: true }}
      initialEntries={[`/welcome/${userId}`]}
    >
      <Routes>
        <Route path="/welcome/:userId" element={<WelcomePage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('WelcomePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('rejects a malformed customer id before making a request', () => {
    renderWelcomePage('not-a-customer-id');

    expect(
      screen.getByRole('heading', { name: 'Invalid welcome link' }),
    ).toBeInTheDocument();
    expect(useUpcomingDelivery).not.toHaveBeenCalled();
  });

  it('shows a loading state while the delivery is pending', () => {
    useUpcomingDelivery.mockReturnValue({
      isPending: true,
    } as never);

    renderWelcomePage();

    expect(
      screen.getByLabelText('Loading upcoming delivery'),
    ).toBeInTheDocument();
  });

  it('renders a successful delivery', () => {
    useUpcomingDelivery.mockReturnValue({
      data: {
        body: {
          freeGift: true,
          message: 'A delivery message',
          title: 'A delivery title',
          totalPrice: 134,
        },
        status: 200,
      },
      isError: false,
      isPending: false,
    } as never);

    renderWelcomePage();

    expect(
      screen.getByRole('heading', { name: 'A delivery title' }),
    ).toBeInTheDocument();
  });

  it('shows the typed not-found response as an empty state', () => {
    useUpcomingDelivery.mockReturnValue({
      error: {
        body: {
          code: 'CUSTOMER_NOT_FOUND',
          message: 'Customer not found',
        },
        status: 404,
      },
      isError: true,
      isPending: false,
    } as never);

    renderWelcomePage();

    expect(
      screen.getByRole('heading', { name: 'No upcoming delivery' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Customer not found')).toBeInTheDocument();
  });

  it('shows a retryable state when the delivery service is unavailable', async () => {
    const user = userEvent.setup();
    const refetch = vi.fn();
    useUpcomingDelivery.mockReturnValue({
      error: new TypeError('Failed to fetch'),
      isError: true,
      isPending: false,
      refetch,
    } as never);

    renderWelcomePage();
    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(
      screen.getByRole('heading', { name: 'Something went wrong' }),
    ).toBeInTheDocument();
    expect(refetch).toHaveBeenCalledOnce();
  });
});
