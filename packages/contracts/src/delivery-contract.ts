import { initContract } from '@ts-rest/core';
import { z } from 'zod';

const contract = initContract();

export const customerIdSchema = z.string().uuid();

export const invalidCustomerIdErrorSchema = z.object({
  code: z.literal('INVALID_CUSTOMER_ID'),
  message: z.string(),
});

export const deliveryNotFoundErrorSchema = z.discriminatedUnion('code', [
  z.object({
    code: z.literal('CUSTOMER_NOT_FOUND'),
    message: z.string(),
  }),
  z.object({
    code: z.literal('UPCOMING_DELIVERY_NOT_FOUND'),
    message: z.string(),
  }),
]);

export const upcomingDeliverySchema = z.object({
  freeGift: z.boolean(),
  message: z.string(),
  title: z.string(),
  totalPrice: z.number().nonnegative(),
});

export const deliveryContract = contract.router(
  {
    getUpcomingDelivery: {
      method: 'GET',
      path: '/comms/your-next-delivery/:userId',
      pathParams: z.object({
        userId: customerIdSchema,
      }),
      responses: {
        200: upcomingDeliverySchema,
        400: invalidCustomerIdErrorSchema,
        404: deliveryNotFoundErrorSchema,
      },
      summary: 'Get personalised upcoming delivery communication',
    },
  },
  {
    pathPrefix: '',
    strictStatusCodes: true,
  },
);

export type UpcomingDelivery = z.infer<typeof upcomingDeliverySchema>;
export type DeliveryNotFoundError = z.infer<typeof deliveryNotFoundErrorSchema>;
