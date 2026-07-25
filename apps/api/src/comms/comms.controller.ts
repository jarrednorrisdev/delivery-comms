import { Controller } from '@nestjs/common';
import { deliveryContract } from '@delivery-comms/contracts';
import { TsRestHandler, tsRestHandler } from '@ts-rest/nest';
import { UpcomingDeliveryService } from './upcoming-delivery.service';

@Controller()
export class CommsController {
  constructor(
    private readonly upcomingDeliveryService: UpcomingDeliveryService,
  ) {}

  @TsRestHandler(deliveryContract.getUpcomingDelivery)
  getUpcomingDelivery() {
    return tsRestHandler(
      deliveryContract.getUpcomingDelivery,
      async ({ params }) => {
        const result = this.upcomingDeliveryService.getForCustomer(
          params.userId,
        );

        if (result.kind === 'customer-not-found') {
          return {
            status: 404,
            body: {
              code: 'CUSTOMER_NOT_FOUND',
              message: 'Customer not found',
            },
          };
        }

        if (result.kind === 'upcoming-delivery-not-found') {
          return {
            status: 404,
            body: {
              code: 'UPCOMING_DELIVERY_NOT_FOUND',
              message: 'This customer has no upcoming delivery',
            },
          };
        }

        return {
          status: 200,
          body: result.delivery,
        };
      },
    );
  }
}
