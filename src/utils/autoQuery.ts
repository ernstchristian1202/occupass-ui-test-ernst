export function toAutoQueryParams(
  page: number,
  pageSize: number,
  sortBy?: string,
  sortDir?: 'asc' | 'desc' | undefined,
  filters?: Record<string, string | number | undefined>
) {
  const params: Record<string, string> = {
    Skip: String((Math.max(page, 1) - 1) * pageSize),
    Take: String(pageSize),
    Include: 'Total',
  };

  if (sortBy && sortDir) {
    if (sortDir === 'asc') params.OrderBy = sortBy;
    if (sortDir === 'desc') params.OrderByDesc = sortBy;
  }

  if (filters) {
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== '') params[k] = String(v);
    });
  }
  
  return params;
}
