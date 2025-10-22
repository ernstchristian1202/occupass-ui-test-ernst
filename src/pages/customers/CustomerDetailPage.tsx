import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { queryCustomers, type Customer } from '../../api/customers';
import { queryOrders, type Order } from '../../api/orders';
import { formatDateTime } from '../../utils/dates';

export default function CustomerDetailPage() {
  const { id } = useParams();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const { results } = await queryCustomers({ Id: String(id), Take: '1' });
        setCustomer(results?.[0] ?? null);
        const ordersRes = await queryOrders({ CustomerId: String(id), Take: '50' });
        setOrders(ordersRes.results ?? []);
      } catch (e: any) {
        setError(e?.message ?? 'Failed to load');
      } finally { setLoading(false); }
    }
    load();
  }, [id]);

  if (loading) return <div className="card">Loading…</div>;
  if (error) return <div className="card text-red-600" role="alert">Error: {error}</div>;
  if (!customer) return <div className="card">Not found</div>;

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-3">Customer #{customer.id}</h2>
      <div className="kv">
        <div className="text-gray-600">Company</div><div>{customer.companyName}</div>
        <div className="text-gray-600">Contact</div><div>{customer.contactName} ({customer.contactTitle})</div>
        <div className="text-gray-600">City</div><div>{customer.city}</div>
        <div className="text-gray-600">Country</div><div>{customer.country}</div>
        <div className="text-gray-600">Phone</div><div>{customer.phone}</div>
      </div>
      <h3 className="mt-4 font-semibold">Orders</h3>
      <ul className="list-disc pl-5">
        {orders.map(o => (
          <li key={String(o.id)}>
            <a className="text-blue-600 hover:underline" href={`/orders/${o.id}`}>Order #{o.id}</a> — {formatDateTime(o.orderDate)} — {o.shipCity}, {o.shipCountry}
          </li>
        ))}
      </ul>
    </div>
  );
}

export { CustomerDetailPage };
