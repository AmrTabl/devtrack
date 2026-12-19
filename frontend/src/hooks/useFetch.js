import { useState, useEffect } from 'react';
<<<<<<< HEAD

// Loads JSON from the mock API and reports loading / error states.
=======
import { API } from '../services/api.js';

/** Loads JSON from `url`. Returns { data, loading, error, retry } and aborts old requests. */
>>>>>>> 8e978b9 (Add devtrack phase 4 project)
export default function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });
<<<<<<< HEAD
    fetch(url, { signal: controller.signal })
=======
    fetch(url.replace(/^\/api/, API), { signal: controller.signal })
>>>>>>> 8e978b9 (Add devtrack phase 4 project)
      .then((res) => {
        if (!res.ok) throw Object.assign(new Error('Request failed'), { status: res.status });
        return res.json();
      })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ data: null, loading: false, error });
      });
    return () => controller.abort(); // cancel if the page changes
  }, [url, attempt]);

  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
