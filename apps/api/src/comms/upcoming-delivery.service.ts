import { Injectable } from '@nestjs/common';
import { UpcomingDelivery } from '@delivery-comms/contracts';
import { Cat, Customer, PouchSize } from './customer.schema';
import { CustomerRepository } from './customer.repository';

const pouchPricesInPence: Record<PouchSize, number> = {
  A: 5550,
  B: 5950,
  C: 6275,
  D: 6600,
  E: 6900,
  F: 7125,
};

const catNameFormatter = new Intl.ListFormat('en-GB', {
  style: 'long',
  type: 'conjunction',
});

export type UpcomingDeliveryResult =
  | { kind: 'customer-not-found' }
  | { kind: 'upcoming-delivery-not-found' }
  | { delivery: UpcomingDelivery; kind: 'success' };

export function getActiveCats(customer: Customer): Cat[] {
  return customer.cats.filter((cat) => cat.subscriptionActive);
}

export function formatCatNames(cats: Cat[]): string {
  return catNameFormatter.format(cats.map((cat) => cat.name));
}

export function calculateDeliveryTotalInPence(cats: Cat[]): number {
  return cats.reduce(
    (total, cat) => total + pouchPricesInPence[cat.pouchSize],
    0,
  );
}

export function qualifiesForFreeGift(totalInPence: number): boolean {
  return totalInPence > 12000;
}

export function buildUpcomingDelivery(
  customer: Customer,
  activeCats: Cat[],
): UpcomingDelivery {
  const catNames = formatCatNames(activeCats);
  const totalInPence = calculateDeliveryTotalInPence(activeCats);

  return {
    freeGift: qualifiesForFreeGift(totalInPence),
    message: `Hey ${customer.firstName}! In two days' time, we'll be charging you for your next order for ${catNames}'s fresh food.`,
    title: `Your next delivery for ${catNames}`,
    totalPrice: totalInPence / 100,
  };
}

@Injectable()
export class UpcomingDeliveryService {
  constructor(private readonly customerRepository: CustomerRepository) {}

  getForCustomer(customerId: string): UpcomingDeliveryResult {
    const customer = this.customerRepository.findById(customerId);

    if (!customer) {
      return { kind: 'customer-not-found' };
    }

    const activeCats = getActiveCats(customer);

    if (activeCats.length === 0) {
      return { kind: 'upcoming-delivery-not-found' };
    }

    return {
      delivery: buildUpcomingDelivery(customer, activeCats),
      kind: 'success',
    };
  }
}
