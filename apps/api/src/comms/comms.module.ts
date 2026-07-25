import { Module } from '@nestjs/common';
import { CommsController } from './comms.controller';
import { CustomerRepository } from './customer.repository';
import { UpcomingDeliveryService } from './upcoming-delivery.service';

@Module({
  controllers: [CommsController],
  providers: [CustomerRepository, UpcomingDeliveryService],
})
export class CommsModule {}
