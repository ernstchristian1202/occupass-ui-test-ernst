type Props = {
  page: number;
  pageSize: number;
  total?: number;
  onPageChange: (p: number) => void;
  onPageSizeChange: (s: number) => void;
};

export default function Pager({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}: Props) {
  const totalPages = total ? Math.max(1, Math.ceil(total / pageSize)) : 1;
  const canPrev = page > 1; const canNext = page < totalPages;

  return (
    <div className="mt-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button
          className="btn"
          onClick={()=>onPageChange(1)}
          disabled={!canPrev}
        >
          First
        </button>
        <button
          className="btn"
          onClick={()=>onPageChange(page-1)}
          disabled={!canPrev}
        >
          Prev
        </button>
        <span
          className="text-sm"
        >
          Page <strong>{page}</strong> / {totalPages} {total ? <span className="badge ml-1">{total} rows</span> : null}
        </span>
        <button className="btn" onClick={()=>onPageChange(page+1)} disabled={!canNext}>Next</button>
        <button className="btn" onClick={()=>onPageChange(totalPages)} disabled={!canNext}>Last</button>
      </div>
      <label className="text-sm">
        Rows per page:{' '}
        <select value={pageSize} onChange={e=>onPageSizeChange(Number(e.target.value))} className="ml-1 rounded-xl border border-gray-300 px-2 py-1">
          {[10,20,30,50,100].map(n=> <option key={n} value={n}>{n}</option>)}
        </select>
      </label>
    </div>
  );
}

export { Pager };
