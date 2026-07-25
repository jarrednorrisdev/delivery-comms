import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as request from 'supertest';
import { AppModule } from '../app.module';
import { Customer } from './customer.schema';
import { CustomerRepository } from './customer.repository';

const sampleCustomerId = 'ff535484-6880-4653-b06e-89983ecf4ed5';

async function createApplication(
  repository?: Pick<CustomerRepository, 'findById'>,
): Promise<INestApplication> {
  const builder = Test.createTestingModule({
    imports: [AppModule],
  });

  if (repository) {
    builder.overrideProvider(CustomerRepository).useValue(repository);
  }

  const module = await builder.compile();
  const application = module.createNestApplication();
  await application.init();
  return application;
}

describe('Delivery Comms API', () => {
  let application: INestApplication;

  beforeAll(async () => {
    application = await createApplication();
  });

  afterAll(async () => {
    await application.close();
  });

  it('returns the required sample response', async () => {
    await request(application.getHttpServer())
      .get(`/comms/your-next-delivery/${sampleCustomerId}`)
      .expect(200)
      .expect({
        freeGift: true,
        message:
          "Hey Kayleigh! In two days' time, we'll be charging you for your next order for Dorian and Ocie's fresh food.",
        title: 'Your next delivery for Dorian and Ocie',
        totalPrice: 134,
      });
  });

  it('returns a typed error for a malformed customer ID', async () => {
    await request(application.getHttpServer())
      .get('/comms/your-next-delivery/not-a-uuid')
      .expect(400)
      .expect({
        code: 'INVALID_CUSTOMER_ID',
        message: 'Customer ID must be a valid UUID',
      });
  });

  it('returns a typed error for an unknown customer', async () => {
    await request(application.getHttpServer())
      .get('/comms/your-next-delivery/00000000-0000-4000-8000-000000000000')
      .expect(404)
      .expect({
        code: 'CUSTOMER_NOT_FOUND',
        message: 'Customer not found',
      });
  });

  it('serves the generated OpenAPI document', async () => {
    const response = await request(application.getHttpServer())
      .get('/openapi.json')
      .expect(200);

    expect(
      response.body.paths['/comms/your-next-delivery/{userId}'].get.operationId,
    ).toBe('getUpcomingDelivery');
  });
});

describe('Delivery Comms API without an active subscription', () => {
  it('returns the typed no-delivery response', async () => {
    const customer: Customer = {
      cats: [
        {
          breed: 'Himalayan',
          name: 'Eldridge',
          pouchSize: 'A',
          subscriptionActive: false,
        },
      ],
      email: 'kayleigh@example.com',
      firstName: 'Kayleigh',
      id: sampleCustomerId,
      lastName: 'Wilderman',
    };
    const application = await createApplication({
      findById: () => customer,
    });

    try {
      await request(application.getHttpServer())
        .get(`/comms/your-next-delivery/${sampleCustomerId}`)
        .expect(404)
        .expect({
          code: 'UPCOMING_DELIVERY_NOT_FOUND',
          message: 'This customer has no upcoming delivery',
        });
    } finally {
      await application.close();
    }
  });
});
