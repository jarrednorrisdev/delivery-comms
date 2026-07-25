import { Route, Routes } from 'react-router-dom';

import { DeliveryEmptyState } from '@/components/delivery-empty-state';
import { WelcomePage } from '@/pages/welcome-page';

function App() {
  return (
    <Routes>
      <Route path="/welcome/:userId" element={<WelcomePage />} />
      <Route
        path="*"
        element={
          <DeliveryEmptyState
            description="Open a personalised welcome URL to view an upcoming delivery."
            title="No delivery selected"
          />
        }
      />
    </Routes>
  );
}

export default App;
