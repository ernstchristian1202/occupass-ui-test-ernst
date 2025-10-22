export function parseServiceStackDate(input?: string | null): Date | null {
  if (!input) return null;
  const m = /\/Date\((\d+)([+-]\d{4})?\)\//.exec(input);
  if (!m) return null;

  const ms = Number(m[1]);
  const offset = m[2];

  let d = new Date(ms);

  if (offset && offset !== '+0000' && offset !== '-0000') {
    const sign = offset.startsWith('-') ? -1 : 1;
    const hh = Number(offset.slice(1, 3));
    const mm = Number(offset.slice(3, 5));
    const minutes = sign * (hh * 60 + mm);
    d = new Date(ms - minutes * 60_000);
  }

  return d;
}

export function formatDate(input?: string | null, locale?: string) {
  const d = parseServiceStackDate(input);
  if (!d) return '';
  return d.toLocaleDateString(locale ?? undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
}

export function formatDateTime(input?: string | null, locale?: string) {
  const d = parseServiceStackDate(input);
  if (!d) return '';
  return d.toLocaleString(locale ?? undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}
