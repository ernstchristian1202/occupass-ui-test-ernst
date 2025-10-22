import { autoQuery } from './http';

export type Order = {
  id: string | number;
  customerId?: string | number;
  orderDate?: string;
  shipName?: string;
  shipCity?: string;
  shipCountry?: string;
  freight?: number;
};
export type QueryResponse<T> = { offset?: number; total?: number; results: T[]; };

export async function queryOrders(params: Record<string, string>) {
  return autoQuery('orders', params) as Promise<QueryResponse<Order>>;
}
