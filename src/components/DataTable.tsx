import { type ReactNode } from 'react';

export type Column<T> = {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => ReactNode;
};

type SortDir = 'asc' | 'desc' | undefined;

type Props<T> = {
  columns: Column<T>[];
  rows: T[];
  sortBy?: string;
  sortDir?: SortDir;
  onSortChange?: (key: string, dir: SortDir) => void;
  onRowClick?: (row: T) => void;
  loading?: boolean;
  skeletonRows?: number;
};

export default function DataTable<T>({
  columns,
  rows,
  sortBy,
  sortDir,
  onSortChange,
  onRowClick,
  loading,
  skeletonRows = 10,
}: Props<T>) {
  const onHeaderClick = (col: Column<T>) => {
    if (!onSortChange || !col.sortable) return;
    const key = String(col.key);

    if (sortBy !== key) return onSortChange(key, 'asc');
    
    if (sortDir === 'asc') return onSortChange(key, 'desc');
    
    return onSortChange(undefined as any, undefined);
  };

  const showSkeleton = loading && rows.length === 0;
  const showOverlay = loading && rows.length > 0;

  const skeletonRowArray = Array.from({ length: skeletonRows });

  return (
    <div className="relative overflow-auto rounded-2xl border border-gray-200 bg-white" aria-busy={!!loading}>
      <table className="w-full border-collapse text-sm">
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            {columns.map((col) => (
              <th key={String(col.key)} className="px-3 py-2 text-left font-medium">
                {col.sortable ? (
                  <button onClick={() => onHeaderClick(col)} className="inline-flex items-center gap-1">
                    <span>{col.header}</span>
                    {sortBy === String(col.key) ? (sortDir === 'asc' ? '▲' : sortDir === 'desc' ? '▼' : '') : ''}
                  </button>
                ) : (
                  col.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {showSkeleton
            ? skeletonRowArray.map((_, i) => (
                <tr key={`sk-${i}`}>
                  {columns.map((_, j) => (
                    <td key={`sk-${i}-${j}`} className="px-3 py-2 border-t border-gray-100">
                      <div className="h-4 rounded bg-gray-200 animate-pulse" />
                    </td>
                  ))}
                </tr>
              ))
            : rows.length === 0
            ? (
              <tr>
                <td colSpan={columns.length} className="px-3 py-8 text-center text-gray-500">
                  No results
                </td>
              </tr>
            )
            : rows.map((row, i) => (
                <tr
                  key={i}
                  onClick={() => onRowClick?.(row)}
                  className={onRowClick ? 'cursor-pointer hover:bg-gray-50' : ''}
                >
                  {columns.map((col) => (
                    <td key={String(col.key)} className="px-3 py-2 border-t border-gray-100">
                      {col.render ? col.render(row) : (row as any)[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>

      {showOverlay && (
        <div className="table-overlay">
          <div className="spinner" aria-label="Loading" />
        </div>
      )}
    </div>
  );
}

export { DataTable };