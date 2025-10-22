import { autoQuery } from './http';

export type Customer = {
  id: string | number;
  companyName?: string;
  contactName?: string;
  contactTitle?: string;
  city?: string;
  country?: string;
  phone?: string;
};
export type QueryResponse<T> = { offset?: number; total?: number; results: T[]; };

export async function queryCustomers(params: Record<string, string>) {
  return autoQuery('customers', params) as Promise<QueryResponse<Customer>>;
}
