import { Customer } from './customer.schema';
import { CustomerRepository } from './customer.repository';
import {
  buildUpcomingDelivery,
  calculateDeliveryTotalInPence,
  formatCatNames,
  getActiveCats,
  qualifiesForFreeGift,
  UpcomingDeliveryService,
} from './upcoming-delivery.service';

function createCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    cats: [
      {
        breed: 'Maine Coon',
        name: 'Dorian',
        pouchSize: 'C',
        subscriptionActive: true,
      },
    ],
    email: 'kayleigh@example.com',
    firstName: 'Kayleigh',
    id: 'ff535484-6880-4653-b06e-89983ecf4ed5',
    lastName: 'Wilderman',
    ...overrides,
  };
}

describe('upcoming delivery rules', () => {
  it('filters inactive cats', () => {
    const customer = createCustomer({
      cats: [
        {
          breed: 'Maine Coon',
          name: 'Dorian',
          pouchSize: 'C',
          subscriptionActive: true,
        },
        {
          breed: 'Himalayan',
          name: 'Eldridge',
          pouchSize: 'A',
          subscriptionActive: false,
        },
      ],
    });

    expect(getActiveCats(customer).map((cat) => cat.name)).toEqual(['Dorian']);
  });

  it.each([
    [['Dorian'], 'Dorian'],
    [['Dorian', 'Ocie'], 'Dorian and Ocie'],
    [['Dorian', 'Ocie', 'Eldridge'], 'Dorian, Ocie and Eldridge'],
  ])('formats cat names %j as %s', (names, expected) => {
    const cats = names.map((name) => ({
      breed: 'Mixed',
      name,
      pouchSize: 'A' as const,
      subscriptionActive: true,
    }));

    expect(formatCatNames(cats)).toBe(expected);
  });

  it('maps every pouch size to its price in pence', () => {
    const cats = (
      [
        ['A', 5550],
        ['B', 5950],
        ['C', 6275],
        ['D', 6600],
        ['E', 6900],
        ['F', 7125],
      ] as const
    ).map(([pouchSize]) => ({
      breed: 'Mixed',
      name: pouchSize,
      pouchSize,
      subscriptionActive: true,
    }));

    expect(calculateDeliveryTotalInPence(cats)).toBe(38400);
  });

  it('requires the delivery total to exceed the gift threshold', () => {
    expect(qualifiesForFreeGift(12000)).toBe(false);
    expect(qualifiesForFreeGift(12001)).toBe(true);
  });

  it('builds the required personalised response', () => {
    const customer = createCustomer({
      cats: [
        {
          breed: 'Maine Coon',
          name: 'Dorian',
          pouchSize: 'C',
          subscriptionActive: true,
        },
        {
          breed: 'Somali',
          name: 'Ocie',
          pouchSize: 'F',
          subscriptionActive: true,
        },
      ],
    });

    expect(buildUpcomingDelivery(customer, getActiveCats(customer))).toEqual({
      freeGift: true,
      message:
        "Hey Kayleigh! In two days' time, we'll be charging you for your next order for Dorian and Ocie's fresh food.",
      title: 'Your next delivery for Dorian and Ocie',
      totalPrice: 134,
    });
  });
});

describe('UpcomingDeliveryService', () => {
  it('returns no upcoming delivery for a customer without active cats', () => {
    const customer = createCustomer({
      cats: [
        {
          breed: 'Himalayan',
          name: 'Eldridge',
          pouchSize: 'A',
          subscriptionActive: false,
        },
      ],
    });
    const repository = {
      findById: jest.fn().mockReturnValue(customer),
    } as unknown as CustomerRepository;
    const service = new UpcomingDeliveryService(repository);

    expect(service.getForCustomer(customer.id)).toEqual({
      kind: 'upcoming-delivery-not-found',
    });
  });

  it('returns customer not found when the ID has no match', () => {
    const repository = {
      findById: jest.fn().mockReturnValue(undefined),
    } as unknown as CustomerRepository;
    const service = new UpcomingDeliveryService(repository);

    expect(
      service.getForCustomer('00000000-0000-4000-8000-000000000000'),
    ).toEqual({
      kind: 'customer-not-found',
    });
  });
});
