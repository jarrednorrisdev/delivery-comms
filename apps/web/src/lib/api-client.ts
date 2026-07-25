import { deliveryContract } from '@delivery-comms/contracts';
import { initTsrReactQuery } from '@ts-rest/react-query/v5';

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '') ?? '';

export const apiClient = initTsrReactQuery(deliveryContract, {
  baseHeaders: {},
  baseUrl: apiBaseUrl,
});
