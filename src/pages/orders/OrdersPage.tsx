import { useEffect, useMemo, useState } from 'react';
import { DataTable, Pager, FieldFilter } from '../../components';
import { useSearchState } from '../../utils/useSearchState';
import { toAutoQueryParams } from '../../utils/autoQuery';
import { type Order, queryOrders } from '../../api/orders';
import { formatDate } from '../../utils/dates';

export default function OrdersPage() {
  const { get, setMany, push } = useSearchState({ page: '1', pageSize: '20' });
  const page = Number(get('page') ?? '1');
  const pageSize = Number(get('pageSize') ?? '20');
  const sortBy = get('sortBy') ?? undefined;
  const sortDir = (get('sortDir') as 'asc'|'desc'|undefined) ?? undefined;

  const [shipCity, setShipCity] = useState(get('ShipCity') ?? '');
  const [shipCountry, setShipCountry] = useState(get('ShipCountry') ?? '');

  const [rows, setRows] = useState<Order[]>([]);
  const [total, setTotal] = useState<number|undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filters = useMemo(() => {
    const f: Record<string, string | undefined> = {};
    if (shipCity.trim())    f['ShipCityContains']    = shipCity.trim();
    if (shipCountry.trim()) f['ShipCountryContains'] = shipCountry.trim();
    return f;
  }, [shipCity, shipCountry]);

  useEffect(() => {
    setMany({ ShipCity: shipCity || undefined, ShipCountry: shipCountry || undefined });
  }, [shipCity, shipCountry]);

  useEffect(() => {
    const params = toAutoQueryParams(page, pageSize, sortBy, sortDir, filters);
    setLoading(true); setError(null);
    queryOrders(params)
      .then(({ results, total }) => { setRows(results); setTotal(total); })
      .catch(err => setError(err?.message ?? 'Failed to load'))
      .finally(() => setLoading(false));
  }, [page, pageSize, sortBy, sortDir, shipCity, shipCountry]);

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-3">Orders</h2>
      <div className="flex flex-wrap gap-3 mb-3">
        <FieldFilter label="Ship City" value={shipCity} onChange={setShipCity} placeholder="Berlin" />
        <FieldFilter label="Ship Country" value={shipCountry} onChange={setShipCountry} placeholder="DE" />
      </div>
      {error && <div role="alert" className="text-sm text-red-600">Error: {error}</div>}
      <DataTable<Order>
        columns={[
          { key: 'id', header: 'ID', sortable: true },
          { key: 'customerId', header: 'Customer', sortable: true,
            render: o => <a className="text-blue-600 hover:underline" href={`/customers/${o.customerId}`}>{o.customerId}</a> },
          { key: 'orderDate', header: 'Order Date', sortable: true, render: o => formatDate(o.orderDate) },
          { key: 'shipCity', header: 'Ship City', sortable: true },
          { key: 'shipCountry', header: 'Ship Country', sortable: true },
          { key: 'freight', header: 'Freight', sortable: true },
        ]}
        rows={rows}
        sortBy={sortBy}
        sortDir={sortDir as any}
        onSortChange={(key, dir)=> setMany({ sortBy: key, sortDir: dir })}
        onRowClick={(row)=> push(`/orders/${(row as any).id}`)}
        loading={loading}
        skeletonRows={pageSize}
      />
      <Pager
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={(p)=> setMany({ page: String(p) })}
        onPageSizeChange={(s)=> setMany({ page: '1', pageSize: String(s) })}
      />
    </div>
  );
}

export { OrdersPage };