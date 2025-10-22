import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { queryOrders, type Order } from '../../api/orders';
import { formatDateTime } from '../../utils/dates';

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const { results } = await queryOrders({ Id: String(id), Take: '1' });
        setOrder(results?.[0] ?? null);
      } catch (e: any) {
        setError(e?.message ?? 'Failed to load');
      } finally { setLoading(false); }
    }
    load();
  }, [id]);

  if (loading) return <div className="card">Loading…</div>;
  if (error) return <div className="card text-red-600" role="alert">Error: {error}</div>;
  if (!order) return <div className="card">Not found</div>;

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-3">Order #{order.id}</h2>
      <div className="kv">
        <div className="text-gray-600">Customer</div><div><a className="text-blue-600 hover:underline" href={`/customers/${order.customerId}`}>{order.customerId}</a></div>
        <div className="text-gray-600">Order Date</div><div>{formatDateTime(order.orderDate)}</div>
        <div className="text-gray-600">Ship City</div><div>{order.shipCity}</div>
        <div className="text-gray-600">Ship Country</div><div>{order.shipCountry}</div>
        <div className="text-gray-600">Freight</div><div>{order.freight}</div>
      </div>
    </div>
  );
}

export { OrderDetailPage };