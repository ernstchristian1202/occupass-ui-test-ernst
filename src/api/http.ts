const BASE = 'https://uitestapi.occupass.com';

async function tryGet(path: string, params?: Record<string, string>) {
  const url = new URL(path, BASE);
  url.searchParams.set('format','json');
  if (params) Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), { headers: { 'Accept': 'application/json' } });
  if (!res.ok) throw Object.assign(new Error('GET failed'), { status: res.status });
  return res.json();
}

async function tryPost(path: string, body?: any) {
  const url = new URL(path, BASE);
  url.searchParams.set('format','json');
  const res = await fetch(url.toString(), {
    method: 'POST',
    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {})
  });
  if (!res.ok) throw Object.assign(new Error('POST failed'), { status: res.status });
  return res.json();
}

export async function autoQuery(resource: 'customers' | 'orders', params: Record<string, string>) {
  const path = `/query/${resource}`;
  try { return await tryGet(path, params); }
  catch { return await tryPost(path, params); }
}
