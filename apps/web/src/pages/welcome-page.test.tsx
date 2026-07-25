import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { expect, it } from 'vitest';

import { WelcomePage } from '@/pages/welcome-page';

it('rejects a malformed customer id before making a request', () => {
  render(
    <MemoryRouter
      future={{ v7_relativeSplatPath: true, v7_startTransition: true }}
      initialEntries={['/welcome/not-a-customer-id']}
    >
      <Routes>
        <Route path="/welcome/:userId" element={<WelcomePage />} />
      </Routes>
    </MemoryRouter>,
  );

  expect(
    screen.getByRole('heading', { name: 'Invalid welcome link' }),
  ).toBeInTheDocument();
});
