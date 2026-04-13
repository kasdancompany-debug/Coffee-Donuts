import type { CustomerDefinition } from '../../types/customer';
import raw from './customers.json';

/** JSON-backed definitions — swap file or load remotely without code changes */
export const CUSTOMERS_JSON: CustomerDefinition[] = raw as CustomerDefinition[];

/** Day 1 queue — pick a subset or reorder per design */
export const DAY1_CUSTOMER_IDS = ['c1', 'c2', 'c3'] as const;

export function getDay1Customers(): CustomerDefinition[] {
  const map = new Map(CUSTOMERS_JSON.map((c) => [c.id, c]));
  return DAY1_CUSTOMER_IDS.map((id) => {
    const c = map.get(id);
    if (!c) throw new Error(`Missing customer definition: ${id}`);
    return c;
  });
}
