import { useEffect, useMemo, useState } from 'react';
import { FieldFilter, Pager, DataTable } from '../../components';
import { useSearchState } from '../../utils/useSearchState';
import { toAutoQueryParams } from '../../utils/autoQuery';
import { queryCustomers, type Customer } from '../../api/customers';

export default function CustomersPage() {
  const { get, setMany, push } = useSearchState({ page: '1', pageSize: '20' });
  const page = Number(get('page') ?? '1');
  const pageSize = Number(get('pageSize') ?? '20');
  const sortBy = get('sortBy') ?? undefined;
  const sortDir = (get('sortDir') as 'asc'|'desc'|undefined) ?? undefined;

  const [companyName, setCompanyName] = useState(get('CompanyName') ?? '');
  const [city, setCity] = useState(get('City') ?? '');
  const [country, setCountry] = useState(get('Country') ?? '');

  const [rows, setRows] = useState<Customer[]>([]);
  const [total, setTotal] = useState<number|undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filters = useMemo(() => {
    const f: Record<string, string | undefined> = {};
    if (companyName.trim()) f['CompanyNameContains'] = companyName.trim();
    if (city.trim())        f['CityContains']        = city.trim();
    if (country.trim())     f['CountryContains']     = country.trim();
    return f;
  }, [companyName, city, country]);

  useEffect(() => {
    setMany({ CompanyName: companyName || undefined, City: city || undefined, Country: country || undefined });
  }, [companyName, city, country]);

  useEffect(() => {
    const params = toAutoQueryParams(page, pageSize, sortBy, sortDir, filters);
    setLoading(true); setError(null);
    queryCustomers(params)
      .then(({ results, total }) => { setRows(results); setTotal(total); })
      .catch(err => setError(err?.message ?? 'Failed to load'))
      .finally(() => setLoading(false));
  }, [page, pageSize, sortBy, sortDir, companyName, city, country]);

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-3">Customers</h2>
      <div className="flex flex-wrap gap-3 mb-3">
        <FieldFilter label="Company" value={companyName} onChange={setCompanyName} placeholder="Quorini" />
        <FieldFilter label="City" value={city} onChange={setCity} placeholder="Delaware" />
        <FieldFilter label="Country" value={country} onChange={setCountry} placeholder="US" />
      </div>
      {error && <div role="alert" className="text-sm text-red-600">Error: {error}</div>}
      <DataTable<Customer>
        columns={[
          { key: 'companyName', header: 'Company', sortable: true },
          { key: 'contactName', header: 'Contact', sortable: true },
          { key: 'city', header: 'City', sortable: true },
          { key: 'country', header: 'Country', sortable: true },
          { key: 'phone', header: 'Phone' },
        ]}
        rows={rows}
        sortBy={sortBy}
        sortDir={sortDir as any}
        onSortChange={(key, dir)=> setMany({ sortBy: key, sortDir: dir })}
        onRowClick={(row)=> push(`/customers/${(row as any).id}`)}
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

export { CustomersPage };