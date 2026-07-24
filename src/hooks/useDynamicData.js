import { useReducer, useEffect } from 'react';

const init = { data: null, loading: true, error: null };

function reducer(state, action) {
  switch (action.type) {
    case 'LOADING': return { data: null, loading: true, error: null };
    case 'SUCCESS': return { data: action.data, loading: false, error: null };
    case 'ERROR':   return { data: null, loading: false, error: action.message };
    default: return state;
  }
}

export function useDynamicData(url) {
  const [state, dispatch] = useReducer(reducer, init);

  useEffect(() => {
    let cancelled = false;
    dispatch({ type: 'LOADING' });
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => { if (!cancelled) dispatch({ type: 'SUCCESS', data }); })
      .catch(err => { if (!cancelled) dispatch({ type: 'ERROR', message: err.message }); });
    return () => { cancelled = true; };
  }, [url]);

  return state;
}
