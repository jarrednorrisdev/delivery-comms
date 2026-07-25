import { Injectable } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Customer, customerDatasetSchema } from './customer.schema';

@Injectable()
export class CustomerRepository {
  private readonly customers: Customer[];

  constructor() {
    const dataPath = resolve(__dirname, '..', '..', 'data.json');

    try {
      const input: unknown = JSON.parse(readFileSync(dataPath, 'utf8'));
      this.customers = customerDatasetSchema.parse(input);
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      throw new Error(`Unable to load customer dataset: ${reason}`);
    }
  }

  findById(customerId: string): Customer | undefined {
    return this.customers.find((customer) => customer.id === customerId);
  }
}
