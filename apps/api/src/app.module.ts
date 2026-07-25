import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { TsRestModule } from '@ts-rest/nest';
import { CommsModule } from './comms/comms.module';
import { ApiDocsController } from './docs/api-docs.controller';
import { InvalidCustomerIdFilter } from './errors/invalid-customer-id.filter';

@Module({
  imports: [
    TsRestModule.register({
      validateResponses: true,
    }),
    CommsModule,
  ],
  controllers: [ApiDocsController],
  providers: [
    {
      provide: APP_FILTER,
      useClass: InvalidCustomerIdFilter,
    },
  ],
})
export class AppModule {}
