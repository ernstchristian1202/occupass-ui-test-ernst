import { useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

export function useSearchState(defaults: Record<string, string> = {}) {
  const [sp, setSp] = useSearchParams();
  const navigate = useNavigate();

  const get = (key: string) => sp.get(key) ?? defaults[key];
  const state = useMemo(() => Object.fromEntries(sp.entries()), [sp]);

  const setMany = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(sp);

    Object.entries(patch).forEach(([k, v]) => {
      if (v === undefined || v === '') next.delete(k); else next.set(k, v);
    });
    
    setSp(next, { replace: true });
  };

  const push = (path: string) => navigate(path);

  return { get, setMany, state, push };
}
